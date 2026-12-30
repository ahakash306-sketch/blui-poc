# BLUI agentic contract foundation — v0.1 pilot

This folder establishes the **Component Requirements Document (CRD)** contract for BLUI. JSON is the authored source of truth; per-component Markdown is generated from that JSON. The first pilot is Button. The contract is intended for internal review before later public release-generation. It is not yet a public manifest or an npm package.

## Files

- `schemas/component.crd.schema.json`: strict JSON Schema draft 2020-12, with independent review/publication status.
- `components/button/component.crd.json`: evidence-based Button contract (implemented, not release eligible).
- `components/button/COMPONENT.md`: generated readable guide; do not edit directly.
- `components/button/examples/ButtonExamples.tsx`: typed usage example.
- `components/button/examples/Button.contract.tsx`: compile-time assertions for the exact BLUI prop allowlist, observed enum usage and forbidden props/combinations.
- `tsconfig.json`: separate example/contract fixture typecheck, avoiding changes to the existing application's TypeScript configuration.
- `tests/test_crd.py`: standard-library test runner for schema/graph/source-reference fixtures.
- `../scripts/validate-agentic.py`: standards-compliant schema validation, graph/cross-reference checks, and deterministic guide generation.

Contract version 0.1.0 is the pilot contract version, not a new release number for the React package. No package.json or lockfile changes are included.

## Work locally

Use Python 3.10+ and the pinned jsonschema validator from `requirements-validation.txt` in a suitable development environment, such as an isolated Python virtual environment. This provisional validator avoids requiring a change to the React npm dependency tree. With the actual repository checked out:

```bash
python -m pip install -r agentic/requirements-validation.txt
python scripts/validate-agentic.py --write-guides  # only after an intentional CRD/example edit
python scripts/validate-agentic.py                 # read-only schema/reference/drift checks
python -m unittest discover -s agentic/tests -p 'test_*.py' -v

npm ci
npm exec --offline -- tsc -p agentic/tsconfig.json
npm run typecheck
npm run build
npm test
```

Only run dependency installation with the appropriate development environment and owner permission. The Python tests are separate from the project's Playwright suite. They verify the JSON Schema, graph/dependency references, safe file paths, actual declared token IDs, test-case names and generated Markdown. They do **not** execute the React implementation or certify Figma, computed styles, the TypeScript API, accessibility or browser behavior. The TypeScript fixture provides separate API assertions once the exact locked JS packages are available.

## Authoring discipline

1. Edit the component's `component.crd.json`; inspect actual source, typed props, CSS, tests and approved design.
2. Keep known vs unverified information explicit, including design maps and upstream type defaults.
3. Do not invent a public property, token, variant, backend behavior or accessibility result. `values` may be an audited subset of an inherited type, not a claim of exhaustive upstream enum membership.
4. Mark review status and publication blockers honestly. Only after design, implementation, documentation and tests agree can a separate reviewed release qualify for public distribution.
5. Regenerate the readable guide and run validation/test commands. Keep internal workflow/provenance out of later public artifacts.

The next pilots are Text Field and Select. Their approved field-label behavior and motion foundation still need to be reconciled with the canonical implementation before reviewed publication. No registry, token JSON, public distribution or CLI is included in this increment.
