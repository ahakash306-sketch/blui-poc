import { useState } from "react"
import { VirtualisedList } from "../../../../src/Layout"

const items = Array.from({ length: 10000 }, (_, i) => ({ id: String(i + 1), label: "Session " + (i + 1) }))

export function Example() {
  const [selectedId, setSelectedId] = useState("1")
  return <VirtualisedList label="Sessions" items={items} selectedId={selectedId} onSelect={setSelectedId} />
}
