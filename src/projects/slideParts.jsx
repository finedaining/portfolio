import './slideParts.css'

/* 슬라이드(2082×1249) 안에서 쓰는 작은 부품 — 위치·크기는 슬라이드 좌표 기준 */

/* 한 줄 텍스트 (높이 h = 줄 높이) */
export function Tx({ x, y, h, size, color = '#000', weight, ls, font = 'sf', children }) {
  const cls = font === 'sf' ? 'sk__sf' : font === 'inter' ? 'sp__inter' : ''
  return (
    <p
      className={`sp__tx ${cls}`}
      style={{
        left: x, top: y, fontSize: size, color, fontWeight: weight,
        letterSpacing: ls ?? size * -0.004, lineHeight: `${h}px`,
      }}
    >
      {children}
    </p>
  )
}

/* 여러 줄 본문 (자동 줄바꿈, 단어 단위) */
export function Body({ x, y, w, size = 20, lh = 28, color = '#000', children }) {
  return (
    <div className="sp__body" style={{ left: x, top: y, width: w, fontSize: size, lineHeight: `${lh}px`, color, letterSpacing: size * -0.004 }}>
      {children}
    </div>
  )
}

/* 흰 카드 */
export function Card({ x, y, w, h, pad = 0, radius = 24, bg = '#fff', children, style }) {
  return (
    <div
      className="sp__card"
      style={{ left: x, top: y, width: w, height: h, padding: pad, borderRadius: radius, background: bg, ...style }}
    >
      {children}
    </div>
  )
}

/* 카드 안을 꽉 채우는 이미지 */
export function Fill({ src, alt = '', fit = 'contain', radius }) {
  return <img src={src} alt={alt} className="sp__fill" style={{ objectFit: fit, borderRadius: radius }} />
}

/* 해시태그 알약 */
export function Pill({ x, y, w, bg, children }) {
  return (
    <div className="sp__pill sk__sf" style={{ left: x, top: y, width: w, background: bg }}>
      {children}
    </div>
  )
}
