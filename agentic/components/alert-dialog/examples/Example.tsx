import { AlertDialog } from "../../../../src/AlertDialog"
export function Example() { return <AlertDialog trigger="Delete draft" title="Delete this draft?" description="This cannot be undone." confirm="Delete draft" onConfirm={() => { /* caller action */ }} /> }
