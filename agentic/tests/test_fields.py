"""Regression fixtures for the reconciled Input and Select draft contracts.

These are metadata/source-reference checks, not React or browser tests.
"""
from copy import deepcopy
import importlib.util
from pathlib import Path
import re
import unittest

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("validate_agentic", ROOT / "scripts/validate-agentic.py")
lib = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lib)


class FieldContracts(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.records = {r["id"]: r for r in lib.load_records(ROOT)}

    def test_all_three_records_and_guides(self):
        self.assertTrue({"button", "input", "select"} <= self.records.keys())
        for cid in ("input", "select"):
            r = self.records[cid]
            self.assertEqual((ROOT / r["guide"]["reference"]).read_text(), lib.guide_text(ROOT, r))
            self.assertEqual(r["status"], "needs-reconciliation")
            self.assertFalse(r["publication"]["eligible"])

    def test_exact_field_prop_allowlists(self):
        self.assertEqual(set(self.records["input"]["api"]["props"]), set(
            "label type value onChange onBlur icon feedback rules disabled readOnly autoComplete name rows country onCountryChange".split()))
        self.assertEqual(set(self.records["select"]["api"]["props"]), set(
            "label options value onChange searchable compact disabled".split()))
        for cid in ("input", "select"):
            p = self.records[cid]["api"]["props"]
            self.assertTrue(p["value"]["required"] and p["value"]["controlled"] and p["onChange"]["required"])

    def test_dependency_closure_and_standalone_tokens(self):
        a, b = self.records["input"], self.records["select"]
        self.assertIn("select", a["implementation"]["componentDependencies"])
        self.assertIn("src/field-tokens.css", b["implementation"]["files"])
        self.assertTrue(set(b["implementation"]["files"]).issubset(a["implementation"]["files"]))
        for cid, css in (("input", "src/text-field.css"), ("select", "src/select.css")):
            refs = set(re.findall(r"var\((--blui-[a-z0-9-]+)", (ROOT / css).read_text()))
            self.assertEqual(refs, {x["id"] for x in self.records[cid]["tokens"]})
        lib.validate_graph(list(self.records.values()))

    def test_missing_select_dependency_is_rejected(self):
        records = [deepcopy(r) for r in self.records.values() if r["id"] != "select"]
        with self.assertRaisesRegex(ValueError, "unknown component dependencies"):
            lib.validate_graph(records)

    def test_candidate_source_markers(self):
        textfield = (ROOT / "src/TextField.tsx").read_text()
        textcss = (ROOT / "src/text-field.css").read_text()
        select = (ROOT / "src/Select.tsx").read_text()
        selectcss = (ROOT / "src/select.css").read_text()
        # Reject accidentally applying CRDs to the old always-floating implementation.
        for marker in ("data-label-active={showLabel && !disabled}", "setShowLabel(next === '')", "<Label>{label}</Label>"):
            self.assertIn(marker, textfield)
        self.assertIn("opacity: 0;", textcss)
        self.assertIn("pointer-events: none;", textcss)
        self.assertIn("data-selected={!!selected} data-open={open}", select)
        self.assertIn('aria-hidden="true"', select)
        self.assertIn("data-selected=true][data-open=false] .select-label { display: none; }", selectcss)
        self.assertNotIn("selected || open ? 'raised'", select)

    def test_reconciliation_blocks_reviewed_publication(self):
        for cid in ("input", "select"):
            record = deepcopy(self.records[cid])
            record["publication"]["eligible"] = True
            schema = lib.read_json(ROOT / "agentic/schemas/component.crd.schema.json")
            self.assertFalse(lib.Draft202012Validator(schema).is_valid(record))


if __name__ == "__main__":
    unittest.main()
