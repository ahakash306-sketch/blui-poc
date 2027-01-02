import { useState } from "react"
import { InfiniteScroll, VirtualisedList } from "../../../../src/Layout"

const items = Array.from({ length: 36 }, (_, index) => ({
  id: String(index + 1),
  label: "Session " + (index + 1)
}))

export function Example() {
  const [count, setCount] = useState(12)
  const [selectedId, setSelectedId] = useState("1")

  async function loadPage(signal: AbortSignal) {
    await new Promise(resolve => setTimeout(resolve, 450))
    if (!signal.aborted) setCount(previous => Math.min(items.length, previous + 12))
  }

  return <InfiniteScroll label="Sessions" itemName="sessions" hasMore={count < items.length} onLoadMore={loadPage}>
    <VirtualisedList label="Sessions" items={items.slice(0, count)} selectedId={selectedId} onSelect={setSelectedId} />
  </InfiniteScroll>
}
