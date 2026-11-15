import { useEffect, useRef } from 'react'
import TopButton from '../components/TopButton'
import { Slide, ScrollLayer, DesignComment as KitDesignComment } from './slideKit'
import './InobelDetail.css'

/* ──────────────────────────────────────────────────────────────
   이노벨 상세 — Figma "ppt 포트폴리오" 슬라이드 14장 → 6장
     ① 표지            (1326:20609)
     ② 웹 메인          웹 설명(1326:21649) + 웹 메인 2~4(1326:22516 / 24726 / 25141) → 한 슬라이드, 안에서 세로 스크롤
     ③ 상세페이지 1~6   (1326:22943 … 24533)        → 한 슬라이드, 안에서 세로 스크롤
     ④ 프로덕트         (1326:23203)
     ⑤ 부스 디자인      (1326:23451)
     ⑥ 실제 부스        (1326:23538)
   슬라이드 크기는 Figma 프레임(2087×1252) 그대로, <Slide>가 화면 너비에 맞춰 축소/확대한다.
   에셋: /public/images/innovelle/figma/  (일러스트·목업·긴 페이지는 이미지, 제목·설명은 HTML)
────────────────────────────────────────────────────────────── */

const SW = 2087
const SH = 1252
const BASE = '/images/innovelle/figma'
const A = (name) => `${BASE}/${name}`
const DesignComment = (props) => <KitDesignComment base={BASE} {...props} />

/* 웹 메인: 웹 설명(맨 위)부터 웹 메인 1~3까지 이어붙인 스크롤 위치.
   PC 화면은 웹 설명에서 y=196에 놓여 있고, 웹 메인 1~3에서는 y=-1203 / -2519 / -3757 에 있다. */
const WEB_S = [1399, 2715, 3953]
const WEB_SCROLL_H = WEB_S[2] + SH
/* 상세페이지: 슬라이드 1~6 (1445, 2829, 4077, 5329, 6594) */
const DETAIL_SCROLL_H = 6594 + SH
/* 모바일 화면: [스크롤 위치, 그 위치에서 모바일 화면 맨 위가 올라간 거리] (Figma: 0 / -1240 / -2637 / -3959) */
const MOBILE_POINTS = [[0, 0], [WEB_S[0], 1240], [WEB_S[1], 2637], [WEB_S[2], 3959]]

/* 절대 위치 이미지 */
function Pic({ src, x, y, w, h, style }) {
  return (
    <img
      src={A(src)} alt=""
      style={{ position: 'absolute', left: x, top: y, width: w, height: h, maxWidth: 'none', pointerEvents: 'none', ...style }}
    />
  )
}

/* 한 줄 텍스트 — Figma 텍스트 박스의 위치·높이를 그대로 사용 */
function Tx({ x, y, h, size, color = '#000', weight, ls, font = 'sf', children }) {
  const cls = font === 'sf' ? 'sk__sf' : font === 'noto' ? 'sk__noto-kr' : ''
  return (
    <p
      className={`ib__tx ${cls}`}
      style={{
        left: x, top: y, fontSize: size, color, fontWeight: weight,
        letterSpacing: ls ?? size * -0.004, lineHeight: `${h}px`,
      }}
    >
      {children}
    </p>
  )
}

/* 마지막 슬라이드의 큰 글씨 (Abril Fatface 350px) */
function BigTitle({ x, y, w, color, lines }) {
  return (
    <div className="ib__big" style={{ left: x, top: y, width: w, height: 440, color }}>
      {lines.map((l) => <div key={l}>{l}</div>)}
    </div>
  )
}

/* 스크롤 영역과 같이 움직이되, 구간별로 속도를 달리해 Figma 슬라이드의 위치에 맞춘다.
   points: [스크롤 위치, 요소 맨 위가 올라간 거리] — 사이 값은 선형 보간 */
