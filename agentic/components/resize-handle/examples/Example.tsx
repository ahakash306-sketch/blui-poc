import { PanelGroup, ResizablePanel } from "../../../../src/Layout"
export const Example = () => <PanelGroup initialSize={60}><ResizablePanel id="main" label="Main">Main</ResizablePanel><ResizablePanel id="notes" label="Notes">Notes</ResizablePanel></PanelGroup>
