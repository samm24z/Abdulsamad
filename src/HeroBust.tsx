import { useEffect, useRef } from 'react'

// Head poses from the video, ordered from facing front to turned right.
// Negative cursor positions use the mirrored frames to turn left.
const POSES = ['/hero/pose-0.jpg', '/hero/pose-1.jpg', '/hero/pose-2.jpg', '/hero/pose-3.jpg']

export default function HeroBust() {
  const host = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const imgs = useRef<(HTMLImageElement | null)[]>([])
  const nodAt = useRef(-1)

  useEffect(() => {
    const el = host.current!, st = stage.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ptr = { x: 0, y: 0 }, sm = { x: 0, y: 0 }
    // Map the cursor across the whole viewport: far left = full left turn,
    // centre = facing front, far right = full right turn.
    const onMove = (e: PointerEvent) => {
      ptr.x = (e.clientX / window.innerWidth) * 2 - 1
      ptr.y = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)

    let raf = 0
    const tick = () => {
      sm.x += (ptr.x - sm.x) * (reduce ? 1 : 0.09)
      sm.y += (ptr.y - sm.y) * (reduce ? 1 : 0.09)
      const t = performance.now() / 1000
      // Mouse X -> head yaw: fractional index into the pose strip, cross-faded.
      const f = Math.min(Math.abs(sm.x), 1) * (POSES.length - 1)
      const lo = Math.floor(f), frac = f - lo
      // Flip horizontally to look left. Quick flip-less front pose so the swap is invisible.
      st.style.setProperty('--flip', sm.x < -0.02 ? '-1' : '1')
      imgs.current.forEach((img, i) => {
        if (!img) return
        img.style.opacity = i === lo ? '1' : i === lo + 1 ? String(frac) : '0'
        img.style.zIndex = i === lo + 1 ? '2' : '1'
      })
      // Nod on click + subtle idle breathing and pitch following the cursor.
      let nod = 0
      if (nodAt.current >= 0) {
        const p = (performance.now() - nodAt.current) / 1100
        if (p >= 1) nodAt.current = -1
        else nod = Math.sin(p * Math.PI * 3) * (1 - p)
      }
      const breathe = reduce ? 0 : Math.sin(t * 1.6) * 3
      st.style.transform = `translate(${sm.x * -10}px, ${sm.y * 8 + breathe + nod * 9}px) scale(${1.04 + nod * 0.012}) rotate(${sm.x * 1.2}deg)`
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => { cancelAnimationFrame(raf); window.removeEventListener('pointermove', onMove) }
  }, [])

  return (
    <div ref={host} onClick={() => { nodAt.current = performance.now() }} className="relative h-full w-full cursor-pointer overflow-hidden bg-[#17181c]" role="img" aria-label="Stone bust with neon glasses that turns its head to follow your cursor">
      <div ref={stage} className="absolute inset-0 will-change-transform">
        {POSES.map((src, i) => (
          <img key={src} ref={n => { imgs.current[i] = n }} src={src} alt="" draggable={false}
            className="absolute inset-0 h-full w-full select-none object-cover"
            style={{ objectPosition: '50% 42%', transform: 'scaleX(var(--flip, 1))' }} />
        ))}
      </div>
    </div>
  )
}
