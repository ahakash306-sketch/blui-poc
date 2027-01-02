import { useState } from "react"
import { DragDrop, InfiniteScroll } from "../../../../src/Layout"

const sessions = Array.from({ length: 36 }, (_, index) => ({
  id: String(index + 1),
  label: "Session " + (index + 1)
}))

export function Example() {
  const [items, setItems] = useState(sessions)
  const [count, setCount] = useState(12)
  const [selectedId, setSelectedId] = useState("1")

  function reorder(id: string, targetId: string) {
    setItems(previous => {
      const next = previous.slice()
      const from = next.findIndex(item => item.id === id)
      const to = next.findIndex(item => item.id === targetId)
      next.splice(to, 0, ...next.splice(from, 1))
      return next
    })
  }

  async function loadMore(signal: AbortSignal) {
    await new Promise(resolve => setTimeout(resolve, 450))
    if (!signal.aborted) setCount(previous => Math.min(items.length, previous + 12))
  }

  return <InfiniteScroll label="Sessions" itemName="sessions" hasMore={count < items.length} onLoadMore={loadMore}>
    <DragDrop label="Reorder sessions" items={items.slice(0, count)} selectedId={selectedId}
      onSelect={setSelectedId} onReorder={reorder} />
  </InfiniteScroll>
}