function Parallax({ points, style, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const sc = el.closest('.sk__scroll')
    if (!sc) return
    const on = () => {
      const s = sc.scrollTop
      let m = points[points.length - 1][1] + (s - points[points.length - 1][0])
      for (let i = 1; i < points.length; i++) {
        if (s <= points[i][0]) {
          const [s0, m0] = points[i - 1]
          const [s1, m1] = points[i]
          m = m0 + ((m1 - m0) * (s - s0)) / (s1 - s0)
          break
        }
      }
      el.style.transform = `translateY(${s - m}px)`
    }
    on()
    sc.addEventListener('scroll', on, { passive: true })
    return () => sc.removeEventListener('scroll', on)
  }, [points])
  return <div ref={ref} style={{ position: 'absolute', willChange: 'transform', ...style }}>{children}</div>
}

/* 일러스트 이미지의 일부 영역만 잘라서 보여준다 */
function Crop({ src, x, y, w, h }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', pointerEvents: 'none' }}>
      <img src={A(src)} alt="" style={{ position: 'absolute', left: -x, top: -y, width: SW, height: SH, maxWidth: 'none' }} />
    </div>
  )
}

/* 스크롤 위치에 따라 서서히 사라지는 고정 오버레이 (마지막 슬라이드에서는 상품 패널이 없다) */
function ScrollFade({ from, to, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const sc = el.parentElement.querySelector('.sk__scroll')
    if (!sc) return
    const on = () => {
      const s = sc.scrollTop
      el.style.opacity = s <= from ? 1 : s >= to ? 0 : 1 - (s - from) / (to - from)
    }
    on()
    sc.addEventListener('scroll', on, { passive: true })
    return () => sc.removeEventListener('scroll', on)
  }, [from, to])
  return <div ref={ref} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>{children}</div>
}

/* 슬라이드 왼쪽 위 프로젝트 라벨 + 로고 */
function ProjectLabel({ label, labelX = 37, labelY, logoX = 8, logoTop, white, labelColor }) {
  return (
    <>
      <Tx x={labelX} y={labelY} h={29} size={24.053} color={labelColor}>{label}</Tx>
      <Pic src={white ? 'logo-white.png' : 'logo-orange.png'} x={logoX} y={logoTop} w={209.991} h={82.813} />
    </>
  )
}

/* 오른쪽 화살표 아이콘 (Figma에서 세로 반전돼 있음) */
function Arrow({ x, y }) {
  return <Pic src="3cb35.png" x={x} y={y} w={21} h={21} style={{ transform: 'scaleY(-1)' }} />
}

