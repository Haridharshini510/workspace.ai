import { useLayoutEffect, useRef, useState } from 'react'
import { longCopy, useCases } from '@/lib/landing-content'
import { SectionHeading } from './SectionHeading'
import { PixelGlyph } from './PixelGlyph'

/** One window frame: chrome strip with the section label, then a row per use
 *  case. The open row carries the number plate, the icon plate, the copy and a
 *  minus control; the rest sit collapsed underneath. */
export function UseCasesSection() {
  const [open, setOpen] = useState(0)
  const focusRow = useRef<HTMLElement | null>(null)

  function toggle(button: HTMLButtonElement, index: number) {
    // The expanded and collapsed variants replace the triggering button.
    if (button === document.activeElement) focusRow.current = button.closest('.uc-row')
    setOpen(index)
  }

  useLayoutEffect(() => {
    focusRow.current?.querySelector('button')?.focus()
    focusRow.current = null
  }, [open])

  return (
    <section id="use-cases" className="sec">
      <div className="wrap">
        <SectionHeading eyebrow={useCases.eyebrow} title={useCases.title} subtitle={longCopy.useCases.subtitle} />

        <div className="uc-frame rv">
          <div className="uc-chrome">
            <span className="uc-dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="uc-sep" aria-hidden="true" />
            <span className="uc-label">{useCases.entries[open]?.title ?? useCases.eyebrow}</span>
            <span className="uc-pill" aria-hidden="true" />
          </div>

          {useCases.entries.map((entry, i) => {
            const on = i === open
            return on ? (
              <div key={entry.number} className="uc-row">
                <div className="uc-open">
                  <span className="uc-num-cell">
                    <span className="uc-num-plate">{entry.number}</span>
                    <span className="uc-rule" aria-hidden="true" />
                  </span>
                  <span className="uc-icon" aria-hidden="true">
                    <span className="uc-icon-in">
                      <PixelGlyph shape={entry.shape} tone={entry.tone} size={32} />
                    </span>
                  </span>
                  <div className="uc-text">
                    <h3>{entry.title}</h3>
                    <p>{longCopy.useCases.entries[i]}</p>
                  </div>
                  <button
                    className="uc-ctl"
                    aria-expanded="true"
                    aria-label={`Collapse ${entry.title}`}
                    onClick={event => toggle(event.currentTarget, -1)}
                  >
                    <span className="uc-minus" />
                  </button>
                </div>
              </div>
            ) : (
              <div key={entry.number} className="uc-row">
                <button
                  className="uc-shut"
                  aria-expanded="false"
                  onClick={event => toggle(event.currentTarget, i)}
                >
                  <span className="uc-num">{entry.number}</span>
                  <h3>{entry.title}</h3>
                  <span className="uc-ctl" aria-hidden="true">
                    <span className="uc-plus" />
                  </span>
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
