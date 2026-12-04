import contextlib
import io
import json
import os
import sys
import unittest
from unittest.mock import patch
import teemshn_finzdata_preflight as f

HEAD="ticker,date,expiry,right,strike,bid,ask,open_interest,gamma"
ROW="AAPL,2026-12-01,2026-12-04,C,100,1,1.1,20,.05"
def run_csv(*rows):
    return f.csv_audit((HEAD+"\n"+"\n".join(rows)+"\n").encode(),"AAPL","2026-12-01")

class Tests(unittest.TestCase):
    def test_valid_arithmetic_not_execution(self):
        r=run_csv(ROW)
        self.assertEqual(r["arithmetic_valid_quote_count"],1)
        self.assertFalse(r["execution_quote_proven"])
        self.assertFalse(r["point_in_time_proven"])
    def test_locked_date_rejected(self):
        r=run_csv(ROW.replace("2026-12-01","2026-11-30"))
        self.assertEqual(r["state"],"HOLD_SCOPE")
        self.assertEqual(r["arithmetic_valid_quote_count"],0)
    def test_crossed_quotes(self):
        self.assertEqual(run_csv(ROW.replace(",1,1.1,",",2,1.1,"))["arithmetic_valid_quote_count"],0)
    def test_nonfinite_oi(self):
        self.assertEqual(run_csv(ROW.replace(",20,",",inf,"))["nonnegative_integer_oi_count"],0)
    def test_duplicate(self):
        self.assertEqual(run_csv(ROW,ROW)["duplicate_candidate_keys"],1)
    def test_limit(self):
        with patch.object(f,"LIMIT",1):
            self.assertEqual(run_csv(ROW)["state"],"HOLD_LIMIT")
    def test_empty(self):
        self.assertEqual(run_csv()["state"],"HOLD_EMPTY")
    def test_auth_without_key(self):
        out=io.StringIO()
        with patch.dict(os.environ,{},clear=True), patch.object(sys,"argv",["tool","--authenticated"]),patch.object(f,"fetch") as net,contextlib.redirect_stdout(out):
            f.main()
            net.assert_not_called()
        self.assertEqual(json.loads(out.getvalue())["state"],"HOLD_NO_KEY")
    def test_reject_holdout_cli(self):
        with patch.object(sys,"argv",["tool","--sample-date","2026-11-30"]),contextlib.redirect_stderr(io.StringIO()),self.assertRaises(SystemExit):
            f.main()
    def test_requires_rights(self):
        with patch.object(sys,"argv",["tool","--authenticated","--sample-date","2026-12-01"]),contextlib.redirect_stderr(io.StringIO()),self.assertRaises(SystemExit):
            f.main()
    def test_stop_on_401(self):
        out=io.StringIO()
        with patch.dict(os.environ,{"FINZDATA_API_KEY":"mock"}),patch.object(sys,"argv",["tool","--authenticated"]),patch.object(f,"fetch",return_value=({"status":401},None)) as net,contextlib.redirect_stdout(out):
            f.main()
            self.assertEqual(net.call_count,1)
        self.assertEqual(json.loads(out.getvalue())["requests"],1)
    def test_no_raw_values_in_output(self):
        r=json.dumps(run_csv(ROW))
        self.assertNotIn("2026-12-04",r)
        self.assertNotIn("1.1",r)
        self.assertNotIn(".05",r)
if __name__=="__main__":
    unittest.main()
