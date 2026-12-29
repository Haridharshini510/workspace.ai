/**
 * Pixel-art glyphs. Each tone has its own cluster shape, matching the
 * reference: ink = solid blob, green = scattered, amber = plus, lavender =
 * open corners. Sizes are the box (32 in the reference), cells are drawn on a
 * 32-unit grid so they scale cleanly.
 */
export type GlyphTone = 'ink' | 'green' | 'amber' | 'lavender'
export type GlyphShape = 'blob' | 'scatter' | 'plus' | 'corners'

const GLYPH_COLORS: Record<GlyphTone, string> = {
  ink: '#181818',
  green: '#a2e198',
  amber: '#ffcc40',
  lavender: '#aeabff',
}

/** 4x4 cell maps, row by row. */
const SHAPES: Record<GlyphShape, number[]> = {
  blob: [0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 0],
  scatter: [1, 1, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1],
  plus: [0, 0, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 0, 1, 0, 0],
  corners: [1, 0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1, 0, 0, 1],
}

const CELL = 5.6
const GAP = 3.2

export function PixelGlyph({
  shape = 'blob',
  tone = 'ink',
  size = 32,
  className = '',
  style,
}: {
  shape?: GlyphShape
  tone?: GlyphTone
  size?: number
  className?: string
  style?: React.CSSProperties
}) {
  const cells = SHAPES[shape]
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      style={{ display: 'block', flexShrink: 0, width: size, height: size, ...style }}
      aria-hidden="true"
    >
      {cells.map((on, i) =>
        on ? (
          <rect
            key={i}
            x={(i % 4) * (CELL + GAP)}
            y={Math.floor(i / 4) * (CELL + GAP)}
            width={CELL}
            height={CELL}
            rx={1.2}
            fill={GLYPH_COLORS[tone]}
          />
        ) : null
      )}
    </svg>
  )
}

export function PixelMark({ size = 26, className = '' }: { size?: number; className?: string }) {
  return <img className={className} src="/verseo/mark.svg" width={size} height={size} alt="" />
}
