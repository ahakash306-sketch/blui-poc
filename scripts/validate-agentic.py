#!/usr/bin/env python3
"""Validate data-only BLUI contracts and their repository references.

Uses the standards-compliant jsonschema library; does not execute component or
example source, fetch remote schemas, publish assets, or install dependencies.
"""
from __future__ import annotations
import argparse
from pathlib import Path, PurePosixPath
import json
import re
import sys
from jsonschema import Draft202012Validator

ROOT = Path(__file__).resolve().parents[1]


def read_json(path: Path):
    def strict_pairs(pairs):
        obj = {}
        for k, v in pairs:
            if k in obj:
                raise ValueError(f"{path}: duplicate JSON property {k}")
            obj[k] = v
        return obj
    return json.loads(path.read_text(encoding="utf-8"), object_pairs_hook=strict_pairs)


def safe_path(root: Path, rel: str, must_exist: bool = True) -> Path:
    p = PurePosixPath(rel)
    if not rel or "\\" in rel or rel.startswith("/") or any(part in ("", ".", "..") for part in rel.split("/")) or p.is_absolute():
        raise ValueError(f"Unsafe relative path: {rel}")
    target = root.joinpath(*p.parts)
    # Reject symlinks as release inputs, even when they currently resolve inside the tree.
    current = root
    for part in p.parts:
        current = current / part
        if current.is_symlink():
            raise ValueError(f"Symlink not allowed in contract path: {rel}")
    if not target.resolve().is_relative_to(root.resolve()):
        raise ValueError(f"Path outside repository: {rel}")
    if must_exist and not target.is_file():
        raise ValueError(f"Missing repository file: {rel}")
    return target


def ids(items, field="id"):
    out = [item[field] for item in items]
    if len(out) != len(set(out)):
        raise ValueError(f"Duplicate {field}: {out}")
    return set(out)


def validate_record(root: Path, record: dict, manifest: dict, lock: dict):
    """Cross-reference one schema-valid record against the inspected checkout."""
    component = record["id"]
    impl = record["implementation"]
    props = record["api"]["props"]
    prop_names = set(props)
    source_files = [safe_path(root, f) for f in impl["files"]]
    dependencies = {**manifest.get("dependencies", {}), **manifest.get("devDependencies", {})}
    ids(impl["externalDependencies"], "name")
    lock_packages = lock.get("packages", {})
    for dep in impl["externalDependencies"]:
        if dependencies.get(dep["name"]) != dep["version"]:
            raise ValueError(f"{component}: dependency {dep['name']} version differs from package.json")
        if lock_packages.get("node_modules/" + dep["name"], {}).get("version") != dep["version"]:
            raise ValueError(f"{component}: dependency {dep['name']} version differs from lockfile")
    ids(record["anatomy"]["required"] + record["anatomy"]["optional"])
    ids(record["api"]["constraints"])
    ids(record["api"]["events"], "prop")
    for name, prop in props.items():
        if "default" in prop and "values" in prop and prop["default"] not in prop["values"]:
            raise ValueError(f"{component}: invalid default for {name}")
    for event in record["api"]["events"]:
        if event["prop"] not in prop_names:
            raise ValueError(f"{component}: event refers to unknown prop {event['prop']}")
        if event["typescript"] != props[event["prop"]]["typescript"]:
            raise ValueError(f"{component}: event type differs from prop {event['prop']}")
    for constraint in record["api"]["constraints"]:
        if "when" in constraint:
            cond = constraint["when"]["prop"]
            if cond not in prop_names or any(p not in prop_names for p in constraint["requireProps"]):
                raise ValueError(f"{component}: constraint {constraint['id']} refers to unknown props")
            if "values" in props[cond] and constraint["when"]["equals"] not in props[cond]["values"]:
                raise ValueError(f"{component}: constraint {constraint['id']} condition outside prop values")
    ids(record["variants"])
    for variant in record["variants"]:
        if variant["prop"] not in prop_names:
            raise ValueError(f"{component}: variant refers to unknown prop {variant['prop']}")
        prop = props[variant["prop"]]
        if "values" in prop and variant["value"] not in prop["values"]:
            raise ValueError(f"{component}: variant {variant['id']} is outside prop values")
    states = ids(record["states"])
    for transition in record["transitions"]:
        if transition["from"] not in states or transition["to"] not in states:
            raise ValueError(f"{component}: transition refers to an unknown state")
    token_ids = ids(record["tokens"])
    # CSS declaration lookup is a cross-reference check, not a CSS parser,
    # computed style check or a TypeScript/API verification.
    css = "\n".join(p.read_text(encoding="utf-8") for p in source_files if p.suffix == ".css")
    declared = set(re.findall(r"(--blui-[a-z0-9-]+)\s*:", css))
    missing = token_ids - declared
    if missing:
        raise ValueError(f"{component}: unknown token declarations in included styles: {sorted(missing)}")
    widths = set(record["responsive"]["referenceWidths"])
    measured = [row["width"] for row in record["responsive"]["measurements"]]
    if len(set(measured)) != len(measured) or not set(measured).issubset(widths):
        raise ValueError(f"{component}: duplicate or unknown responsive measurement width")
    ids(record["examples"])
    for ex in record["examples"]:
        safe_path(root, ex["path"])
    for test in record["verification"]["tests"]:
        source = safe_path(root, test["path"]).read_text(encoding="utf-8")
        if test["case"] not in source:
            raise ValueError(f"{component}: missing referenced test case {test['case']}")
    for mapping in record["design"]["propertyMap"]:
        if mapping["reactProp"] not in prop_names:
            raise ValueError(f"{component}: Figma mapping has unknown React prop")
    if record["publication"]["eligible"] and record["design"]["status"] == "unverified":
        raise ValueError(f"{component}: unresolved design mapping cannot be release eligible")
    ref = record["guide"]["reference"]
    if ref != f"agentic/components/{component}/COMPONENT.md":
        raise ValueError(f"{component}: incorrect generated reference path")
    safe_path(root, ref, must_exist=False)
    guide = record["guide"]["href"]
    if guide.startswith("/#component/") and guide != f"/#component/{component}":
        raise ValueError(f"{component}: guide route does not match catalogue ID")


