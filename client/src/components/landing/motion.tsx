import { useEffect, useRef, useState } from 'react'

/** Adds `.in` to every `.rv` element once it scrolls into view.
 *  Timing and easing live in landing.css so the markup stays declarative. */
export function useReveal() {
  useEffect(() => {
    const root = document.querySelector('.lp')
    if (!root) return
    const seen = new WeakSet<Element>()
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !seen.has(e.target)) {
            seen.add(e.target)
            e.target.classList.add('in')
          }
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    )
    const scan = () => root.querySelectorAll('.rv:not(.in)').forEach((el) => io.observe(el))
    scan()
    const mo = new MutationObserver(scan)
    mo.observe(root, { childList: true, subtree: true })
    return () => {
      io.disconnect()
      mo.disconnect()
    }
  }, [])
}

/** 0..1 progress of an element being scrolled through the viewport. */
export function useScrollProgress<T extends HTMLElement>(offset = 0) {
  const ref = useRef<T>(null)
  const [p, setP] = useState(0)
  useEffect(() => {
    let raf = 0
    const read = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const r = el.getBoundingClientRect()
      const total = Math.max(1, el.offsetHeight - (el.firstElementChild?.clientHeight ?? window.innerHeight))
      setP(Math.min(1, Math.max(0, (offset - r.top) / total)))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read)
    }
    read()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [offset])
  return { ref, p }
}

// Keep the two-column walkthrough on scaled laptop displays.
const inlineStepsQuery = '(max-width: 809px), (max-width: 1199px) and (max-height: 539px)'

export function useInlineSteps() {
  const [inline, setInline] = useState(() => window.matchMedia(inlineStepsQuery).matches)
  useEffect(() => {
    const mq = window.matchMedia(inlineStepsQuery)
    const update = () => setInline(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])
  return inline
}

/** Counts from 0 to the number inside `value` ("1,535%") once visible. */
export function useCountUp(value: string, duration = 1500) {
  const ref = useRef<HTMLSpanElement>(null)
  const [text, setText] = useState('0' + value.replace(/[\d.,]/g, ''))
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const target = Number(value.replace(/[^\d.]/g, '')) || 0
    const suffix = value.replace(/[\d.,]/g, '')
    let raf = 0
    let start = 0
    const tick = (t: number) => {
      if (!start) start = t
      const k = matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : Math.min(1, (t - start) / duration)
      const eased = 1 - Math.pow(1 - k, 3)
      const n = Math.round(target * eased)
      setText(n.toLocaleString('en-US') + suffix)
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect()
          raf = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.35 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      if (raf) cancelAnimationFrame(raf)
    }
  }, [value, duration])
  return { ref, text }
}

/** Types out lines one character at a time, then holds. */
export function useTypewriter(lines: string[], speed = 26, gap = 260) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState<string[]>([])
  useEffect(() => {
    let alive = true
    let i = 0
    let c = 0
    const step = () => {
      if (!alive) return
      if (i >= lines.length) return
      const line = lines[i]
      c++
      setShown((prev) => {
        const next = prev.slice(0, i)
        next[i] = line.slice(0, c)
        return next
      })
      if (c >= line.length) {
        i++
        c = 0
        window.setTimeout(step, gap)
      } else {
        window.setTimeout(step, speed)
      }
    }
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) setShown(lines)
      else step()
    })
    observer.observe(el)
    return () => {
      alive = false
      observer.disconnect()
    }
  }, [lines, speed, gap])
  return { ref, shown }
}
