import { StickyContainer, ScrollArea } from "../../../../src/Layout"

export const Example = () => <ScrollArea label="Sessions"><StickyContainer label="Schedule" /><ol>{Array.from({ length: 24 }, (_, i) => <li key={i}>Session {i + 1}</li>)}</ol></ScrollArea>