def validate_graph(records):
    index = {r["id"]: r for r in records}
    if len(index) != len(records):
        raise ValueError("Duplicate component catalog IDs")
    graph = {}
    for r in records:
        deps = set(r["implementation"]["componentDependencies"])
        parent = r["implementation"]["canonicalParent"]
        if parent is not None:
            deps.add(parent)
        unknown = deps - index.keys()
        if unknown:
            raise ValueError(f"{r['id']}: unknown component dependencies: {sorted(unknown)}")
        if r["id"] in deps:
            raise ValueError(f"{r['id']}: self dependency")
        graph[r["id"]] = deps
    active, done = set(), set()
    def visit(cid):
        if cid in active:
            raise ValueError(f"Cyclic component dependency at {cid}")
        if cid in done:
            return
        active.add(cid)
        for dep in sorted(graph[cid]):
            visit(dep)
        active.remove(cid)
        done.add(cid)
    for cid in sorted(graph):
        visit(cid)
    for r in records:
        if r["publication"]["eligible"]:
            for dep in graph[r["id"]]:
                if not index[dep]["publication"]["eligible"]:
                    raise ValueError(f"{r['id']}: release-eligible component depends on unreviewed {dep}")


def load_records(root):
    schema_path = root / "agentic/schemas/component.crd.schema.json"
    schema = read_json(schema_path)
    Draft202012Validator.check_schema(schema)
    validator = Draft202012Validator(schema)
    manifest = read_json(root / "package.json")
    lock = read_json(root / "package-lock.json")
    records = []
    for path in sorted((root / "agentic/components").glob("*/component.crd.json")):
        record = read_json(path)
        errors = list(validator.iter_errors(record))
        if errors:
            msg = "; ".join(f"{'/'.join(map(str, e.absolute_path))}: {e.message}" for e in errors)
            raise ValueError(f"{path.name} ({path.parent.name}): {msg}")
        if record["id"] != path.parent.name:
            raise ValueError(f"{path}: ID does not match directory")
        validate_record(root, record, manifest, lock)
        records.append(record)
    if not records:
        raise ValueError("No component contracts found")
    validate_graph(records)
    return records


def table_escape(value):
    return str(value).replace("|", "\\|").replace("\n", " ")


def bullets(values):
    return "\n".join(f"- {v}" for v in values) or "- None documented."


