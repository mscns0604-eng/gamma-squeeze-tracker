"""Independent C research-only audit kernel. No network, broker, data loading or orders.

Input is a normalized, already authorized and independently attested local record.
Boolean evidence flags are assertions, not proof. All inputs/outputs stay local
unless redistribution and derived-data rights have been checked.
"""
from datetime import datetime, timedelta
from decimal import Decimal, InvalidOperation
from math import ceil
from statistics import median

def ts(s):
    d = datetime.fromisoformat(s.replace("Z", "+00:00"))
    if d.tzinfo is None:
        raise ValueError("timezone required")
    return d

def num(x):
    d = Decimal(str(x))
    if not d.is_finite():
        raise ValueError("nonfinite")
    return d

def blocked(reason, state="BLOCKED"):
    return {"state":state, "reason":reason, "net_pnl":None, "net_roi":None,
            "execution":"unverified", "dealer_causality":"unknown"}

def evaluate(case, policy, quotes):
    """One long-call contract; preselected, not chosen from realized prices.
    Supported policy modes: fixed and target_stop (candidate policies only).
    Contract selection/settlement calendar and path completeness are upstream.
    Uses time of availability, not provider date labels, to order usable quotes.
    """
    try:
        if not policy.get("frozen") or not policy.get("policy_id"):
            return blocked("policy_not_frozen")
        if case.get("decision") == "no_trade":
            if case.get("decision_inputs_complete") and case.get("selection_frozen"):
                return {"state":"NO_TRADE","reason":"frozen_no_trade","net_pnl":Decimal(0),
                        "net_roi":None,"execution":"none","dealer_causality":"unknown"}
            return blocked("no_trade_input_missing")
        gates=("rights_verified","selection_frozen","contract_eligible",
               "calendar_verified","quote_path_complete","actual_quote_source_verified")
        if not all(case.get(x) is True for x in gates):
            return blocked("evidence_missing:"+",".join(x for x in gates if case.get(x) is not True))
        if case["right"] != "C" or case["cohort"] not in ("broker_list_confirmed","research_only"):
            return blocked("scope")
        if case.get("adjusted") is not False or num(case["multiplier"]) != 100:
            return blocked("nonstandard_contract")
        if case.get("expiry_class") not in ("current_week","next_week"):
            return blocked("not_registered_weekly")
        if type(case["dte"]) is not int or not 1 <= case["dte"] <= 12:
            return blocked("dte_outside_weekly")
        cutoff, op, en, close, expiry, start, end = map(ts,(
            case["cutoff"],case["entry_open"],case["entry_end"],case["last_exit"],
            case["expiry_at"],case["period_start"],case["period_end"]))
        if not (start <= cutoff < op <= en <= op+timedelta(minutes=5)
                and en < close < expiry and close <= end):
            return blocked("time_boundary_or_entry_window")
        if case.get("embargo_ok") is not True:
            return blocked("purge_embargo")
        if policy.get("mode") not in ("fixed","target_stop"):
            return blocked("unsupported_exit_policy")
        fixed=ts(policy["fixed_exit_start"])
        if not en <= fixed < close:
            return blocked("fixed_exit_window")
        fees=[num(policy[k]) for k in ("entry_fee","exit_fee","entry_slippage","exit_slippage")]
        if any(x<0 for x in fees):
            return blocked("negative_cost")
        entry_fee,exit_fee,entry_slip,exit_slip=fees
        maxage=num(policy["max_quote_age_seconds"])
        if maxage < 0:
            return blocked("bad_staleness")
        if policy["mode"]=="target_stop":
            target,stop=num(policy["target_roi"]),num(policy["stop_roi"])
            if not target>0 or not -1<=stop<0:
                return blocked("bad_trigger")
        # Never infer underlying/contract prices, merge mismatched contract IDs,
        # or resolve conflicting same-time observations by input order.
        valid={}
        for q in quotes:
            if q.get("contract_id")!=case["contract_id"]:
                return blocked("contract_mismatch")
            if q.get("quote_kind")!="observed_bid_ask":
                continue
            a,o=ts(q["available_at"]),ts(q["observed_at"])
            if a<o:
                return blocked("availability_precedes_observation")
            if not op<=o<=a<=close or num((a-o).total_seconds())>maxage:
                continue
            try:
                bid,ask,bs,az=[num(q[k]) for k in ("bid","ask","bid_size","ask_size")]
            except (KeyError,ValueError,InvalidOperation):
                continue
            if not (0<bid<=ask and bs>=1 and az>=1):
                continue
            if bs!=bs.to_integral_value() or az!=az.to_integral_value():
                continue
            if a in valid and valid[a]!=(o,bid,ask,bs,az):
                return blocked("conflicting_same_timestamp")
            valid[a]=(o,bid,ask,bs,az)
        path=sorted(valid.items())
        entry=next(((a,q) for a,q in path if op<=a<=en),None)
        if entry is None:
            return blocked("missing_entry_quote","UNMEASURED")
        et,eq=entry
        cost=eq[2]*100+entry_fee+entry_slip
        def pnl(q):return q[1]*100-exit_fee-exit_slip-cost
        trigger=None
        reason=None
        for a,q in path:
            if a<=et or q[0]<et:
                continue
            if a>=fixed:
                # Fixed time exit is pre-registered, so first eligible bid at/after it.
                if trigger is None:
                    if q[0]>=fixed:
                        return measured(case,policy,et,a,cost,pnl(q),"fixed",None)
                    continue
                if a>trigger and q[0]>=trigger:
                    return measured(case,policy,et,a,cost,pnl(q),reason,trigger)
                continue
            if trigger is not None:
                if a>trigger and q[0]>=trigger:
                    return measured(case,policy,et,a,cost,pnl(q),reason,trigger)
                continue
            if policy["mode"]=="target_stop":
                roi=pnl(q)/cost
                if roi<=stop or roi>=target:
                    trigger,reason=a,"stop" if roi<=stop else "target"
        result=blocked("missing_exit_quote_after_trigger_or_fixed_window","UNRESOLVED")
        result["entry_cost"]=cost
        return result
    except (KeyError,TypeError,ValueError,InvalidOperation,AttributeError,OverflowError):
        return blocked("missing_or_invalid_required_input")

