"""Schema and semantic-validator fixtures for the draft Button CRD."""
from copy import deepcopy
import importlib.util
from pathlib import Path
import unittest
from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[2]
spec = importlib.util.spec_from_file_location("validate_agentic", ROOT / "scripts/validate-agentic.py")
lib = importlib.util.module_from_spec(spec)
spec.loader.exec_module(lib)
schema = lib.read_json(ROOT / "agentic/schemas/component.crd.schema.json")
record = lib.read_json(ROOT / "agentic/components/button/component.crd.json")
manifest = lib.read_json(ROOT / "package.json")
lock = lib.read_json(ROOT / "package-lock.json")
validator = Draft202012Validator(schema)


class CRDTests(unittest.TestCase):
    def test_schema_and_positive_record(self):
        Draft202012Validator.check_schema(schema)
        validator.validate(record)
        lib.validate_record(ROOT, record, manifest, lock)
        lib.validate_graph([record])
        self.assertEqual(len(record["api"]["props"]), 10)
        self.assertEqual(len(record["variants"]), 7)
        self.assertFalse(record["publication"]["eligible"])

    def test_missing_required_field(self):
        bad = deepcopy(record); del bad["api"]
        self.assertFalse(validator.is_valid(bad))

    def test_unknown_key(self):
        bad = deepcopy(record); bad["fictionalFeature"] = True
        self.assertFalse(validator.is_valid(bad))

    def test_release_gate(self):
        bad = deepcopy(record); bad["publication"]["eligible"] = True
        self.assertFalse(validator.is_valid(bad))

    def test_default_values(self):
        bad = deepcopy(record); bad["api"]["props"]["type"]["default"] = "invented"
        with self.assertRaisesRegex(ValueError, "invalid default"):
            lib.validate_record(ROOT, bad, manifest, lock)

    def test_unknown_token(self):
        bad = deepcopy(record); bad["tokens"].append({"id":"--blui-invented","purpose":"Invalid fixture"})
        with self.assertRaisesRegex(ValueError, "unknown token"):
            lib.validate_record(ROOT, bad, manifest, lock)

    def test_unsafe_file_path(self):
        bad = deepcopy(record); bad["implementation"]["files"].append("../unapproved.ts")
        with self.assertRaisesRegex(ValueError, "Unsafe relative path"):
            lib.validate_record(ROOT, bad, manifest, lock)

    def test_duplicate_ids(self):
        with self.assertRaisesRegex(ValueError, "Duplicate component"):
            lib.validate_graph([record, deepcopy(record)])

    def test_unknown_dependencies(self):
        bad = deepcopy(record); bad["implementation"]["componentDependencies"] = ["missing"]
        with self.assertRaisesRegex(ValueError, "unknown component"):
            lib.validate_graph([bad])

    def test_cyclic_dependencies(self):
        first=deepcopy(record); second=deepcopy(record)
        first["implementation"]["componentDependencies"]=["other"]
        second["id"]="other"; second["implementation"]["componentDependencies"]=["button"]
        with self.assertRaisesRegex(ValueError, "Cyclic"):
            lib.validate_graph([first,second])

    def test_invalid_variant(self):
        bad=deepcopy(record); bad["variants"][0]["value"]="invented"
        with self.assertRaisesRegex(ValueError, "outside prop values"):
            lib.validate_record(ROOT,bad,manifest,lock)

    def test_unknown_constraint_prop(self):
        bad=deepcopy(record); bad["api"]["constraints"][0]["requireProps"]=["unrecognized"]
        with self.assertRaisesRegex(ValueError, "unknown props"):
            lib.validate_record(ROOT,bad,manifest,lock)

    def test_unknown_state_transition(self):
        bad=deepcopy(record); bad["transitions"][0]["to"]="unrecognized"
        with self.assertRaisesRegex(ValueError, "unknown state"):
            lib.validate_record(ROOT,bad,manifest,lock)

    def test_drift_check(self):
        generated=lib.guide_text(ROOT,record)
        saved=(ROOT/record["guide"]["reference"]).read_text(encoding="utf-8")
        self.assertEqual(saved,generated)

    def test_wrong_dependency_version(self):
        bad=deepcopy(record); bad["implementation"]["externalDependencies"][0]["version"]="0.0.1"
        with self.assertRaisesRegex(ValueError, "differs from package.json"):
            lib.validate_record(ROOT,bad,manifest,lock)


if __name__ == "__main__":
    unittest.main()
