/* Blueprint-style system diagram drawn from { nodes, edges }. */
const W = (label) => Math.max(78, label.length * 7.4 + 26)
const H = 34

function Node({ n }) {
  const w = W(n.label)
  const x = n.x - w / 2
  const y = n.y - H / 2
  if (n.kind === 'band') {
    return (
      <g className="sn sn-band">
        <rect x={x - 120} y={y} width={w + 240} height={H} rx="4" />
        <text x={n.x} y={n.y + 4.5}>{n.label}</text>
      </g>
    )
  }
  return (
    <g className={`sn sn-${n.kind || 'proc'}`}>
      {n.kind === 'store' ? (
        <>
          <path d={`M${x} ${y + 6} v${H - 12} a${w / 2} 6 0 0 0 ${w} 0 v${-(H - 12)}`} />
          <ellipse cx={n.x} cy={y + 6} rx={w / 2} ry="6" />
        </>
      ) : n.kind === 'doc' ? (
        <path d={`M${x} ${y} h${w - 10} l10 10 v${H - 10} h${-w} z M${x + w - 10} ${y} v10 h10`} />
      ) : (
        <rect x={x} y={y} width={w} height={H} rx={n.kind === 'hub' ? H / 2 : 4} />
      )}
      <text x={n.x} y={n.y + 4.5}>{n.label}</text>
    </g>
  )
}

export default function Schematic({ data, title }) {
  const byId = Object.fromEntries(data.nodes.map((n) => [n.id, n]))
  return (
    <svg className="schematic" viewBox="0 0 600 300" role="img" aria-label={`System diagram for ${title}`}>
      <defs>
        <marker id="arrow" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L8 4 L0 8 z" className="arrowhead" />
        </marker>
      </defs>
      {data.edges.map(([a, b]) => {
        const A = byId[a]
        const B = byId[b]
        const horizontal = Math.abs(B.x - A.x) > Math.abs(B.y - A.y)
        const sx = horizontal ? A.x + (B.x > A.x ? 1 : -1) * (W(A.label) / 2) : A.x
        const sy = horizontal ? A.y : A.y + (B.y > A.y ? 1 : -1) * (H / 2)
        const ex = horizontal ? B.x - (B.x > A.x ? 1 : -1) * (W(B.label) / 2 + 2) : B.x
        const ey = horizontal ? B.y : B.y - (B.y > A.y ? 1 : -1) * (H / 2 + 6)
        const mx = (sx + ex) / 2
        const my = (sy + ey) / 2
        const d = horizontal ? `M${sx} ${sy} C${mx} ${sy} ${mx} ${ey} ${ex} ${ey}` : `M${sx} ${sy} C${sx} ${my} ${ex} ${my} ${ex} ${ey}`
        return <path key={a + b} className="se" d={d} markerEnd="url(#arrow)" />
      })}
      {data.nodes.map((n) => (
        <Node key={n.id} n={n} />
      ))}
    </svg>
  )
}