def measured(case,policy,entry,exit,cost,pnl,why,trigger):
    return {"state":"MEASURED","case_id":case["case_id"],"cohort":case["cohort"],
            "policy_id":policy["policy_id"],"contract_id":case["contract_id"],
            "entry_time":entry.isoformat(),"exit_time":exit.isoformat(),
            "trigger_time":trigger.isoformat() if trigger else None,"reason":why,
            "entry_cost":cost,"net_pnl":pnl,"net_roi":pnl/cost,
            "execution":"observed_quote_proxy_not_actual_fill","dealer_causality":"unknown"}

def paired_summary(a,b):
    """Same preregistered evaluation universe, same policy fingerprint and case ID.
    Counts all attempts; common measured cases only. Not risk-adjusted adoption.
    """
    def index(rows):
        out={}
        for row in rows:
            key=row["case_id"]
            if key in out:raise ValueError("duplicate_case")
            out[key]=row
        return out
    try:
        a,b=index(a),index(b)
        if set(a)!=set(b) or not a:
            return blocked("universe_mismatch_or_empty")
        keys=("cohort","contract_id","policy_hash","budget_hash","period")
        fingerprint=lambda r:tuple(r[k] for k in keys)
        if any(fingerprint(a[k])!=fingerprint(b[k]) or not all(fingerprint(a[k])) for k in a):
            return blocked("comparison_policy_or_contract_mismatch")
        if len({tuple(a[k][field] for field in ("cohort","policy_hash","budget_hash","period")) for k in a})!=1:
            return blocked("mixed_cohort_policy_or_period")
        common=[k for k in a if a[k]["state"]==b[k]["state"]=="MEASURED"]
        if not common:return blocked("no_common_measured")
        changes=[num(b[k]["net_pnl"])-num(a[k]["net_pnl"]) for k in common]
        return {"state":"DESCRIPTIVE_ONLY","attempts":len(a),"common_measured":len(common),
                "common_coverage":Decimal(len(common))/len(a),
                "mean_delta_pnl":sum(changes)/len(changes),"median_delta_pnl":median(changes),
                "portfolio_status":"HOLD","adoption":"HOLD"}
    except (KeyError,TypeError,ValueError,InvalidOperation):
        return blocked("invalid_comparison")

def tail_diagnostics(values):
    """Descriptive trade-level tail, not portfolio drawdown or inference."""
    vals=sorted(num(v) for v in values)
    if not vals:return {"n":0,"mean":None,"median":None,"tail_mean":None,"tail_n":0}
    n=len(vals); k=max(1,ceil(n*.05))
    return {"n":n,"mean":sum(vals)/n,"median":median(vals),
            "wins":sum(v>0 for v in vals),"tail_mean":sum(vals[:k])/k,"tail_n":k,
            "max_drawdown":None,"small_tail_sample":k<20}