def guide_text(root, r):
    # Authored CRD is the source of truth; this is a deterministic derived view.
    data = [
        f"# {r['name']} — component reference",
        "",
        "<!-- GENERATED from component.crd.json. Do not edit directly. -->",
        "",
        f"**ID:** `{r['id']}` · **Kind:** {r['kind']} · **Contract version:** {r['componentVersion']}",
        f"**Status:** {r['status']} · **Publication eligible:** {'Yes' if r['publication']['eligible'] else 'No'}",
        "",
        r["purpose"],
        "",
        "## Use when", bullets(r["useWhen"]), "",
        "## Avoid when", bullets(r["avoidWhen"]), "",
        "## Implementation",
        f"Export: `{r['implementation']['export'] or 'Not applicable'}`",
        "",
        "Files:", bullets([f"`{x}`" for x in r["implementation"]["files"]]), "",
        "Setup:", bullets(r["implementation"]["setup"]), "",
        "Required external dependencies:",
        "| Package | Version | Purpose |",
        "| --- | --- | --- |",
        *[f"| {table_escape(x['name'])} | {table_escape(x['version'])} | {table_escape(x['purpose'])} |" for x in r["implementation"]["externalDependencies"]],
        "",
        "Component dependencies: " + (", ".join(r["implementation"]["componentDependencies"]) or "None"),
        "Canonical parent: " + (r["implementation"]["canonicalParent"] or "None"),
        "",
        "## Design mapping",
        f"Status: {r['design']['status']}",
        bullets(r["design"]["notes"]),
        "",
        "## Anatomy",
        "Required:", bullets([f"**{x['id']}** — {x['description']}" for x in r["anatomy"]["required"]]),
        "Optional:", bullets([f"**{x['id']}** — {x['description']}" for x in r["anatomy"]["optional"]]),
        "",
        "## Public React props",
        "| Prop | Type | Required | Explicit default | Audited values | Description |",
        "| --- | --- | --- | --- | --- | --- |",
    ]
    for name, p in r["api"]["props"].items():
        default = json.dumps(p["default"], ensure_ascii=False) if "default" in p else "Not set by wrapper"
        values = ", ".join(str(v) for v in p.get("values", [])) or "See type"
        if "valueCoverage" in p:
            values += f" ({p['valueCoverage']})"
        data.append(f"| `{name}` | `{table_escape(p['typescript'])}` | {'Yes' if p['required'] else 'No'} | {table_escape(default)} | {table_escape(values)} | {table_escape(p['description'])} |")
    data += ["", "### Constraints", bullets([f"**{x['id']}** ({x['enforcement']}): {x['description']}" for x in r["api"]["constraints"]]),
             "", "### Events", bullets([f"`{x['prop']}` — {x['description']} {x['sideEffects']}" for x in r["api"]["events"]]),
             "", "## Variants", bullets([f"**{x['id']}** — {x['description']}" for x in r["variants"]]),
             "", "## States", bullets([f"**{x['id']}** — {x['description']}" for x in r["states"]]),
             "", "### Representative state transitions", "| From | To | Trigger | Behavior |", "| --- | --- | --- | --- |"]
    data += ["| " + " | ".join(table_escape(x[k]) for k in ("from","to","trigger","behavior")) + " |" for x in r["transitions"]]
    data += ["","## Behavior",bullets(r["behavior"]),"","## Responsive behavior",bullets(r["responsive"]["notes"])]
    measures = r["responsive"]["measurements"]
    if measures:
        keys = list(dict.fromkeys(k for m in measures for k in m["values"]))
        data += ["", "| Width | " + " | ".join(keys) + " |", "| --- | " + " | ".join("---" for _ in keys) + " |"]
        data += ["| " + str(m["width"]) + "px | " + " | ".join(table_escape(m["values"].get(k,"—")) for k in keys) + " |" for m in measures]
    data += ["","## Semantic tokens","Exact values remain in the approved token source; these are references.",
             "| ID | Purpose |","| --- | --- |"]
    data += [f"| `{t['id']}` | {table_escape(t['purpose'])} |" for t in r["tokens"]]
    a = r["accessibility"]
    data += ["","## Accessibility",a["semantics"],"",bullets(a["requirements"]),"","### Keyboard",bullets(a["keyboard"]),
             "", "### Focus",bullets(a["focus"]),"","### Reduced motion",bullets(a["reducedMotion"]),"","### Limitations",bullets(a["limitations"]),
             "", "## Composition",bullets(r["composition"]["rules"]),"","Alternatives:",bullets(r["composition"]["alternatives"]),
             "", "## Agent rules",bullets(r["agent"]["selectionRules"]),"","Avoid:",bullets(r["agent"]["forbiddenCombinations"]),"",f"Fallback: {r['agent']['fallback']}",
             "", "## Typed examples"]
    for ex in r["examples"]:
        source = safe_path(root, ex["path"]).read_text(encoding="utf-8").rstrip()
        data += ["", f"### {ex['title']}", ex["description"], f"Source: `{ex['path']}`", "", "```tsx", source, "```"]
    data += ["","## Verification",f"Status: {r['verification']['status']}", ""]
    data += [f"- `{x['path']}` — {x['case']}: {x['coverage']}" for x in r["verification"]["tests"]]
    data += ["","Evidence:",bullets(r["verification"]["evidence"]),"","Pending:",bullets(r["verification"]["pending"]),
             "", "## Release limitations",bullets(r["limitations"]),"","Publication blockers:",bullets(r["publication"]["blockers"]),
             "",f"Public usage guide route: `{r['guide']['href']}`",""]
    return "\n".join(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=ROOT, help="Repository root; defaults to script location")
    parser.add_argument("--write-guides", action="store_true", help="Regenerate only derived per-component Markdown")
    args = parser.parse_args()
    root = args.root.resolve()
    try:
        records = load_records(root)
        for record in records:
            p = safe_path(root, record["guide"]["reference"], must_exist=not args.write_guides)
            desired = guide_text(root, record)
            if args.write_guides:
                p.write_text(desired, encoding="utf-8")
            elif p.read_text(encoding="utf-8") != desired:
                raise ValueError(f"{record['id']}: generated guide drift; run with --write-guides after review")
            print(f"{record['id']}: schema and cross-references valid; {record['status']}; release eligible={record['publication']['eligible']}")
        print(f"Validated {len(records)} CRD(s) and generated reference(s).")
        return 0
    except (ValueError, OSError, KeyError, TypeError) as exc:
        print(f"Agentic validation failed: {exc}", file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())
