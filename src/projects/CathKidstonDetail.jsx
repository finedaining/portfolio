import { useEffect } from 'react'
import TopButton from '../components/TopButton'
import { Slide, ScrollLayer, T, DesignComment as KitDesignComment } from './slideKit'
import './CathKidstonDetail.css'

/* ──────────────────────────────────────────────────────────────
   캐스키드슨 상세 — Figma "ppt 포트폴리오" 슬라이드 12장
     ① 표지 (1326:26936)
     ② 설명 (1326:27889)
     ③ 메인 1~10 (1326:33657 … 38177) → 한 슬라이드로 합쳐 안에서 세로 스크롤
   각 슬라이드는 Figma 프레임(2082×1249) 좌표를 그대로 쓰고,
   <Slide>가 화면 너비에 맞춰 통째로 축소/확대한다.
   에셋: /public/images/cathkidston/figma/
     - 일러스트·목업·긴 상세페이지는 Figma에서 내보낸 이미지, 글자는 HTML 텍스트
────────────────────────────────────────────────────────────── */

const A = (name) => `/images/cathkidston/figma/${name}`
const DesignComment = (props) => <KitDesignComment base="/images/cathkidston/figma" {...props} />

/* 메인 슬라이드 스크롤 전체 길이 = 상세페이지 이미지 맨 아래(88 + 12887.65) */
const MAIN_SCROLL_H = 12975.65

/* 절대 위치 이미지 */
function Pic({ src, x, y, w, h, style }) {
  return (
    <img
      src={A(src)} alt=""
      style={{ position: 'absolute', left: x, top: y, width: w, height: h, maxWidth: 'none', pointerEvents: 'none', ...style }}
    />
  )
}

/* 오른쪽 화살표 아이콘 (Figma에서 세로 반전돼 있음) */
function Arrow({ x, y }) {
  return <Pic src="3cb35.png" x={x} y={y} w={21} h={21} style={{ transform: 'scaleY(-1)' }} />
}

