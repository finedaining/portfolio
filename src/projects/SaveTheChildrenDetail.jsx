import { useEffect } from 'react'
import TopButton from '../components/TopButton'
import { Slide, ScrollLayer, T, DesignComment as KitDesignComment } from './slideKit'
import './SaveTheChildrenDetail.css'

/* ──────────────────────────────────────────────────────────────
   세이브 더 칠드런 상세 — Figma "ppt 포트폴리오" 슬라이드 4장
     ① 표지·설명 (1326:31411)
     ② 메인 1~3 (1326:25830 / 26208 / 26556) → 한 슬라이드로 합쳐 안에서 세로 스크롤
   각 슬라이드는 Figma 프레임 좌표를 그대로 쓰고,
   <Slide>가 화면 너비에 맞춰 통째로 축소/확대한다.
   에셋: /public/images/savethechildren/figma/
     - 노트북·폰 목업과 긴 PC/모바일 페이지는 Figma에서 내보낸 이미지, 글자는 HTML 텍스트
────────────────────────────────────────────────────────────── */

const A = (name) => `/images/savethechildren/figma/${name}`
const DesignComment = (props) => <KitDesignComment base="/images/savethechildren/figma" {...props} />

/* 메인 슬라이드 크기(표지보다 5×3px 큼) · 스크롤 전체 길이(모바일 페이지 맨 아래) */
const MAIN_W = 2087
const MAIN_H = 1252
const MAIN_SCROLL_H = 3959

const BLUE = '#b4c5cc'
const RED = '#da291c'

/* 절대 위치 이미지 */
function Pic({ src, x, y, w, h, style }) {
  return (
    <img
      src={A(src)} alt=""
      style={{ position: 'absolute', left: x, top: y, width: w, height: h, maxWidth: 'none', pointerEvents: 'none', ...style }}
    />
  )
}

/* 표지: Problem / Action / Result 한 블록 */
function Par({ title, w, headW, size, color, pre, children }) {
  return (
    <div className="stc__par-item" style={{ height: 261 }}>
      <h3 className="stc__par-h sk__sf" style={{ width: headW }}>{title}</h3>
      <p className="stc__par-b" style={{ width: w, fontSize: size, color, whiteSpace: pre ? 'pre-wrap' : undefined }}>
        <span>{children}</span>
      </p>
    </div>
  )
}

/* 기간 · 툴 · 해시태그 */
function ProjectDetail() {
  const dim = 'rgba(0,0,0,0.8)'
  const tags = [
    { tag: '#따뜻함', left: 0, top: 0, w: 129, bg: '#fff', fg: BLUE },
    { tag: '#깔끔', left: 136, top: 0.74, w: 115, bg: '#fff', fg: BLUE },
    { tag: '#기관', left: 258, top: 0.26, w: 122, bg: RED, fg: '#fff' },
  ]
  return (
    <div style={{ position: 'absolute', left: 1665, top: 22.5, width: 382, display: 'flex', flexDirection: 'column', gap: 15 }}>
      <p className="sk__sf" style={{ margin: 0, fontSize: 24, letterSpacing: -0.096, color: dim, lineHeight: 'normal' }}>
        ( 2024. 11 - 2024. 12 )
      </p>
      <div style={{ position: 'relative', width: 379, height: 62.256 }}>
        <div style={{ position: 'absolute', left: 84.84, top: 14, width: 289.232, height: 5.188, boxSizing: 'border-box', background: '#d9d9d9', border: '0.649px solid #b8b8b9', borderRadius: 3.891 }} />
        <div style={{ position: 'absolute', left: 84.61, top: 13.63, width: 279, height: 6, boxSizing: 'border-box', background: '#007aff', border: '0.649px solid #006be0', borderRadius: 3.891 }} />
        <div style={{ position: 'absolute', left: 354.61, top: 3.63, width: 25.94, height: 25.94 }}>
          <img src={A('6a1c0.svg')} alt="" style={{ position: 'absolute', left: '-20%', top: '-20%', width: '140%', height: '140%', maxWidth: 'none' }} />
        </div>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 62.903, height: 62.256, overflow: 'clip' }}>
          <img src={A('27557.svg')} alt="" style={{ position: 'absolute', left: '25%', right: '25%', top: '12.5%', bottom: '12.5%', width: '50%', height: '75%', maxWidth: 'none' }} />
        </div>
        <p style={{ position: 'absolute', left: 105.61, top: 26.63, margin: 0, fontSize: 23.346, letterSpacing: -0.0934, color: dim, whiteSpace: 'nowrap', lineHeight: 'normal' }}>
          피그마, 개인작업 100%
        </p>
      </div>
      <div style={{ position: 'relative', height: 37 }}>
        {tags.map(({ tag, left, top, w, bg, fg }) => (
          <div
            key={tag}
            className="sk__sf"
            style={{
              position: 'absolute', left, top, width: w, height: 37,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: bg, color: fg, borderRadius: 30,
              fontSize: 23, fontWeight: 300, letterSpacing: -0.092, whiteSpace: 'nowrap',
            }}
          >
            {tag}
          </div>
        ))}
      </div>
    </div>
  )
}

