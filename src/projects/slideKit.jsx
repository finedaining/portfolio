import { useEffect, useLayoutEffect, useRef } from 'react'
import './slideKit.css'

/* ──────────────────────────────────────────────────────────────
   Figma 슬라이드(2082×1249)를 웹으로 옮길 때 쓰는 공통 부품
   - Slide        : 프레임 좌표를 그대로 쓰고, 화면 너비에 맞춰 통째로 축소/확대
   - ScrollLayer  : 슬라이드 안에서 세로로 스크롤되는 레이어
   - T            : 절대 위치 텍스트
   - DesignComment: design point 말풍선
────────────────────────────────────────────────────────────── */

export const W = 2082
export const H = 1249

/* ── 슬라이드 안에서 세로 스크롤되는 레이어 ──
   슬라이드가 축소(scale) 상태라 휠 이동량을 1/scale 로 보정하고,
   위/아래 끝에서는 휠 이벤트를 페이지로 넘긴다. */
export function ScrollLayer({ height, width = W, light, hintClass = '', bg, children }) {
  const ref = useRef(null)
  const hintRef = useRef(null)
  useEffect(() => {
    const el = ref.current
    const onWheel = (e) => {
      const s = el.getBoundingClientRect().width / el.offsetWidth || 1
      const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? el.clientHeight : 1
      const dy = (e.deltaY * unit) / s
      const max = el.scrollHeight - el.clientHeight
      if ((dy < 0 && el.scrollTop <= 0) || (dy > 0 && el.scrollTop >= max - 1)) return
      e.preventDefault()
      el.scrollTop = Math.max(0, Math.min(max, el.scrollTop + dy))
    }
    const onScroll = () => hintRef.current?.classList.toggle('is-hidden', el.scrollTop > 40)
    el.addEventListener('wheel', onWheel, { passive: false })
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      el.removeEventListener('wheel', onWheel)
      el.removeEventListener('scroll', onScroll)
    }
  }, [])
  return (
    <>
      <div ref={ref} className="sk__scroll">
        <div style={{ position: 'relative', width, height, background: bg }}>{children}</div>
      </div>
      <div ref={hintRef} className={`sk__scroll-hint${light ? ' sk__scroll-hint--light' : ''}${hintClass ? ` ${hintClass}` : ''}`}>↓ SCROLL</div>
    </>
  )
}

/* ── 슬라이드 스케일러 ── */
export function Slide({ label, bg, width = W, height = H, children }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const el = ref.current
    const fit = () => el.style.setProperty('--s', String(el.clientWidth / width))
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)
    return () => ro.disconnect()
  }, [width])
  return (
    <section
      ref={ref} className="sk__slide" aria-label={label}
      style={{ background: bg, '--sw': `${width}px`, '--sh': `${height}px` }}
    >
      <div className="sk__canvas">{children}</div>
    </section>
  )
}

/* ── 절대 위치 텍스트 ── */
export function T({ x, y, w, size, color, weight, ls, lh = 'normal', mid, className = 'sk__sf', children }) {
  return (
    <p
      className={className}
      style={{
        position: 'absolute', left: x, top: y, width: w, margin: 0,
        transform: mid ? 'translateY(-50%)' : undefined,
        fontSize: size, color, fontWeight: weight, letterSpacing: ls,
        lineHeight: lh, whiteSpace: 'nowrap',
      }}
    >
      {children}
    </p>
  )
}

/* ── design point 말풍선 (base: 말풍선 아이콘 svg가 있는 폴더) ── */
export function DesignComment({ base, left, top, lines, size, ls, textLeft, textTop, textW, textH }) {
  return (
    <div style={{ position: 'absolute', left, top, width: 472.726, height: 257.85, overflow: 'clip' }}>
      <div
        style={{
          position: 'absolute', left: 71.27, top: 'calc(50% - 20.96px)', transform: 'translateY(-50%)',
          width: 388.872, height: 199.153, background: '#fff', borderRadius: 20.963,
          filter: 'drop-shadow(0 4.193px 7.861px rgba(0,0,0,0.15))',
        }}
      />
      <img src={`${base}/2a0a1.svg`} alt="" style={{ position: 'absolute', left: 418.22, top: 18.87, width: 31.445, height: 31.445 }} />
      <img src={`${base}/4d612.svg`} alt="" style={{ position: 'absolute', left: 7.34, top: 13.63, width: 44.023, height: 41.948 }} />
      <T x={86.16} y={35.03} mid size={30} weight={300} ls={-0.12} color="#d9d9d9">design point</T>
      <div
        style={{
          position: 'absolute', left: textLeft, top: textTop, width: size < 19 ? 368 : textW, height: textH,
          transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', justifyContent: 'center',
          fontSize: 20, letterSpacing: -0.08, color: '#000', lineHeight: '26px', wordBreak: 'keep-all',
        }}
      >
        {(size < 19 ? [lines.join(' ')] : lines).map((l) => <p key={l} style={{ margin: 0 }}>{l}</p>)}
      </div>
    </div>
  )
}