/* 상세페이지 슬라이드 오른쪽 상품 정보 패널 — 스크롤해도 제자리에 고정 */
function ProductPanel() {
  const dim = 'rgba(0,0,0,0.8)'
  const t18 = (x, y, h, children, extra = {}) => (
    <Tx x={x} y={y} h={h} size={18} color={dim} {...extra}>{children}</Tx>
  )
  return (
    <ScrollFade from={5500} to={6000}>
      {/* 브랜드 · 제목 · 가격 */}
      <Tx x={1208} y={87} h={24} size={20} color={dim}>이노벨</Tx>
      <Arrow x={1310} y={87} />
      <div className="sk__sf" style={{ position: 'absolute', left: 1208, top: 171, fontSize: 24, fontWeight: 500, letterSpacing: -0.096, color: '#000', lineHeight: '40px', whiteSpace: 'nowrap' }}>
        <p style={{ margin: 0 }}>이노벨 프리미엄 세럼</p>
        <p style={{ margin: 0 }}>앰플 &amp; 미스트 세트</p>
      </div>
      <Tx x={1208} y={311} h={40} size={28} weight={700} ls={-0.112}>45,000원</Tx>

      {/* 리뷰 */}
      <Pic src="6f0ed.png" x={1208} y={409} w={23} h={23} />
      <Tx x={1240} y={408} h={24} size={20} color={dim}>5.0</Tx>
      <Tx x={1280} y={408} h={24} size={20} color={dim}>리뷰 2,537건</Tx>

      {/* 수량 · 금액 */}
      <div
        style={{
          position: 'absolute', left: 1208, top: 507, width: 364, height: 127, boxSizing: 'border-box',
          padding: '43px 19px 44px', background: '#e2e2e2',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        <div style={{ position: 'relative', width: 96, height: 32 }}>
          {['-', '1', '+'].map((c, i) => (
            <div
              key={c} className="sk__sf"
              style={{
                position: 'absolute', left: i * 32, top: 0, width: 32, height: 32, boxSizing: 'border-box',
                background: '#fff', border: '0.5px solid #000',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 20, fontWeight: 200, color: '#000',
              }}
            >
              {c}
            </div>
          ))}
        </div>
        <p className="sk__sf" style={{ margin: 0, fontSize: 28, fontWeight: 700, letterSpacing: -0.112, color: '#000', lineHeight: '40px', whiteSpace: 'nowrap' }}>45,000원</p>
      </div>
      <Tx x={1208} y={670} h={24} size={20} color={dim}>구매수량 1개</Tx>
      <Tx x={1418} y={659} h={40} size={28} weight={700} ls={-0.112}>총 45,000원</Tx>

      {/* 장바구니 · 구매하기 */}
      <div className="sk__sf" style={{ position: 'absolute', left: 1208, top: 773, width: 175.763, height: 60.1, boxSizing: 'border-box', background: '#fff', border: '0.567px solid #000', borderRadius: 11.34, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, letterSpacing: -0.08, color: '#000' }}>장바구니</div>
      <div className="sk__sf" style={{ position: 'absolute', left: 1396, top: 773, width: 175.763, height: 60.1, boxSizing: 'border-box', background: '#000', border: '0.567px solid #fff', borderRadius: 11.34, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, letterSpacing: -0.08, color: '#fff' }}>구매하기</div>

      {/* 혜택 */}
      {t18(1208, 913, 21, '결제혜택')}
      {t18(1291, 913, 21, '블랙프라이데이 1만원 캐시백')}
      {t18(1291, 941, 21, '카카오페이 30% 즉시 할인')}
      <Arrow x={1551} y={920} />

      {t18(1208, 1010, 21, '적립')}
      {t18(1291, 1010, 21, '최대 포인트 1% 적립 예상')}
      <Arrow x={1551} y={1007} />

      {t18(1208, 1079, 21, '일반배송')}
      <div className="sk__sf" style={{ position: 'absolute', left: 1291, top: 1079, width: 199, display: 'flex', flexDirection: 'column', gap: 13, fontSize: 18, letterSpacing: -0.072, lineHeight: '21px' }}>
        <div style={{ color: dim }}>
          <p style={{ margin: 0 }}>2,500원</p>
          <p style={{ margin: 0 }}>(20,000원 이상 무료배송)</p>
        </div>
        <div style={{ color: dim }}>평균 3일 이내 도착</div>
        <div style={{ color: '#000', fontWeight: 500, whiteSpace: 'nowrap' }}>
          <p style={{ margin: 0 }}>지금 주문하면 오늘</p>
          <p style={{ margin: 0 }}>또는 매장 픽업 가능!</p>
        </div>
      </div>
      <Arrow x={1551} y={1104} />
      <Arrow x={1551} y={1175} />
    </ScrollFade>
  )
}

export default function InobelDetail({ onBack }) {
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

        {/* ① 표지 — Branding (1326:20609) */}
        <Slide label="이노벨 표지" bg="#f0f0f0" width={SW} height={SH}>
          <Pic src="cover.webp" x={0} y={0} w={SW} h={SH} />

          <Tx x={39} y={22.5} h={29} size={24} color="#474747">main page pc &amp; mobile, product, booth design</Tx>
          <Tx x={39} y={74.5} h={38} size={32} weight={700}>이노벨</Tx>
          <Tx x={39} y={162.5} h={98} size={120} weight={500} ls={0}>Branding</Tx>
          <Tx x={39} y={347.5} h={50.6} size={34.733} font="inter">이노벨 (Innovelle) 브랜드 런칭</Tx>
          <div style={{ position: 'absolute', left: 39, top: 438.1, width: 720, fontSize: 19.848, letterSpacing: -0.0794, lineHeight: '28px', color: '#000', whiteSpace: 'nowrap' }}>
            <p style={{ margin: 0 }}>이노벨(InnoVelle)은 <b>클린 뷰티와 퓨어 뷰티</b>의 가치를 지키며</p>
            <p style={{ margin: 0 }}>피부와 지구를 위한 건강한 뷰티 솔루션을 제공합니다.</p>
            <p style={{ margin: 0 }}>깨끗한 성분과 투명한 제조 과정을 통해 인체에 유해한 성분을 배제하고,</p>
            <p style={{ margin: 0 }}><b>친환경 패키지와 윤리적 원료 사용</b>으로 환경을 고려한 제품을 선보입니다.</p>
            <p style={{ margin: 0 }}>브랜드는 고객에게 진정성 있는 뷰티 경험을 제공하며 <b>지속 가능한 라이프스타일</b>을 추구합니다.</p>
            <p style={{ margin: 0 }}>다양한 제품 라인과 맞춤형 경험을 통해 피부에 최적화된 솔루션을 제공하여</p>
            <p style={{ margin: 0 }}><b>아름다움과 환경을 동시에 생각하는</b> 브랜드를 만들고자 합니다.</p>
          </div>

          <Tx x={878.1} y={219.5} h={36} size={30.072} weight={700} color="#fff" font="noto" ls={0}>클린뷰티, 퓨어뷰티</Tx>
          <Tx x={878.1} y={387.8} h={24} size={20.048} weight={500} color="#fff" font="noto" ls={0}>보다 많은 이들이 더 건강하고 아름다워질 수 있도록</Tx>

          <Tx x={1641} y={1021.5} h={29} size={24} color={'rgba(0,0,0,0.8)'}>( 2024. 08 - 2024. 11 )</Tx>
          <Tx x={1745.6} y={1092.5} h={28} size={23.245} color={'rgba(0,0,0,0.8)'} font="pretendard">피그마, 팀 작업</Tx>
          <Tx x={1655.5} y={1147.5} h={27} size={23} weight={300} color="#fff">#에너제틱</Tx>
          <Tx x={1800.5} y={1147.5} h={27} size={23} weight={300} color="#fff">#비비드</Tx>
          <Tx x={1936.5} y={1147.5} h={27} size={23} weight={300} color="#fff">#뷰티</Tx>
        </Slide>

        {/* ② 웹 메인 — 웹 설명(1326:21649)과 웹 메인 2~4(1326:22516 / 24726 / 25141)를 한 슬라이드로 합침.
              맨 위(웹 설명)부터 PC·모바일 화면이 끊김 없이 이어서 스크롤되고,
              design point 말풍선도 페이지와 같이 움직인다. */}
        <Slide label="이노벨 웹 메인" bg="#f68827" width={SW} height={SH}>
          <ScrollLayer height={WEB_SCROLL_H} width={SW} light hintClass="ib__hint--white">
            <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
              {/* 웹 설명 슬라이드의 왼쪽(폰 목업 · 로고)과 오른쪽 위(툴 · 기여도) 일러스트 */}
              <Crop src="overview.webp" x={0} y={0} w={768} h={SH} />
              <Crop src="overview.webp" x={1500} y={0} w={SW - 1500} h={190} />

              {/* PC 화면 — 웹 설명 슬라이드 기준 y=196에서 시작 */}
              <Pic src="pc-page.webp" x={1043} y={196} w={756.162} h={4163.023} />
              {/* 모바일 화면 — 구간마다 PC와 다른 속도로 이어 붙임 */}
              <Parallax points={MOBILE_POINTS} style={{ left: 767, top: 0, width: 203, height: 5211 }}>
                <Pic src="mobile-page.webp" x={0} y={0} w={203} h={5211} />
              </Parallax>

              <Tx x={37} y={20} h={29} size={24.053} color="rgba(255,255,255,0.8)">main page pc &amp; mobile</Tx>
              <Tx x={1798} y={49} h={28} size={23.346} color="#fff" font="pretendard">피그마, 기여도 40%</Tx>
              <Tx x={37} y={845} h={48} size={40} weight={500} color="#fff" font="pretendard">이노벨 pc/mobile web</Tx>
              <div style={{ position: 'absolute', left: 37, top: 951.9, width: 660, fontSize: 20, letterSpacing: -0.08, lineHeight: '28px', color: '#fff', whiteSpace: 'nowrap' }}>
                <p style={{ margin: 0 }}>메인 컬러인 오렌지 컬러 (#F97C1D)를 적극 활용해 이노벨 브랜드에 걸맞는</p>
                <p style={{ margin: 0 }}><b>혁신적이고 에너제틱한 이미지</b>를 표현하고자 했습니다. 또한 <b>비비드함</b>을 강조하고,</p>
                <p style={{ margin: 0 }}><b>‘클린 뷰티, 퓨어 뷰티’</b>에 어울리는 분위기에 맞춰 이노벨 패키지 목업 이미지를 함께</p>
                <p style={{ margin: 0 }}>활용해 전체 디자인의 완성도를 높였습니다.</p>
                <p style={{ margin: 0 }}>&nbsp;</p>
                <p style={{ margin: 0 }}>모바일에서는 PC 버전의 구성을 유지하면서 이노벨만의 레이아웃을 살린 UI로</p>
                <p style={{ margin: 0 }}>재구성하였습니다.</p>
              </div>

              {/* design point — 페이지 내용 좌표에 고정돼 스크롤과 함께 이동 */}
              <DesignComment
                left={231} top={WEB_S[0] + 378} size={18} ls={-0.072}
                textLeft={86} textTop={123} textW={374} textH={190}
                lines={['브랜드 슬로건과 감성적인 이미지에', '충분한 여백을 두어 배치하여 이노벨의 ‘클린 & 퓨어', '뷰티’ 가치를 직관적으로 전달하는 레이아웃입니다.']}
              />
              <DesignComment
                left={231} top={WEB_S[0] + 767} size={19.913} ls={-0.0797}
                textLeft={86.16} textTop={119.69} textW={492.858} textH={190.174}
                lines={['포인트를 주는 메인 컬러 #F97C1D 와', '생기 있는 AI 모델 컷, 슬로건을 조합해', '브랜드의 에너제틱한 무드를 직관적으로', '전달하고자 하였습니다.']}
              />
              <DesignComment
                left={263} top={WEB_S[1] + 456} size={18} ls={-0.072}
                textLeft={86} textTop={123} textW={374} textH={190}
                lines={['친환경 웰빙 라인업과 이벤트 혜택을 보여주며', '이노벨이 추구하는 지속 가능한 라이프스타일 경험을 전달합니다.']}
              />

              {/* 마지막 화면의 큰 글씨 */}
              <BigTitle x={1047} y={WEB_S[2] + 603} w={830} color="#fff" lines={['main', 'page']} />
            </div>
          </ScrollLayer>
        </Slide>

        {/* ③ 상세페이지 — 디테일 1~6(1326:22943 / 23557 / 23801 / 24045 / 24289 / 24533)을 한 슬라이드로 합침.
              긴 상세페이지가 안에서 스크롤되고, 오른쪽 상품 패널은 고정(마지막에는 사라짐). */}
        <Slide label="이노벨 상세페이지" bg="#f0f0f0" width={SW} height={SH}>
          <ScrollLayer height={DETAIL_SCROLL_H} width={SW} hintClass="ib__hint--orange">
            <Pic src="detail-page.webp" x={624} y={111} w={450.396} h={7627.874} />

            {/* 상단 탭 */}
            <div className="sk__sf" style={{ position: 'absolute', left: 570, top: 42, width: 525, height: 40, fontSize: 20, letterSpacing: -0.08, lineHeight: '40px', whiteSpace: 'nowrap' }}>
              <div style={{ position: 'absolute', left: 0, top: 0, fontWeight: 700, color: '#000' }}>
                상품설명
                <Pic src="a7054.svg" x={0} y={38} w={72} h={2} />
              </div>
              <div style={{ position: 'absolute', left: 261, top: 0, color: 'rgba(0,0,0,0.8)' }}>리뷰</div>
              <div style={{ position: 'absolute', left: 485, top: 0, color: 'rgba(0,0,0,0.8)' }}>QnA</div>
            </div>

            <ProjectLabel label="detail page" labelY={20} logoTop={28} labelColor="rgba(0,0,0,0.8)" />

            {/* 툴 · 기여도 */}
            <div style={{ position: 'absolute', left: 1750.28, top: 38.35, width: 289.232, height: 5.188, boxSizing: 'border-box', background: '#d9d9d9', border: '0.649px solid #b8b8b9', borderRadius: 3.891 }} />
            <div style={{ position: 'absolute', left: 1750.05, top: 37.97, width: 279, height: 6, boxSizing: 'border-box', background: '#007aff', border: '0.649px solid #006be0', borderRadius: 3.891 }} />
            <div style={{ position: 'absolute', left: 2020.05, top: 27.97, width: 25.94, height: 25.94 }}>
              <img src={A('6a1c0.svg')} alt="" style={{ position: 'absolute', left: '-20%', top: '-20%', width: '140%', height: '140%', maxWidth: 'none' }} />
            </div>
            <div style={{ position: 'absolute', left: 1669, top: 24, width: 62.903, height: 62.256, overflow: 'clip' }}>
              <img src={A('27557.svg')} alt="" style={{ position: 'absolute', left: '25%', right: '25%', top: '12.5%', bottom: '12.5%', width: '50%', height: '75%', maxWidth: 'none' }} />
            </div>
            <Tx x={1771.05} y={50.97} h={28} size={23.346} color="#474747" font="pretendard">피그마, 개인작업 100%</Tx>

            {/* 마지막 슬라이드의 큰 글씨 */}
            <BigTitle x={1122} y={6594 + 685} w={938} color="#f68827" lines={["detail", "page"]} />
          </ScrollLayer>
          <ProductPanel />
        </Slide>

        {/* ④ 프로덕트 (1326:23203) */}
        <Slide label="이노벨 프로덕트" bg="#f0f0f0" width={SW} height={SH}>
          <Pic src="product.webp" x={0} y={0} w={SW} h={SH} />
          <ProjectLabel label="Product" labelY={20} logoTop={21} labelColor="rgba(0,0,0,0.8)" />
          <Tx x={1759} y={57} h={28} size={23.346} font="pretendard">굿노트/피그마, 기여도 100%</Tx>
          <Tx x={37} y={1162} h={42} size={34.733} font="inter">이노벨 프로덕트 디자인</Tx>

          <Tx x={775} y={398} h={24} size={20} weight={500} font="pretendard">BUSINESS CARD</Tx>
          <Tx x={1631} y={882} h={24} size={20} weight={500} font="pretendard">STICKER</Tx>
          <Tx x={423} y={957} h={24} size={20} weight={500} font="pretendard">POST CARD</Tx>
          <Tx x={1011} y={1120} h={24} size={20} weight={500} font="pretendard">DIARY</Tx>
          <Tx x={118} y={527} h={24} size={20} weight={500} font="pretendard">X BANNER</Tx>
        </Slide>

        {/* ⑤ 부스 디자인 (1326:23451) */}
        <Slide label="이노벨 부스 디자인" bg="#f0f0f0" width={SW} height={SH}>
          <Pic src="booth1.webp" x={0} y={0} w={SW} h={SH} />
          <ProjectLabel label="Booth Design" labelX={29} labelY={20} logoX={0} logoTop={35} labelColor="rgba(0,0,0,0.8)" />
          <Tx x={1764} y={57} h={28} size={23.346} font="pretendard">포토샵/피그마, 기여도 30%</Tx>
          <Tx x={29} y={1162} h={42} size={34.733} font="inter">이노벨 부스 디자인</Tx>
        </Slide>

        {/* ⑥ 실제 부스 (1326:23538) */}
        <Slide label="이노벨 실제 부스" bg="#f0f0f0" width={SW} height={SH}>
          <Pic src="booth2.webp" x={0} y={0} w={SW} h={SH} />
          <ProjectLabel label="Booth Design" labelX={29} labelY={20} logoX={0} logoTop={35} labelColor="rgba(0,0,0,0.8)" />
          <Tx x={29} y={1162} h={42} size={34.733} font="inter">이노벨 실제 부스 모습</Tx>
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
