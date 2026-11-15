import { useEffect } from 'react'
import TopButton from '../components/TopButton'
import { Slide, ScrollLayer } from './slideKit'
import './VintageHouseDetail.css'

/* ──────────────────────────────────────────────────────────────
   빈티지하우스 상세 — Figma "ppt 포트폴리오" 슬라이드 7장 → 4장
     ① 표지 Code & Development        (1369:6309)
     ② 맡은 역할 · 와이어프레임         (1369:6503)
     ③ 코드 구현 — 메인 페이지 1~3      (1370:7654 / 1371:8050 / 1371:8074) → 한 슬라이드, 안에서 세로 스크롤
     ④ 코드 구현 — 서브(이벤트) 페이지 1~2 (1371:8157 / 1372:8299)           → 한 슬라이드, 안에서 세로 스크롤
   각 슬라이드는 Figma 프레임(2082×1249) 좌표를 그대로 쓰고,
   <Slide>가 화면 너비에 맞춰 통째로 축소/확대한다.
   에셋: /public/images/vintagehaus/figma/  (일러스트·긴 페이지는 이미지, 글자는 HTML)
────────────────────────────────────────────────────────────── */

const BASE = '/images/vintagehaus/figma'

const W = 2082
const H = 1249
const CREAM = '#f1ede4'
const BROWN = '#584738'
const GRAY = '#474747'
const DIM = 'rgba(0,0,0,0.8)'

/* 스크롤 위치 — 슬라이드 1 기준으로 이어붙인 값 */
const MAIN_S = [0, 1315, 2538]      // 메인 페이지 슬라이드 1~3 (페이지 맨 위가 y=204에 놓인 슬라이드 1 기준)
const SUB_S = [0, 1216]             // 서브 페이지 슬라이드 1~2
/* 메인 페이지: 이미지는 977×3113, 실제 페이지는 위에서 2927px까지 */
const MAIN_PAGE = { x: 976, y: 204, w: 977, h: 2927, imgH: 3113 }
const SUB_PAGE = { x: 974, y: 194, w: 974, h: 1921, imgH: 1921 }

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
  const cls = font === 'sf' ? 'sk__sf' : font === 'inter' ? 'vh__inter' : font === 'zen' ? 'vh__zen' : ''
  return (
    <p
      className={`vh__tx ${cls}`}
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
  return <div className="vh__body" style={{ left: x, top: y, width: w }}>{children}</div>
}

/* 슬라이드 왼쪽 위 공통 문구 + 로고 글자 */
function Header({ color, logoColor }) {
  return (
    <>
      <Tx x={72} y={71} h={29} size={24} color={color}>main, sub(event) page web pc</Tx>
      <Tx x={72} y={105} h={57} size={39.02} font="zen" ls={0} color={logoColor}>vintage haus</Tx>
    </>
  )
}

/* 큰 제목 (Zen Old Mincho 355.9px) */
function BigTitle({ x, y, w, color, lines }) {
  return (
    <div className="vh__big" style={{ left: x, top: y, width: w, height: 440, color }}>
      {lines.map((l) => <div key={l}>{l}</div>)}
    </div>
  )
}

/* 이미지에서 페이지 영역만 잘라 놓는다 (이미지가 더 길면 아래는 잘라낸다) */
function PageShot({ src, x, y, w, h, imgH }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', pointerEvents: 'none' }}>
      <img src={`${BASE}/${src}`} alt="" style={{ position: 'absolute', left: 0, top: 0, width: w, height: imgH ?? h, maxWidth: 'none' }} />
    </div>
  )
}

/* design & code point 말풍선 — 줄 수에 맞춰 풍선 높이를 늘려 위·아래 여백을 일정하게 유지 */
const LH = 24          // 본문 줄 높이
const PAD_TOP = 62     // 풍선 위 ~ 본문 첫 줄
const PAD_BOTTOM = 30  // 본문 마지막 줄 ~ 풍선 아래
function Point({ left, top, lines }) {
  const bubbleH = PAD_TOP - 8.4 + lines.length * LH + PAD_BOTTOM
  return (
    <div style={{ position: 'absolute', left, top, width: 472.726, height: bubbleH + 8.4 + 16, pointerEvents: 'none' }}>
      <div
        style={{
          position: 'absolute', left: 71.27, top: 8.4, width: 388.872, height: bubbleH,
          background: '#fff', borderRadius: 20.963,
          filter: 'drop-shadow(0 4.193px 7.861px rgba(0,0,0,0.15))',
        }}
      />
      <img src={`${BASE}/2a0a1.svg`} alt="" style={{ position: 'absolute', left: 418.22, top: 18.87, width: 31.445, height: 31.445 }} />
      <img src={`${BASE}/4d612.svg`} alt="" style={{ position: 'absolute', left: 7.34, top: 13.63, width: 44.023, height: 41.948 }} />
      <p className="sk__sf vh__tx" style={{ left: 86.16, top: 17, fontSize: 30, fontWeight: 300, letterSpacing: -0.12, color: '#d9d9d9', lineHeight: '36px' }}>design point</p>
      <div style={{ position: 'absolute', left: 86.16, top: PAD_TOP, fontSize: 19.913, letterSpacing: -0.0797, color: '#000', lineHeight: `${LH}px`, whiteSpace: 'nowrap' }}>
        {lines.map((l) => <p key={l} style={{ margin: 0 }}>{l}</p>)}
      </div>
    </div>
  )
}

