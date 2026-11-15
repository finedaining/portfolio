import { useEffect, useRef } from 'react'
import TopButton from '../components/TopButton'
import { Slide, ScrollLayer, T, DesignComment as KitDesignComment } from './slideKit'
import './JiguJavaDetail.css'

/* ──────────────────────────────────────────────────────────────
   지구자바 상세 — Figma "ppt 포트폴리오" 슬라이드 10장 → 8장
     ① 표지(Branding)        (1326:4542)
     ② 웹 메인 PC 목업        (1326:29742)
     ③ 웹 메인 1~3            (1326:29773 / 29792 / 29823) → 한 슬라이드로 합쳐 안에서 세로 스크롤
     ④ 앱 소개               (1326:29842)
     ⑤ 앱 Loading & Home     (1326:29922)
     ⑥ 앱 Challenge          (1326:30153 + 30680) → 한 슬라이드, 스크롤하면 오른쪽 폰·설명만 바뀜
     ⑦ 앱 마이페이지          (1326:31227)
   각 슬라이드는 Figma 프레임 좌표를 그대로 쓰고,
   <Slide>가 화면 너비에 맞춰 통째로 축소/확대한다.
   에셋: /public/images/jigujava/figma/
     - 목업·앱 화면 같은 일러스트는 Figma에서 내보낸 이미지(글자 제거본), 글자는 HTML 텍스트
     - 웹 메인 PC/모바일 페이지는 Figma 원본 이미지
────────────────────────────────────────────────────────────── */

const A = (name) => `/images/jigujava/figma/${name}`
const DesignComment = (props) => <KitDesignComment base="/images/jigujava/figma" {...props} />

const SW = 2087
const SH = 1250
const SH_SHORT = 1240
const GREEN = '#178a3b'
const GREEN_TITLE = '#2e974a'
const WEB_SCROLL_H = 3968.7
/* 앱 Challenge: 스크롤로 인증 → 기록 화면이 바뀌는 거리 */
const CHALLENGE_SCROLL = 700

/* 절대 위치 이미지 */
function Pic({ src, x, y, w, h, style }) {
  return (
    <img
      src={A(src)} alt=""
      style={{ position: 'absolute', left: x, top: y, width: w, height: h, maxWidth: 'none', pointerEvents: 'none', ...style }}
    />
  )
}

/* 이미지의 일부 영역만 잘라서 보여준다 (원본 이미지는 슬라이드 크기의 1.5배) */
function Crop({ src, x, y, w, h }) {
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, overflow: 'hidden', pointerEvents: 'none' }}>
      <img src={A(src)} alt="" style={{ position: 'absolute', left: -x, top: -y, width: SW, height: SH_SHORT, maxWidth: 'none' }} />
    </div>
  )
}

/* 같은 슬라이드의 스크롤 위치에 맞춰 서서히 사라지거나(out) 나타나는(in) 레이어 */
function ScrollSwap({ mode, start = 200, end = 500, shift = 60, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const sc = el.parentElement.querySelector('.sk__scroll')
    if (!sc) return
    const on = () => {
      const p = Math.max(0, Math.min(1, (sc.scrollTop - start) / (end - start)))
      const v = mode === 'out' ? 1 - p : p
      el.style.opacity = v
      el.style.transform = `translateY(${(mode === 'out' ? -p : 1 - p) * shift}px)`
    }
    on()
    sc.addEventListener('scroll', on, { passive: true })
    return () => sc.removeEventListener('scroll', on)
  }, [mode, start, end, shift])
  return <div ref={ref} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>{children}</div>
}

/* 가운데 기준으로 놓는 한 줄 텍스트 (툴·기여도 설명) */
function CenterText({ cx, y, color, children }) {
  return (
    <p
      style={{
        position: 'absolute', left: cx - 108, top: y, width: 216, margin: 0, textAlign: 'center',
        transform: 'translateY(-50%)', fontSize: 23.346, letterSpacing: -0.0934, color,
        lineHeight: 'normal', whiteSpace: 'nowrap',
      }}
    >
      {children}
    </p>
  )
}

