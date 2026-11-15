import { useEffect, useRef } from 'react'
import TopButton from '../components/TopButton'
import { Slide, ScrollLayer } from './slideKit'
import './DoodreamDetail.css'

/* ──────────────────────────────────────────────────────────────
   두드림 상세 — Figma "ppt 포트폴리오" 슬라이드 5장
     ① 표지 Code & Development   (1370:7174)
     ② 맡은 역할 · 와이어프레임    (1368:3965)
     ③ 코드 구현 페이지 — 메인(1369:6124) · 장바구니(1369:5686) · 구매 상세(1369:5931)를
        한 슬라이드로 합침. 로고·제목은 가만히 있고, 스크롤하면 브라우저 목업만 위로 올라가며 바뀐다.
   각 슬라이드는 Figma 프레임(2082×1249) 좌표를 그대로 쓰고,
   <Slide>가 화면 너비에 맞춰 통째로 축소/확대한다.
   에셋: /public/images/doodream/figma/  (일러스트·목업은 글자를 뺀 이미지, 글자는 HTML)
────────────────────────────────────────────────────────────── */

const BASE = '/images/doodream/figma'
const BG = '#cbd0d4'
const W = 2082
const H = 1249
const GRAY = '#474747'
const DIM = 'rgba(0,0,0,0.8)'

/* 슬라이드 전체 일러스트 */
function Art({ src }) {
  return (
    <img
      src={`${BASE}/${src}`} alt=""
      style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, maxWidth: 'none', pointerEvents: 'none' }}
    />
  )
}

/* 한 줄 텍스트 — Figma 텍스트 박스의 위치·높이를 그대로 사용 */
function Tx({ x, y, h, size, color = '#000', weight, ls, font = 'sf', children }) {
  const cls = font === 'sf' ? 'sk__sf' : font === 'inter' ? 'dd__inter' : ''
  return (
    <p
      className={`dd__tx ${cls}`}
      style={{
        left: x, top: y, fontSize: size, color, fontWeight: weight,
        letterSpacing: ls ?? size * -0.004, lineHeight: `${h}px`,
      }}
    >
      {children}
    </p>
  )
}

/* 여러 줄 본문 (줄 높이 28px) */
function Body({ x, y, w, children }) {
  return (
    <div className="dd__body" style={{ left: x, top: y, width: w }}>
      {children}
    </div>
  )
}

/* 슬라이드 위쪽 공통 문구 */
function Header() {
  return <Tx x={72} y={71} h={29} size={24} color={GRAY}>main, products, product detail, cart, check out, my page, dashboard</Tx>
}

/* 일러스트 이미지의 일부 영역만 잘라서 보여준다 (좌표는 슬라이드 기준) */
function Crop({ src, x, y, w, h, dy = 0 }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y - dy, width: w, height: h, overflow: 'hidden', pointerEvents: 'none' }}>
      <img src={`${BASE}/${src}`} alt="" style={{ position: 'absolute', left: -x, top: -y, width: W, height: H, maxWidth: 'none' }} />
    </div>
  )
}

/* 같은 슬라이드의 스크롤 양만큼 안쪽 내용을 위로 올린다 */
function ScrollTranslate({ children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const sc = el.closest('.sk__canvas')?.querySelector('.sk__scroll')
    if (!sc) return
    const on = () => { el.style.transform = `translateY(${-sc.scrollTop}px)` }
    on()
    sc.addEventListener('scroll', on, { passive: true })
    return () => sc.removeEventListener('scroll', on)
  }, [])
  return <div ref={ref} style={{ position: 'absolute', inset: 0, willChange: 'transform' }}>{children}</div>
}

/* 코드 구현 페이지: 한 장씩 올라오는 영역 (슬라이드 y=215 ~ 1120) */
const CODE_TOP = 215
const CODE_H = 905
const CODE_PAGES = [
  { src: 'main.webp', caption: '두드림 pc web [메인 페이지]' },
  { src: 'cart.webp', caption: '두드림 pc web [장바구니 페이지]' },
  { src: 'detail.webp', caption: '두드림 pc web [구매 상세 페이지]' },
]