/* 서체 견본 (SF Pro Light / Medium / SemiBold) */
function Fonts() {
  const rows = [
    { name: 'Light', weight: 300 },
    { name: 'Medium', weight: 500 },
    { name: 'SemiBold', weight: 600 },
  ]
  const rowH = 63.895 * 1.2
  return (
    <>
      {rows.map(({ name, weight }, i) => {
        const y = 600.5 + i * rowH
        const common = { weight, color: RED, lh: 1.2 }
        return (
          <div key={name}>
            <T {...common} x={40} y={y + 19.68} size={17.512} ls={-0.07}>SF pro</T>
            <T {...common} x={40} y={y + 35.98} size={17.512} ls={-0.07}>{name}</T>
            <T {...common} x={40 + 115.24} y={y} size={63.895} ls={-0.2556}>Aa</T>
            <T {...common} x={40 + 205.18} y={y} size={63.895} ls={-0.2556}>123</T>
          </div>
        )
      })}
    </>
  )
}

/* 컬러 칩 */
function Colors() {
  return (
    <div style={{ position: 'absolute', left: 191, top: 864.5, width: 313.215, height: 264.007 }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: 313.215, height: 132.004, boxSizing: 'border-box', background: BLUE, border: '1px solid #000' }} />
      <T x={7.03} y={5.88} size={18.746} weight={300} ls={-0.075} color="#fff" lh="1.2">#B4C5CC</T>
      <div style={{ position: 'absolute', left: 0, top: 132, width: 313.215, height: 132.004, background: RED }} />
      <T x={14.03} y={142.68} size={18.746} weight={300} ls={-0.075} color="#fff" lh="1.2">#DA291C</T>
    </div>
  )
}

