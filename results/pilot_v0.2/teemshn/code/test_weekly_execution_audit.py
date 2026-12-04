import unittest
from decimal import Decimal as D
from copy import deepcopy
from weekly_execution_audit import evaluate,paired_summary,tail_diagnostics

# Fabricated fixtures only; not historical stock/option observations.
C=dict(case_id="SYNTH",cohort="broker_list_confirmed",contract_id="SYNTH-C",
       rights_verified=True,selection_frozen=True,contract_eligible=True,
       calendar_verified=True,quote_path_complete=True,actual_quote_source_verified=True,
       right="C",adjusted=False,multiplier=100,dte=4,expiry_class="current_week",
       cutoff="2023-01-09T21:00:00Z", entry_open="2023-01-10T14:30:00Z",
       entry_end="2023-01-10T14:35:00Z",last_exit="2023-01-13T20:50:00Z",
       expiry_at="2023-01-13T21:00:00Z",period_start="2023-01-01T00:00:00Z",
       period_end="2023-01-31T23:59:59Z",embargo_ok=True)
P=dict(frozen=True,policy_id="SYNTH-P",mode="target_stop",target_roi=".30",stop_roi="-.30",
       fixed_exit_start="2023-01-13T20:45:00Z",max_quote_age_seconds=0,
       entry_fee="7.50",exit_fee="7.50",entry_slippage=0,exit_slippage=0)
def q(t,bid,ask,**kw):
    return dict(contract_id="SYNTH-C",quote_kind="observed_bid_ask",observed_at=t,available_at=t,
                bid=bid,ask=ask,bid_size=1,ask_size=1)|kw
E=q("2023-01-10T14:30:00Z", ".45",".50")
T=q("2023-01-11T15:00:00Z","1.00","1.10")
N=q("2023-01-11T15:01:00Z",".65",".70")
F=q("2023-01-13T20:46:00Z",".65",".70")
def ev(qs=None,c=None,p=None):
    return evaluate(C| (c or {}),P| (p or {}),[E,T,N,F] if qs is None else qs)
class WeeklyAuditTests(unittest.TestCase):
    def test_wt01_zero_dte(self):self.assertEqual(ev(c={"dte":0})["reason"],"dte_outside_weekly")
    def test_wt01_calendar_unknown(self):self.assertEqual(ev(c={"calendar_verified":False})["state"],"BLOCKED")
    def test_wt01_broker_deadline(self):self.assertEqual(ev([E,q("2023-01-13T20:51:00Z",1,1.1)])["state"],"UNRESOLVED")
    def test_wt02_boundary(self):self.assertEqual(ev(c={"period_end":"2023-01-12T00:00:00Z"})["reason"],"time_boundary_or_entry_window")
    def test_wt02_embargo(self):self.assertEqual(ev(c={"embargo_ok":False})["reason"],"purge_embargo")
    def test_wt03_stock_label_not_pnl(self):self.assertEqual(ev(c={"stock_up_10pct":True})["net_pnl"],D("0"))
    def test_wt04_target_gap(self):
        r=ev();self.assertEqual(r["reason"],"target");self.assertEqual(r["net_pnl"],D(0))
        self.assertNotEqual(r["trigger_time"],r["exit_time"])
    def test_wt04_stop_gap(self):
        r=ev([E,q("2023-01-11T15:00:00Z",".15",".20"),q("2023-01-11T15:01:00Z",".05",".10")])
        self.assertEqual(r["reason"],"stop");self.assertEqual(r["net_pnl"],D("-60"))
    def test_wt04_missing_exit(self):
        r=ev([E,T]);self.assertEqual(r["state"],"UNRESOLVED");self.assertIsNone(r["net_pnl"])
    def test_wt04_same_time_conflict(self):self.assertEqual(ev([E,T,T|{"bid":".95"}])["reason"],"conflicting_same_timestamp")
    def test_source_delayed(self):
        late=E|{"available_at":"2023-01-10T14:36:00Z"}
        self.assertEqual(ev([late,T])["state"],"UNMEASURED")
    def test_wt05_no_trade_missing(self):self.assertEqual(ev(c={"decision":"no_trade"})["state"],"BLOCKED")
    def test_wt05_no_trade_valid(self):self.assertEqual(ev(c={"decision":"no_trade","decision_inputs_complete":True})["state"],"NO_TRADE")
    def test_wt06_fee(self):self.assertEqual(ev()["net_pnl"],D(0))
    def test_wt06_missing_fee(self):self.assertEqual(ev(p={"entry_fee":None})["state"],"BLOCKED")
    def test_wt06_slippage_separate(self):self.assertEqual(ev(p={"entry_slippage":2,"exit_slippage":1})["net_pnl"],D(-3))
    def test_wt07_tail(self):
        r=tail_diagnostics([-10,-10,-10,100]);self.assertEqual(r["mean"],D("17.5"));self.assertEqual(r["tail_mean"],D(-10));self.assertIsNone(r["max_drawdown"])
    def test_wt08_same_scope(self):
        a=dict(case_id="1",cohort="broker",contract_id="s",policy_hash="p",budget_hash="b",period="dev",state="MEASURED",net_pnl=1)
        self.assertEqual(paired_summary([a],[a|{"net_pnl":3}])["mean_delta_pnl"],D(2))
        self.assertEqual(paired_summary([a],[a|{"contract_id":"x"}])["state"],"BLOCKED")
    def test_wt08_missing_universe(self):self.assertEqual(paired_summary([{"case_id":"1"}],[])["state"],"BLOCKED")
    def test_eod_only(self):self.assertEqual(ev(c={"quote_path_complete":False})["state"],"BLOCKED")
    def test_no_actual_quote(self):self.assertEqual(ev(c={"actual_quote_source_verified":False})["state"],"BLOCKED")
    def test_unfrozen(self):self.assertEqual(ev(p={"frozen":False})["state"],"BLOCKED")
    def test_no_size(self):self.assertEqual(ev([E|{"ask_size":0},T])["state"],"UNMEASURED")
    def test_quote_wrong_contract(self):self.assertEqual(ev([E|{"contract_id":"other"}])["reason"],"contract_mismatch")
    def test_fixed_quote_observed_before_window(self):
        stale=q("2023-01-13T20:44:59Z",".65",".70",available_at="2023-01-13T20:45:01Z")
        self.assertEqual(ev([E,stale],p={"mode":"fixed","max_quote_age_seconds":5})["state"],"UNRESOLVED")
    def test_wt08_mixed_cohort(self):
        a=dict(case_id="1",cohort="broker",contract_id="s",policy_hash="p",budget_hash="b",period="dev",state="MEASURED",net_pnl=1)
        b=a|{"case_id":"2","cohort":"research"}
        self.assertEqual(paired_summary([a,b],[a,b])["reason"],"mixed_cohort_policy_or_period")
    def test_fixed_exit(self):self.assertEqual(ev([E,F],p={"mode":"fixed"})["reason"],"fixed")
if __name__=="__main__":unittest.main()
