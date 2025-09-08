import React from 'react'

type Props = {
  page: number
  pages: number
  onPrev: () => void
  onNext: () => void
  onJump: (p: number) => void
}

export default function Pagination({ page, pages, onPrev, onNext, onJump }: Props) {
  const [jump, setJump] = React.useState(page)
  React.useEffect(() => setJump(page), [page])

  return (
    <div className="pagination">
      <button onClick={onPrev} disabled={page <= 1}>← Prev</button>
      <span className="small">Page <strong>{page}</strong> of <strong>{pages}</strong></span>
      <button onClick={onNext} disabled={page >= pages}>Next →</button>

      <label style={{ display: 'inline-flex', gap: 6, alignItems: 'center', marginLeft: 8 }}>
        Jump to:
        <input type="number" min={1} max={pages} value={jump} onChange={(e) => setJump(Math.max(1, Math.min(pages, Number(e.target.value))))} />
        <button onClick={() => onJump(jump)}>Go</button>
      </label>
    </div>
  )
}