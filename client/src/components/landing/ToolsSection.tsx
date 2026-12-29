import { toolsStrip } from '@/lib/landing-content'

export function ToolsSection() {
  const row = [...toolsStrip.tools, ...toolsStrip.tools, ...toolsStrip.tools, ...toolsStrip.tools]
  return (
    <section className="strip" aria-label={toolsStrip.caption}>
      <p className="strip-caption rv">{toolsStrip.caption}</p>
      <div className="marquee rev" aria-hidden="true">
        {row.map((name, i) => (
          <span className="tool-cell" key={`${name}-${i}`}>
            <img src={`/verseo/tool${i % 6}.png`} alt="" />
          </span>
        ))}
      </div>
    </section>
  )
}