export default function DoodreamDetail({ onBack }) {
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

        {/* ① 표지 — 두드림 표지 (1370:7174) */}
        <Slide label="두드림 표지" bg={BG}>
          <Art src="cover.webp" />
          <Header />
          <Tx x={72} y={123} h={38} size={32} weight={700}>두드림</Tx>
          <Tx x={72} y={211} h={98} size={120} weight={500} ls={0}>Code</Tx>
          <Tx x={72} y={309} h={98} size={120} weight={500} ls={0}>&amp; Development</Tx>
          <Tx x={72} y={493} h={50.6} size={34.733} font="inter">두드림 (Doo-Dream)  브랜드 런칭</Tx>
          <Body x={72} y={583.6} w={900}>
            <p>두드림은 <b>기계·부품 제조 분야의 기술력을 바탕으로 미래를 지향하는 브랜드</b>입니다.</p>
            <p>로고는 <b>‘단단하게 두드린 금속’과 ‘미래를 두드림’</b>의 의미를 담아 견고함과 발전적인 이미지를 표현하였습니다.</p>
            <p>컬러는 산업적 특성을 반영해 딥 블루 그레이(#2C3E50)와 라이트 실버 그레이(#C0C5CB) 컬러를 사용하여</p>
            <p>신뢰감 있는 기술력과 금속 전문 브랜드의 이미지를 강조하였습니다.</p>
            <p>정보가 자연스럽게 읽히도록 화면 구성을 정리하여 사용성과 개발 효율을 함께 고려해 설계하였습니다.</p>
          </Body>

          <Tx x={96} y={1159} h={28} size={23.345} color={GRAY} font="pretendard">팀 작업, 전체 기여도 40%</Tx>
          <Tx x={1574} y={1028} h={29} size={24} color={DIM}>( 2025. 09 - 2025. 10 )</Tx>
          <Tx x={1726} y={1100} h={28} size={23.245} color={DIM} font="pretendard">피그마/리액트, 팀 작업</Tx>
          <Tx x={1601} y={1155} h={27} size={23} weight={300} color="#fff">#기계</Tx>
          <Tx x={1730} y={1154.3} h={27} size={23} weight={300} color="#fff">#부품</Tx>
          <Tx x={1858} y={1155} h={27} size={23} weight={300} color="#fff">#제조</Tx>
        </Slide>

        {/* ② 맡은 역할 · 와이어프레임 (1368:3965) */}
        <Slide label="두드림 맡은 역할 · 와이어프레임" bg={BG}>
          <Art src="role.webp" />
          <Header />
          <Tx x={72} y={400} h={50.6} size={34.733} font="inter">맡은 역할</Tx>
          <Body x={72} y={490.6} w={640}>
            <p>프로젝트의 <b>프론트엔드 및 디자인 전반</b>을 맡아 진행했습니다.</p>
            <p>CSS를 활용해 전체적인 스타일링과 레이아웃을 체계적으로 정리했으며,</p>
            <p>여러 디바이스 환경을 고려하여 사용자에게 최적화된 반응형 UI를 구현했습니다.</p>
          </Body>
          <Tx x={72} y={694.6} h={50.6} size={34.733} font="inter">와이어프레임</Tx>
          <Body x={72} y={785.2} w={900}>
            <p>와이어프레임은 흐름을 쉽게 이해할 수 있도록 최대한 단순하게 구성하였습니다.</p>
            <p>정보는 한눈에 들어오도록 정리하고 개발 환경에서도 컴포넌트 단위로 분리하기 쉬운 구조를</p>
            <p>고려하여 설계하였습니다.</p>
            <p>각 페이지는 작업 효율과 데이터 가독성을 우선으로 구성하였으며 브랜드가 지향하는</p>
            <p>‘미래를 두드리는 기술’의 이미지를 부담 없이 전달되도록 표현하였습니다.</p>
          </Body>
          <Tx x={177.6} y={1159.6} h={28} size={23.345} color={GRAY} font="pretendard">피그마, 개인작업 100%</Tx>
        </Slide>

        {/* ③ 코드 구현 페이지 — 메인 / 장바구니 / 구매 상세를 한 슬라이드로 합침 */}
        <Slide label="두드림 코드 구현 페이지" bg={BG}>
          {/* 고정: 위쪽 문구 · 로고 · 아래쪽 제목 */}
          <Crop src="main.webp" x={60} y={105} w={190} h={90} />
          <Header />
          <Tx x={72} y={1136} h={51} size={42.915} font="pretendard" ls={-0.172}>코드 구현 페이지</Tx>

          {/* 바뀌는 부분: 캡션 + 브라우저 목업이 한 장씩 올라온다 */}
          <div style={{ position: 'absolute', left: 0, top: CODE_TOP, width: W, height: CODE_H, overflow: 'hidden' }}>
            <ScrollTranslate>
              {CODE_PAGES.map((p, i) => (
                <div key={p.src} style={{ position: 'absolute', left: 0, top: i * CODE_H, width: W, height: CODE_H }}>
                  <Crop src={p.src} x={430} y={255} w={1360} h={790} dy={CODE_TOP} />
                  <Tx x={480} y={233 - CODE_TOP} h={24} size={20} font="pretendard" ls={-0.08}>{p.caption}</Tx>
                </div>
              ))}
            </ScrollTranslate>
          </div>

          <ScrollLayer height={H + (CODE_PAGES.length - 1) * CODE_H} hintClass="dd__hint" />
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
