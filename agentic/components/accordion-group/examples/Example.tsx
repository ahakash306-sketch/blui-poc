import { Accordion } from "../../../../src/Accordion"
export function Example() { return <Accordion items={[{id:"a",title:"Details",content:"More information"},{id:"b",title:"Notes",content:"Additional notes"}]} multiple defaultOpen={["a"]} /> }