/* 왼쪽 위 프로젝트 이름 + 로고 */
function ProjectLabel({ label, color }) {
  return (
    <>
      <T x={39} y={30.5} mid size={24.053} ls={-0.0962} color={color}>{label}</T>
      <Pic src="logo.png" x={24} y={34} w={170} h={78} style={{ objectFit: 'cover' }} />
    </>
  )
}

/* 앱 슬라이드 본문(제목 + 설명) */
function AppCopy({ eyebrow, title, lines }) {
  return (
    <>
      <T x={39} y={250} mid size={32} weight={500} ls={-0.128} color={GREEN_TITLE} className="">{eyebrow}</T>
      <div className="jg__copy" style={{ left: 39, top: 274, width: 878 }}>
        <p className="jg__copy-title">{title}</p>
        <div className="jg__copy-body">
          {lines.map((l) => <p key={l}>{l}</p>)}
        </div>
      </div>
    </>
  )
}

/* 표지: 기간 · 툴 · 해시태그 */
function CoverDetail() {
  const dim = 'rgba(0,0,0,0.8)'
  return (
    <div style={{ position: 'absolute', left: 1678, top: 1052, width: 382, display: 'flex', flexDirection: 'column', gap: 15 }}>
      <p className="sk__sf" style={{ margin: 0, fontSize: 24, letterSpacing: -0.096, color: dim, lineHeight: 'normal' }}>
        ( 2024. 11 - 2024. 12 )
      </p>
      <div
        style={{
          position: 'relative', width: 379.292, height: 61.987, boxSizing: 'border-box',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', padding: '6.97px 58.745px',
        }}
      >
        <div style={{ position: 'absolute', left: 0, top: '-1.91%', right: '-1.36%', bottom: 0 }}>
          <img src={A('ps-bar-cover.svg')} alt="" style={{ display: 'block', width: '100%', height: '100%' }} />
        </div>
        <p style={{ position: 'relative', margin: 0, width: 215.924, textAlign: 'center', fontSize: 23.245, letterSpacing: -0.093, color: dim, lineHeight: 'normal' }}>
          포토샵, 4인 팀 작업
        </p>
      </div>
      <div style={{ position: 'relative', height: 37 }}>
        {['#3D', '#캐릭터', '#친환경'].map((tag, i) => (
          <div
            key={tag}
            className="sk__sf"
            style={{
              position: 'absolute', top: 0, left: i * 129, width: 122, height: 37,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: GREEN, color: '#fff', borderRadius: 30,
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

/* 표지: 컬러 칩 + 서체 견본 */
function CoverStyle() {
  const rows = [
    { y: 355, label: ['SF pro', 'Regular'], family: 'sk__sf', weight: 400, labelTop: 9.49, aaLeft: 107.37, numLeft: 203.5, h: 76.7 },
    { y: 431.7, label: ['SF pro', 'Medium'], family: 'sk__sf', weight: 500, labelTop: 9.49, aaLeft: 107.37, numLeft: 203.5, h: 76.7 },
    { y: 508.4, label: ['Gmarket', 'sans', 'Medium'], family: 'jg__gmarket', weight: 500, labelTop: 0, aaLeft: 97, numLeft: 205.18, h: 77.9 },
    { y: 586.3, label: ['Gmarket', 'sans', 'Medium'], family: 'jg__gmarket', weight: 700, labelTop: 0, aaLeft: 97, numLeft: 205.18, h: 77.9 },
  ]
  return (
    <>
      <div style={{ position: 'absolute', left: 1072, top: 65, width: 313.215, height: 264.007 }}>
        <div style={{ position: 'absolute', left: 0, top: 0, width: 313.215, height: 132.004, background: GREEN }} />
        <T x={7.03} y={4.88} size={19.848} weight={300} ls={-0.0794} color="#fff" lh="1.5" className="">#178A3B</T>
        <div style={{ position: 'absolute', left: 0, top: 132, width: 156.607, height: 132.004, background: '#3a81c5' }} />
        <T x={7.01} y={142.67} size={18.746} weight={300} ls={-0.075} color="#fff" lh="1.2">#3A81C5</T>
        <div style={{ position: 'absolute', left: 156.61, top: 132, width: 156.607, height: 132.004, background: '#10307f' }} />
        <T x={163.62} y={142.67} size={18.746} weight={300} ls={-0.075} color="#fff" lh="1.2">#10307F</T>
      </div>
      {rows.map((r) => (
        <div key={r.y + r.label.join('')} className={r.family} style={{ position: 'absolute', left: 1082, top: r.y, width: 303, height: r.h, color: GREEN_TITLE, fontWeight: r.weight, whiteSpace: 'nowrap' }}>
          <div style={{ position: 'absolute', left: 0, top: r.labelTop, fontSize: 17.512, letterSpacing: -0.07, lineHeight: 1.2 }}>
            {r.label.map((l) => <div key={l}>{l}</div>)}
          </div>
          <div style={{ position: 'absolute', left: r.aaLeft, top: 0, fontSize: 63.895, letterSpacing: -0.2556, lineHeight: 1.2 }}>Aa</div>
          <div style={{ position: 'absolute', left: r.numLeft, top: 0, fontSize: 63.895, letterSpacing: -0.2556, lineHeight: 1.2 }}>123</div>
        </div>
      ))}
    </>
  )
}

export default function JiguJavaDetail({ onBack }) {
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

        {/* ① 표지 — 지구자바 표지 (1326:4542) */}
        <Slide label="지구자바 표지" bg="#f0f0f0">
          <Pic src="cover-art.webp" x={0} y={0} w={2082} h={1249} />

          <div style={{ position: 'absolute', left: 62, top: 71, width: 553, display: 'flex', flexDirection: 'column', gap: 50 }}>
            <div style={{ position: 'relative', height: 90 }}>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 0, margin: 0, fontSize: 24, letterSpacing: -0.096, color: '#474747', lineHeight: 1.2, whiteSpace: 'nowrap' }}>main page pc &amp; mobile, app, product</p>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 52, margin: 0, fontSize: 32, fontWeight: 700, letterSpacing: -0.128, color: '#000', lineHeight: 1.2, whiteSpace: 'nowrap' }}>지구자바</p>
            </div>
            <p className="sk__sf" style={{ margin: 0, fontSize: 120, fontWeight: 500, color: '#000', lineHeight: '98px', whiteSpace: 'nowrap' }}>Branding</p>
          </div>

          <div style={{ position: 'absolute', left: 62, top: 395, width: 906, color: '#000' }}>
            <p style={{ margin: 0, height: 50.612, display: 'flex', alignItems: 'center', fontFamily: "'Inter', 'Pretendard', sans-serif", fontSize: 34.733, letterSpacing: -0.1389 }}>
              지구자바 (zigu zava) 브랜드 런칭
            </p>
            <div style={{ marginTop: 40, fontSize: 19.848, letterSpacing: -0.0794, lineHeight: '28px', width: 890.224 }}>
              <p style={{ margin: 0 }}>지구자바는 <b style={{ fontWeight: 700 }}>지구를 위한 지속 가능한 삶을 지향하는 친환경 제로 웨이스트 브랜드</b>입니다.</p>
              <p style={{ margin: 0 }}>윤리적인 소비와 환경 보호를 핵심 가치로 삼아 일상에서 쉽게 실천할 수 있는 친환경 굿즈를 제공하고,</p>
              <p style={{ margin: 0 }}>다양한 캠페인을 통해 제로 웨이스트 문화를 확산시킵니다. 지구자바는 작은 변화가 큰 변화를 만든다는 믿음으로</p>
              <p style={{ margin: 0 }}>함께 더 나은 지구를 만들어가는 여정을 이어가고 있습니다.</p>
            </div>
          </div>

          <CoverStyle />
          <CoverDetail />
        </Slide>

        {/* ② 웹 메인 PC 목업 — 지구자바 web pc (1326:29742) */}
        <Slide label="지구자바 웹 메인 목업" bg="#f0f0f0" width={SW} height={SH}>
          <Pic src="webpc-art.webp" x={0} y={0} w={SW} h={SH} />
          <ProjectLabel label="main page pc" color="rgba(0,0,0,0.8)" />
          <div style={{ position: 'absolute', left: 1671, top: 22, width: 376.986, height: 62.306 }}>
            <div style={{ position: 'absolute', left: 0, top: '-1.95%', right: '-1.38%', bottom: 0 }}>
              <img src={A('ps-bar-web.svg')} alt="" style={{ display: 'block', width: '100%', height: '100%' }} />
            </div>
          </div>
          <CenterText cx={1881.05} y={62.97} color="#474747">포토샵, 개인작업 100%</CenterText>
        </Slide>

        {/* ③ 웹 메인 — 웹 1~3(1326:29773 / 29792 / 29823)을 한 슬라이드로 합침.
              프레임 안에서 PC·모바일 페이지가 함께 세로 스크롤되고,
              design point 말풍선도 페이지와 함께 움직인다. */}
        <Slide label="지구자바 웹 메인" bg="#f0f0f0" width={SW} height={SH}>
          <ScrollLayer width={SW} height={WEB_SCROLL_H} hintClass="jg__hint">
            <div style={{ position: 'absolute', left: 548, top: -7, width: 674, height: 3975.657, overflow: 'hidden' }}>
              <img src={A('pc-page.webp')} alt="" style={{ position: 'absolute', left: '0.03%', top: 0, width: '99.94%', height: '99.97%', maxWidth: 'none' }} />
            </div>
            <div style={{ position: 'absolute', left: 1279, top: 432, width: 279, height: 3019, overflow: 'hidden' }}>
              <img src={A('mobile-page.webp')} alt="" style={{ position: 'absolute', left: '0.14%', top: '-0.07%', width: '99.56%', height: '100.04%', maxWidth: 'none' }} />
            </div>

            <ProjectLabel label="main page pc &amp; mobile" color="rgba(0,0,0,0.8)" />

            {/* design point — 페이지 내용 좌표에 고정돼 스크롤과 함께 이동 */}
            <DesignComment
              left={1279} top={140} size={19.913} ls={-0.0797}
              textLeft={86.16} textTop={119.69} textW={492.858} textH={190.174}
              lines={['"지구를 위한, 우리를 위한" 슬로건과 함께', '제로웨이스트 굿즈 라인업을 보여주어', '브랜드의 친환경 정체성을 드러냅니다.']}
            />
            <DesignComment
              left={1585} top={1674} size={18} ls={-0.072}
              textLeft={86} textTop={123} textW={374} textH={190}
              lines={['입체적인 3D 오브제들을 적재적소에 배치하여', '로고와의 통일감을 주고, 시각적인 완성도를 높이고자 하였습니다.']}
            />
            <DesignComment
              left={45} top={1469} size={19.848} ls={-0.0794}
              textLeft={86.16} textTop={119.69} textW={492.858} textH={190.174}
              lines={['지구자바의 핵심 키워드와 이미지를', '배치하여 브랜드 가치를 쉽게', '이해하도록 구성하였습니다.']}
            />
            <DesignComment
              left={1436} top={3231} size={19.848} ls={-0.0794}
              textLeft={86} textTop={123} textW={374} textH={190}
              lines={['직접 그린 친환경 오브제들을 적극 활용하여', '지구자바만의 독창적이고 친근한 무드를 더하고자 하였습니다.']}
            />
          </ScrollLayer>
        </Slide>

        {/* ④ 앱 소개 — 지구자바 app 1 (1326:29842) */}
        <Slide label="지구자바 앱 소개" bg={GREEN_TITLE} width={SW} height={SH}>
          <Pic src="app1-art.webp" x={0} y={0} w={SW} h={SH} />
          <ProjectLabel label="mobile app" color="rgba(255,255,255,0.8)" />

          {/* 툴 · 기여도 */}
          <div style={{ position: 'absolute', left: 120.05, top: 1130.97, width: 295.94, height: 25.94 }}>
            <div style={{ position: 'absolute', left: 0, top: '-20%', right: '-1.75%', bottom: '-20%' }}>
              <img src={A('ps-bar-app.svg')} alt="" style={{ display: 'block', width: '100%', height: '100%' }} />
            </div>
          </div>
          <div style={{ position: 'absolute', left: 39, top: 1126, width: 62.8, height: 62.5, overflow: 'clip' }}>
            <img src={A('figma-icon.svg')} alt="" style={{ position: 'absolute', left: '25%', right: '25%', top: '12.5%', bottom: '12.5%', width: '50%', height: '75%', maxWidth: 'none' }} />
          </div>
          <CenterText cx={249.05} y={1167.97} color="#fff">피그마, 개인작업 100%</CenterText>

          <div className="jg__copy jg__copy--light" style={{ left: 39, top: 591 + 178.629 + 27.787, width: 878 }}>
            <p className="jg__copy-title">지구자바 mobile app</p>
            <div className="jg__copy-body">
              <p>지구자바는 직관적인 UI·UX 구조와 사용자 중심 인터페이스를 제작하여</p>
              <p>사용자가 앱을 통해 일상 속에서 쉽게 친환경 라이프를 실천할 수 있도록 도와줍니다.</p>
              <p>플로깅과 제로 웨이스트 챌린지에 참여해 리워드를 적립할 수 있도록 서비스 흐름을 구성했으며</p>
              <p>적립된 포인트는 지구자바 제품 구매 및 할인에 사용할 수 있도록 리워드 시스템으로 설계했습니다.</p>
              <p>또한 자연 친화적인 이미지를 전달하기 위해 딥 그린 컬러(#178A3B)를 메인 컬러로 적용하고</p>
              <p>지구자바 캐릭터 디자인을 더해 브랜드 아이덴티티와 개성을 살렸습니다.</p>
            </div>
          </div>
        </Slide>

        {/* ⑤ 앱 Loading & Home — 지구자바 app 2 (1326:29922) */}
        <Slide label="지구자바 앱 로딩·홈" bg="#e8f3eb" width={SW} height={SH}>
          <Pic src="app2-art.webp" x={0} y={0} w={SW} h={SH} />
          <ProjectLabel label="mobile app" color="rgba(0,0,0,0.8)" />
          <AppCopy
            eyebrow="Loading & Home" title="메인 홈 화면"
            lines={[
              '브랜드의 친환경 아이덴티티를 담은 딥 그린 컬러를 중심으로 디자인했습니다.',
              '로딩 화면에서는 지구자바 캐릭터와 인디케이터로 친근한 첫인상을 주고,',
              '홈 화면 상단에는 검색창과 메인 슬로건 배너를 배치해 핵심 가치를 강조했습니다.',
              '그 아래로는 제로 웨이스트 상품, 환경 보호 활동 유도 배너, 브랜드 굿즈',
              '순으로 직관적인 카드형 UI를 구성해 탐색 편의성을 높였습니다.',
            ]}
          />
        </Slide>

        {/* ⑥ 앱 Challenge — 지구자바 app 3 · app 4 (1326:30153 / 30680)를 한 슬라이드로 합침.
              가운데 긴 폰 · 초록 배경 · 로고는 그대로 두고, 스크롤하면 오른쪽 폰/카드와 왼쪽 설명만 바뀐다. */}
        <Slide label="지구자바 앱 챌린지" bg="#dfeae2" width={SW} height={SH_SHORT}>
          {/* 아래층: 기록(app 4) 화면 — 배경 · 가운데 긴 폰 · 점선이 모두 들어 있는 전체 일러스트 */}
          <Crop src="app4-art.webp" x={0} y={0} w={SW} h={SH_SHORT} />
          {/* 위층: 인증(app 3) 화면 — 스크롤하면 사라져 오른쪽 폰과 점선만 바뀌고, 배경 · 긴 폰은 똑같아 가만히 있는 것처럼 보인다 */}
          <ScrollSwap mode="out" shift={0}>
            <Crop src="app3-art.webp" x={0} y={0} w={SW} h={SH_SHORT} />
          </ScrollSwap>
          <ProjectLabel label="mobile app" color="rgba(0,0,0,0.8)" />

          {/* 바뀌는 부분 — 왼쪽 설명 */}
          <ScrollSwap mode="out">
            <AppCopy
              eyebrow="Challenge" title="플로깅 메인 & 인증 화면"
              lines={[
                '상단 배너와 단계별 참여 방법(STEP 01~03)을 직관적인 카드형 UI로 배치해',
                '처음 참여하는 사용자도 쉽게 이해할 수 있도록 구성했습니다.',
                '인증 화면에서는 가이드에 맞춰 활동 사진을 업로드하고 위치를 입력하는',
                '간편한 플로우를 적용했습니다. 사진 등록 여부에 따라 하단 버튼이 활성화되도록',
                '설계해 사용자의 자연스러운 행동과 리워드 획득을 유도했습니다.',
              ]}
            />
          </ScrollSwap>
          <ScrollSwap mode="in">
            <AppCopy
              eyebrow="Challenge" title="플로깅 메인 & 나의 기록 보기"
              lines={[
                '플로깅 메인에서 바로 자신의 활동 내역으로 이어지도록 구성해',
                '성취감을 높이는 데 집중했습니다. 상단 요약 카드를 통해',
                '누적 참여 횟수, 수거량, 적립 포인트를 직관적으로 보여주고 하단 캘린더로',
                '월별 참여 현황을 한눈에 파악할 수 있게 했습니다.',
                '또한 최근 인증 내역 리스트를 함께 배치해 과거 활동과 보상 내역을',
                '쉽게 관리할 수 있도록 디자인했습니다',
              ]}
            />
          </ScrollSwap>

          <ScrollLayer height={SH_SHORT + CHALLENGE_SCROLL} width={SW} light hintClass="jg__hint--light" />
        </Slide>

        {/* ⑦ 앱 My Page — 지구자바 app 5 (1326:31227) */}
        <Slide label="지구자바 앱 마이페이지" bg="#e8f3eb" width={SW} height={SH}>
          <Pic src="app5-art.webp" x={0} y={0} w={SW} h={SH} />
          <ProjectLabel label="mobile app" color="rgba(0,0,0,0.8)" />
          <AppCopy
            eyebrow="My Page" title="마이페이지 & 리워드 적립 화면"
            lines={[
              '챌린지로 적립한 리워드, 쿠폰, 주문 내역 등 개인화된 정보를 한눈에 관리할 수 있도록',
              '직관적인 리스트 형태로 구성했습니다. 특히 오프라인 제로웨이스트 숍에서도 포인트를',
              '쉽게 적립하고 사용할 수 있도록 바코드 화면을 별도로 디자인해 편의성을 높였습니다.',
              '하단에는 챌린지 유도 배너와 고객 지원 메뉴를 깔끔하게 배치해 사용자 탐색 흐름을 정돈했습니다.',
            ]}
          />
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