/* 기간 · 툴 · 해시태그 */
function ProjectDetail() {
  return (
    <div style={{ position: 'absolute', left: 1661, top: 22, width: 382, display: 'flex', flexDirection: 'column', gap: 15 }}>
      <p className="sk__sf" style={{ margin: 0, fontSize: 24, letterSpacing: -0.096, color: '#474747', lineHeight: 'normal' }}>
        ( 2024. 03 - 2024. 04 )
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
        <p style={{ position: 'absolute', left: 105.61, top: 26.63, margin: 0, fontSize: 23.346, letterSpacing: -0.0934, color: '#474747', whiteSpace: 'nowrap', lineHeight: 'normal' }}>
          피그마, 개인작업 100%
        </p>
      </div>
      <div style={{ position: 'relative', height: 37 }}>
        {[
          { tag: '#크리스마스', left: 0, top: 0, w: 159, bg: '#630003' },
          { tag: '#바디케어', left: 166, top: 0.74, w: 140, bg: '#0c2a10' },
        ].map(({ tag, left, top, w, bg }) => (
          <div
            key={tag}
            className="sk__sf"
            style={{
              position: 'absolute', left, top, width: w, height: 37,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: bg, color: '#fff', borderRadius: 30,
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

/* 오른쪽 상품 정보 패널 — 스크롤해도 제자리에 고정 */
function ProductPanel() {
  const dim = 'rgba(0,0,0,0.8)'
  const label = { size: 18, ls: -0.072, color: dim, mid: true }
  return (
    <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {/* 브랜드 · 제목 · 가격 */}
      <div style={{ position: 'absolute', left: 1236, top: 81, width: 275, display: 'flex', flexDirection: 'column', gap: 60 }}>
        <div className="sk__sf" style={{ position: 'relative', height: 24, fontSize: 20, letterSpacing: -0.08, color: dim, lineHeight: 'normal', whiteSpace: 'nowrap' }}>
          캐스키드슨
          <Pic src="3cb35.png" x={102} y={2} w={21} h={21} style={{ transform: 'scaleY(-1)' }} />
        </div>
        <div className="sk__sf" style={{ fontSize: 24, fontWeight: 500, letterSpacing: -0.096, color: '#000', lineHeight: '40px', whiteSpace: 'nowrap' }}>
          <p style={{ margin: 0 }}>캐스키드슨 홀리데이 한정판</p>
          <p style={{ margin: 0 }}>크리스마스 어드벤트 캘린더</p>
          <p style={{ margin: 0 }}>(24종) + 쇼핑백증정</p>
        </div>
        <p className="sk__sf" style={{ margin: 0, fontSize: 28, fontWeight: 700, letterSpacing: -0.112, color: '#000', lineHeight: '40px' }}>56,000원</p>
      </div>

      {/* 리뷰 */}
      <Pic src="6f0ed.png" x={1236} y={403} w={23} h={23} />
      <T x={1268} y={414} mid size={20} ls={-0.08} color={dim}>4.7</T>
      <T x={1308} y={414} mid size={20} ls={-0.08} color={dim}>리뷰 1,117건</T>

      {/* 수량 · 금액 */}
      <div
        style={{
          position: 'absolute', left: 1236, top: 501, width: 364, height: 127, boxSizing: 'border-box',
          padding: '43px 19px 44px', background: '#e2e2e2',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}
      >
        <div style={{ position: 'relative', width: 96, height: 32 }}>
          {['-', '1', '+'].map((c, i) => (
            <div
              key={c}
              className="sk__sf"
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
        <p className="sk__sf" style={{ margin: 0, fontSize: 28, fontWeight: 700, letterSpacing: -0.112, color: '#000', lineHeight: '40px', whiteSpace: 'nowrap' }}>56,000원</p>
      </div>
      <T x={1236} y={676} mid size={20} ls={-0.08} color={dim}>구매수량 1개</T>
      <T x={1446} y={673} mid size={28} weight={700} ls={-0.112} color="#000" lh="40px">총 56,000원</T>

      {/* 장바구니 · 구매하기 */}
      <div style={{ position: 'absolute', left: 1236, top: 767, width: 175.763, height: 60.1, boxSizing: 'border-box', background: '#fff', border: '0.567px solid #000', borderRadius: 11.34 }} />
      <T x={1281.36} y={797} mid size={20} ls={-0.08} color="#000">장바구니</T>
      <div style={{ position: 'absolute', left: 1424, top: 767, width: 175.763, height: 60.1, boxSizing: 'border-box', background: '#000', border: '0.567px solid #fff', borderRadius: 11.34 }} />
      <T x={1475} y={797} mid size={20} ls={-0.08} color="#fff">구매하기</T>

      {/* 혜택 */}
      <T x={1236} y={917.5} {...label}>결제혜택</T>
      <T x={1319} y={917.5} {...label}>블랙프라이데이 1만원 캐시백</T>
      <T x={1319} y={945.5} {...label}>카카오페이 30% 즉시 할인</T>
      <Arrow x={1579} y={917} />

      <T x={1236} y={1014.5} {...label}>적립</T>
      <T x={1319} y={1014.5} {...label}>최대 포인트 1% 적립 예상</T>
      <Arrow x={1579} y={1004} />

      <T x={1236} y={1083.5} {...label}>일반배송</T>
      <div className="sk__sf" style={{ position: 'absolute', left: 1319, top: 1073, width: 199, display: 'flex', flexDirection: 'column', gap: 13, fontSize: 18, letterSpacing: -0.072, lineHeight: 'normal' }}>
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
      <Arrow x={1579} y={1101} />
      <Arrow x={1579} y={1172} />
    </div>
  )
}

export default function CathKidstonDetail({ onBack }) {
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

        {/* ① 표지 — 캐스키드슨 표지 (1326:26936) */}
        <Slide label="캐스키드슨 표지" bg="#f0f0f0">
          <Pic src="cover-velvet.webp" x={0} y={528} w={2082} h={721} />
          <Pic src="cover-phone-1.webp" x={433} y={126.77} w={305.25} h={634} />
          <Pic src="cover-phone-2.webp" x={841} y={393.77} w={305.25} h={622} />

          <div className="ck__par" style={{ left: 1336, top: 331, width: 683 }}>
            <div className="ck__par-item" style={{ height: 261.16, color: '#000' }}>
              <h3 className="ck__par-h sk__sf">Problem</h3>
              <p className="ck__par-b" style={{ top: 70.23, width: 693.116, height: 190.93 }}>
                포근하고 따뜻한 연말 감성을 담은 패키지 디자인과 달리, 상세 페이지는 전반적으로 심플한 인상을 주어 톤앤매너가 맞지 않는다고 느껴졌습니다. 상세페이지 내에서도 크리스마스 시즌에 어울리는 연말 무드를 맞추는 것이 좋겠다는 생각이 들었습니다.
              </p>
            </div>
            <div className="ck__par-item" style={{ height: 261.44, color: '#fff' }}>
              <h3 className="ck__par-h sk__sf">Action</h3>
              <p className="ck__par-b" style={{ top: 69.52, width: 668.255, height: 191.924, whiteSpace: 'pre-wrap' }}>
                {`크리스마스 무드를 표현하기 위해 레드 컬러 (#630003)와 그린 컬러(#0C2A10)  를 사용하였습니다. 필기체 타이포그래피를 활용해 크리스마스 트리 형태가 연상되도록 했고, 눈이 내리는 듯한 심볼을 더해 연말 무드를 표현했습니다. 또한 '편지지' 모티브의 UI 오브젝트를 배치하여 사용자가 마치 크리스마스 초대장을 열어보는 듯한 감성적인 무드를 연출했습니다.`}
              </p>
            </div>
            <div className="ck__par-item" style={{ height: 261.44, color: '#fff' }}>
              <h3 className="ck__par-h sk__sf">Result</h3>
              <p className="ck__par-b" style={{ top: 69.52, width: 683.172, height: 191.924 }}>
                크리스마스 컬러와 타이포그래피, 시각적 요소들을 통해 상세 페이지의 연말 시즌 무드를 강조하였습니다. 브랜드가 지향하는 따뜻한 연말 시즌 무드와 비주얼 톤앤매너를 통일하여 패키지부터 상세페이지까지 이어지는 느낌을 주고자 했습니다.
              </p>
            </div>
          </div>

          <div style={{ position: 'absolute', left: 70, top: 868, width: 549, display: 'flex', flexDirection: 'column', gap: 49.721 }}>
            <div style={{ position: 'relative', height: 75 }}>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 0, margin: 0, fontSize: 23.866, letterSpacing: -0.0955, color: 'rgba(255,255,255,0.8)', lineHeight: 1.2, whiteSpace: 'nowrap' }}>detail page</p>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 36.79, margin: 0, fontSize: 31.822, fontWeight: 700, letterSpacing: -0.1273, color: '#fff', lineHeight: 1.2, whiteSpace: 'nowrap' }}>캐스키드슨</p>
            </div>
            <p className="sk__sf" style={{ margin: 0, fontSize: 119.331, fontWeight: 500, color: '#fff', lineHeight: '97.454px', whiteSpace: 'nowrap' }}>
              Web<br />Re-Design
            </p>
          </div>
        </Slide>

        {/* ② 설명 — 캐스키드슨 설명 (1326:27889) */}
        <Slide label="캐스키드슨 설명" bg="#f0f0f0">
          <Pic src="desc-bg.webp" x={0} y={0} w={2082} h={905} />
          <Pic src="desc-section.webp" x={452} y={-88} w={1765} h={3464} />
          <div style={{ position: 'absolute', left: 27, top: 939, width: 774, fontSize: 20, letterSpacing: -0.08, lineHeight: 1.5, color: '#000' }}>
            <p style={{ margin: 0 }}>[Color] 레드 &amp; 그린의 홀리데이 배경과 골드 액센트 타이포그래피</p>
            <p style={{ margin: 0 }}>[Graphic] 트리를 연상시키는 필기체 폰트 가이드 및 눈 내리는 시각 효과</p>
            <p style={{ margin: 0 }}>[UI Object] 몰입감을 높이는 아날로그 편지지 및 글로우 이펙트 오브제</p>
          </div>
        </Slide>

        {/* ③ 메인 — 메인 1~10(1326:33657 / 34216 / 34721 / 35213 / 35705 / 36197 / 36689 / 37181 / 37673 / 38177)을
              한 슬라이드로 합침. 프레임 안에서 세로 스크롤되고, 오른쪽 상품 패널은 고정,
              design point 말풍선은 페이지와 함께 움직인다. */}
        <Slide label="캐스키드슨 메인" bg="#f0f0f0">
          <ScrollLayer height={MAIN_SCROLL_H} hintClass="ck__hint">
            <Pic src="main-page.jpg" x={470} y={88} w={731.541} h={12887.648} />

            {/* 상단 탭 */}
            <div className="sk__sf" style={{ position: 'absolute', left: 543, top: 36, display: 'flex', alignItems: 'center', gap: 187, fontSize: 20, letterSpacing: -0.08, lineHeight: '40px', whiteSpace: 'nowrap' }}>
              <div style={{ position: 'relative', fontWeight: 700, color: '#000' }}>
                상품설명
                <Pic src="a7054.svg" x={0} y={38} w={72} h={2} />
              </div>
              <div style={{ color: 'rgba(0,0,0,0.8)' }}>리뷰</div>
              <div style={{ color: 'rgba(0,0,0,0.8)' }}>QnA</div>
            </div>

            <T x={39} y={36} mid size={23.866} ls={-0.0955} color="rgba(0,0,0,0.8)">main page pc &amp; mobile</T>
            <T x={39} y={77.79} mid size={31.822} weight={700} ls={-0.1273} color="#000">캐스키드슨</T>
            <ProjectDetail />

            {/* design point — 페이지 내용 좌표에 고정돼 스크롤과 함께 이동 */}
            <DesignComment
              left={36} top={366} size={19.913} ls={-0.0797}
              textLeft={86.16} textTop={119.69} textW={492.858} textH={190.174}
              lines={['크리스마스 트리 를 형상화하여', '타이포그래피, 오브제 배치하였습니다.']}
            />
            <DesignComment
              left={46} top={1386.3} size={18} ls={-0.072}
              textLeft={86} textTop={123} textW={374} textH={190}
              lines={['리본, 눈 효과를 더한 스노우볼 오브제를', '활용하여 연말 비주얼을 표현하고자 하였습니다.']}
            />
            <DesignComment
              left={47} top={10596.3} size={18} ls={-0.072}
              textLeft={86} textTop={123} textW={374} textH={190}
              lines={['직접 그린 편지지 일러스트 오브제로', '캐스키드슨 패키지에 초대한다는 메시지를', '담고자 했습니다.']}
            />
          </ScrollLayer>
          <ProductPanel />
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