export default function SaveTheChildrenDetail({ onBack }) {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="sk__page">

      {/* ── Nav ── */}
      <nav className="sk__nav">
        <button className="sk__back" onClick={onBack}>← Back</button>
        <span className="sk__nav-logo">Kim Dain</span>
        <span />
      </nav>

      <div className="sk__slides">

        {/* ① 표지·설명 — 세이브더칠드런 표지,설명 (1326:31411) */}
        <Slide label="세이브 더 칠드런 표지" bg="#f0f0f0">
          <Pic src="cover-mob.webp" x={976} y={529} w={219.33} h={720} />
          <Pic src="cover-mac.webp" x={1179} y={83} w={903.33} h={1166} />

          <div className="stc__par" style={{ left: 71, top: 52, width: 683 }}>
            <Par title="Problem" w={668.697} headW={219.227} size={20} color="#000">
              <b>배너 부분의 문구가 단조로워</b> 기관 고유의 감성적인 분위기가 와닿지 않았습니다. 또한 후원 참여를 유도하는 메시지와 전문적인 인상을 주기 위한 <b>비주얼 요소들이 부족</b>하다고 느껴졌습니다.
            </Par>
            <Par title="Action" w={683} headW={199} size={18} color="#2c2f26">
              <b>신뢰감과 따뜻함을</b> 동시에 주기 위해 베이비블루 컬러(#B4C5CC)를 메인 컬러, 로고 컬러를 서브 컬러로 선정하였습니다. <b>아이들과 기관의 생생한 모습을 담은 이미지</b>를 적극적으로 배치하고, 후원을 독려하는 메시지를 더해 전문적이면서도 감성적인 느낌을 주고자 했습니다.
            </Par>
            <Par title="Result" w={683} headW={199} size={18} color="#000" pre>
              아이들의 순수한 모습과 신뢰감을 주는 기관의 이미지가 조화롭게 어우러져, 후원자들에게 따뜻한 <b>진정성</b>을 효과적으로 전달할 수 있게 되었습니다. 그리고 <b>정돈된 타이포그래피와 베이비블루 톤앤매너</b>를 통해 한눈에 메시지가 읽히는 디자인을 완성했습니다.
            </Par>
          </div>

          <div style={{ position: 'absolute', left: 71, top: 869, width: 549.918, display: 'flex', flexDirection: 'column', gap: 49.721 }}>
            <div style={{ position: 'relative', height: 75 }}>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 0, margin: 0, fontSize: 23.866, letterSpacing: -0.0955, color: 'rgba(0,0,0,0.8)', lineHeight: 1.2, whiteSpace: 'nowrap' }}>main page pc &amp; mobile</p>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 36.79, margin: 0, fontSize: 31.822, fontWeight: 700, letterSpacing: -0.1273, color: '#000', lineHeight: 1.2, whiteSpace: 'nowrap' }}>세이브 더 칠드런</p>
            </div>
            <p className="sk__sf" style={{ margin: 0, fontSize: 119.331, fontWeight: 500, color: '#000', lineHeight: '97.454px', whiteSpace: 'nowrap' }}>
              Web<br />Re-Design
            </p>
          </div>
        </Slide>

        {/* ② 메인 — 메인 1~3(1326:25830 / 26208 / 26556)을 한 슬라이드로 합침.
              프레임 안에서 PC·모바일 페이지가 함께 세로 스크롤되고,
              design point 말풍선도 페이지와 함께 움직인다. */}
        <Slide label="세이브 더 칠드런 메인" bg={BLUE} width={MAIN_W} height={MAIN_H}>
          <ScrollLayer width={MAIN_W} height={MAIN_SCROLL_H} hintClass="stc__hint">
            <Pic src="pc-page.webp" x={569.37} y={98.24} w={947.326} h={3619.079} />
            <Pic src="mobile-page.webp" x={1577.79} y={240.5} w={218.806} h={3718.492} />

            <T x={40} y={37.01} mid size={23.924} ls={-0.0957} color="rgba(0,0,0,0.8)">main page pc &amp; mobile</T>
            <T x={40} y={78.39} mid size={31.898} weight={700} ls={-0.1276} color="#000">세이브 더 칠드런</T>
            <ProjectDetail />
            <Fonts />
            <Colors />

            {/* design point — 페이지 내용 좌표에 고정돼 스크롤과 함께 이동 */}
            <DesignComment
              left={35} top={2104.6} size={19.913} ls={-0.0797}
              textLeft={86.16} textTop={119.69} textW={492.858} textH={190.174}
              lines={['메인 컬러 #B4C5CC 와 아이들 이미지를', '적극적으로 활용하여 감성적이고', '차분한 이미지를 표현하였습니다.']}
            />
            <DesignComment
              left={35} top={2974.2} size={18} ls={-0.072}
              textLeft={86} textTop={123} textW={374} textH={190}
              lines={['로고 컬러 #D93827 를 서브 컬러로 선정하여 주요 정보를 전달합니다.']}
            />
          </ScrollLayer>
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
