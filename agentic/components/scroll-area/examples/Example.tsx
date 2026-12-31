import { ScrollArea } from "../../../../src/Layout"

export const Example = () => <ScrollArea label="Project notes" className="max-h-48">
  <ol>{Array.from({ length: 20 }, (_, index) => <li key={index}>Note {index + 1}</li>)}</ol>
</ScrollArea>