export default function VintageHouseDetail({ onBack }) {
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

        {/* ① 표지 — 빈티지하우스 표지 (1369:6309) */}
        <Slide label="빈티지하우스 표지" bg={CREAM}>
          <Art src="cover.webp" />
          <Tx x={72} y={71} h={29} size={24} color={GRAY}>main, sub(event) page web pc</Tx>
          <Tx x={72} y={123} h={38} size={32} weight={700}>빈티지하우스</Tx>
          <Tx x={72} y={211} h={98} size={120} weight={500} ls={0}>Code</Tx>
          <Tx x={72} y={309} h={98} size={120} weight={500} ls={0}>&amp; Development</Tx>
          <Tx x={72} y={493} h={51} size={34.73} font="inter">빈티지 하우스 (vintage haus)  브랜드 런칭</Tx>
          <Body x={72} y={583.6} w={900}>
            <p>빈티지 하우스(Vintage Haus)는 시간의 흔적이 담긴 따뜻한 아름다움을 전하는 프리미엄 빈티지 가구 브랜드입니다.</p>
            <p>베이지 컬러(#F1EADA)와 딥 브라운 컬러(#584738)를 중심으로 차분하고 코지한 무드를 전달하고자 하였습니다.</p>
            <p>폰트는 Zen Old Mincho와 Noto Sans를 사용해 고풍스러운 감성을 유지하고, 가독성도 신경썼습니다.</p>
            <p>직관적인 화면 구성과 인터랙션을 적용해 어렵지 않게 접근할 수 있게 하였으며</p>
            <p>감성적인 이미지들로 빈티지 하우스의 브랜드 아이덴티티를 채우고자 하였습니다.</p>
          </Body>
          <Tx x={96} y={1159} h={28} size={23.34} color={GRAY} font="pretendard">팀 작업, 전체 기여도 40%</Tx>
          <Tx x={1576} y={1028} h={29} size={24} color={DIM}>( 2025. 05 - 2025. 06 )</Tx>
          <Tx x={1728} y={1100} h={28} size={23.25} color={DIM} font="pretendard">피그마/리액트, 팀 작업</Tx>
          <Tx x={1597.5} y={1154.5} h={27} size={23} weight={300} color="#fff">#빈티지</Tx>
          <Tx x={1737} y={1154.3} h={27} size={23} weight={300} color="#fff">#코지</Tx>
          <Tx x={1860} y={1155} h={27} size={23} weight={300} color="#fff">#가구</Tx>
        </Slide>

        {/* ② 맡은 역할 · 와이어프레임 (1369:6503) */}
        <Slide label="빈티지하우스 맡은 역할 · 와이어프레임" bg={CREAM}>
          <Art src="role.webp" />
          <Header color={GRAY} logoColor="#5d4d3e" />
          <Tx x={72} y={400} h={51} size={34.73} font="inter">맡은 역할</Tx>
          <Body x={72} y={490.6} w={800}>
            <p>프로젝트의 <b>프론트엔드 및 디자인 전반</b>을 맡아 진행했습니다.</p>
            <p>메인 및 이벤트 페이지의 UI를 설계하고, 사용자 경험을 높이는 다양한 인터랙션 요소를 구현했습니다.</p>
          </Body>
          <Tx x={72} y={694.6} h={51} size={34.73} font="inter">와이어프레임</Tx>
          <Body x={72} y={785.2} w={900}>
            <p>와이어프레임은 사용자 흐름을 중심으로 핵심 콘텐츠가 자연스럽게 이어지도록 설계했습니다.</p>
            <p>UI UX 관점에서 인터랙션과 간결한 화면 구조를 적용해 필요한 정보를 찾기 편하게끔 구성했으며</p>
            <p>개발 측면에서는 기능별로 구조를 나누어 구성해 유지보수와 확장이 용이하도록 고려했습니다.</p>
            <p>카테고리, 이벤트, 쿠폰 등 주요 요소를 명확하게 배치해 정보 접근성을 높이고</p>
            <p>이후 디자인 적용 시 브랜드 무드를 표현할 수 있는 구조로 잡아 보았습니다.</p>
          </Body>
          <Tx x={177.6} y={1159.6} h={28} size={23.34} color={GRAY} font="pretendard">피그마, 개인작업 100%</Tx>
        </Slide>

        {/* ③ 코드 구현 — 메인 페이지 1~3(1370:7654 / 1371:8050 / 1371:8074)을 한 슬라이드로 합침.
              긴 페이지가 오른쪽 브라우저 창 안에서 스크롤되고, design & code point 말풍선은 페이지와 함께 움직인다. */}
        <Slide label="빈티지하우스 코드 구현 · 메인 페이지" bg={BROWN}>
          <ScrollLayer height={H + MAIN_S[2]} width={W} light hintClass="vh__hint--cream">
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
              <PageShot src="main-page.webp" x={MAIN_PAGE.x} y={MAIN_PAGE.y} w={MAIN_PAGE.w} h={MAIN_PAGE.h} imgH={MAIN_PAGE.imgH} />
              {/* 히어로와 본문 사이 이음새를 베이지로 덮는다 (Figma Rectangle 5062) */}
              <div style={{ position: 'absolute', left: MAIN_PAGE.x, top: 742, width: MAIN_PAGE.w, height: 34, background: '#f1eada' }} />

              <Header color="#fff" logoColor="#f1eada" />

              <Point
                left={212} top={268}
                lines={['베이지 #F1EADA 컬러, 브라운 #584738', '컬러와 로고의 빈티지하고 고딕한', 'zen old mincho 폰트로 코지하고 빈티지한', '무드를 연출하였습니다.', '‘신규 회원 가입 혜택 받기’ 배너 클릭 시', '이벤트 페이지로 넘어갑니다.']}
              />
              <Point
                left={224} top={701}
                lines={['‘출석 체크 하러가기’ 버튼을 누르면', '출석체크 모달이 열립니다.', '제품 사진에 마우스 호버 시 상세 이미지로', '전환되며, 제품을 클릭할 경우 해당 제품의', '상세 페이지로 연결되도록 구성했습니다.']}
              />
              <Point
                left={212} top={MAIN_S[1] + 557}
                lines={['창문 너머로 들여다보는 듯한 돔 아치 프레임을', '적용하여 공간마다 배치된 빈티지하우스의', '제품 라인업을 다양하게 경험할 수 있도록', '구성했습니다.']}
              />
              <BigTitle x={72} y={MAIN_S[2] + 441} w={716} color={CREAM} lines={['main', 'page']} />
              <Point
                left={1217} top={MAIN_S[2] + 752}
                lines={['딥 그린 컬러(#4A524B)와 가구 오브제를', '조화롭게 배치해 빈티지한 무드를 극대화', '하였습니다. 로고를 텍스트 마키(Marquee)', '애니메이션을 주어 생동감을 주었습니다.']}
              />
            </div>
          </ScrollLayer>
          <Tx x={72} y={1134} h={51} size={42.92} font="pretendard" color="#fff">코드 구현 페이지</Tx>
        </Slide>

        {/* ④ 코드 구현 — 서브(이벤트) 페이지 1~2(1371:8157 / 1372:8299)를 한 슬라이드로 합침 */}
        <Slide label="빈티지하우스 코드 구현 · 서브 페이지" bg={CREAM}>
          <ScrollLayer height={H + SUB_S[1]} width={W} hintClass="vh__hint--brown">
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
              <PageShot src="sub-page.webp" x={SUB_PAGE.x} y={SUB_PAGE.y} w={SUB_PAGE.w} h={SUB_PAGE.h} imgH={SUB_PAGE.imgH} />

              <Header color={BROWN} logoColor={BROWN} />

              <Point
                left={224} top={387}
                lines={['브랜드의 따뜻한 무드와 어우러지는', '감성적인 이미지를 선별하고, 혜택 정보가', '한눈에 들어오도록 텍스트 배치와 여백 구성에', '세심하게 신경 쓴 이벤트 배너입니다.']}
              />
              <Point
                left={224} top={876}
                lines={['‘쿠폰 한 번에 받기’ 버튼 클릭 시', '발급 완료 안내 알림창(Alert)이 노출됩니다.']}
              />
              <Point
                left={224} top={SUB_S[1] + 173}
                lines={['직관적인 캘린더 UI를 배치하여 사용자가', '오늘 날짜를 손쉽게 확인하고 출석체크를', '통해 추가 쿠폰 혜택을 받을 수 있도록', '설계했습니다.']}
              />
              <BigTitle x={72} y={SUB_S[1] + 496} w={692} color={BROWN} lines={['sub', 'page']} />
            </div>
          </ScrollLayer>
          <Tx x={72} y={1134} h={51} size={42.92} font="pretendard" color="#000">코드 구현 페이지</Tx>
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
