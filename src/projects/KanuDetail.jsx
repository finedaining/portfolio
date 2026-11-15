import { useEffect } from 'react'
import TopButton from '../components/TopButton'
import { Slide, ScrollLayer, T, DesignComment as KitDesignComment } from './slideKit'
import './KanuDetail.css'

/* ──────────────────────────────────────────────────────────────
   카누 상세 — Figma "ppt 포트폴리오" 슬라이드 5장
     ① 표지        (1326:31924)
     ② 설명        (1326:31943)  노트북·폰 목업 + 서체·컬러
     ③ 메인 1~3    (1326:32400 / 32825 / 33247) → 한 슬라이드로 합쳐 안에서 세로 스크롤
   각 슬라이드는 Figma 프레임 좌표를 그대로 쓰고,
   <Slide>가 화면 너비에 맞춰 통째로 축소/확대한다.
   에셋: /public/images/kanu/figma/
     - 노트북·폰 목업과 긴 PC/모바일 페이지는 Figma에서 내보낸 이미지, 글자는 HTML 텍스트
────────────────────────────────────────────────────────────── */

const A = (name) => `/images/kanu/figma/${name}`
const DesignComment = (props) => <KitDesignComment base="/images/kanu/figma" {...props} />

/* 슬라이드 크기(2087×1252) · 메인 스크롤 전체 길이(모바일 페이지가 위로 사라지는 지점까지) */
const SW = 2087
const SH = 1252
const MAIN_SCROLL_H = 3768.6

const GRADIENT = 'linear-gradient(180deg, #1a1614 0%, #675e4e 100%)'
const SCROLL_GRADIENT = 'linear-gradient(180deg, #1a1614 0%, #675e4e 50%, #1a1614 100%)'
const WHITE_DIM = 'rgba(255,255,255,0.8)'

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
function Par({ title, headW, headLeft, bodyTop, bodyW, bodyH, children }) {
  return (
    <div className="kn__par-item" style={{ height: bodyTop + bodyH }}>
      <h3 className="kn__par-h sk__sf" style={{ left: headLeft, width: headW }}>{title}</h3>
      <p className="kn__par-b" style={{ top: bodyTop, width: bodyW, height: bodyH }}>
        <span>{children}</span>
      </p>
    </div>
  )
}

/* 프로젝트명 · 기간 · 툴 · 해시태그 */
function ProjectInfo() {
  const tags = [
    { tag: '#모던', left: 0, bg: '#1a1614' },
    { tag: '#깔끔', left: 129.29, bg: '#1a1614' },
    { tag: '#커피', left: 258.57, bg: '#e61e2e' },
  ]
  return (
    <>
      <T x={38.08} y={36.55} mid size={24.053} ls={-0.0962} color={WHITE_DIM}>main page pc &amp; mobile</T>
      <T x={38.08} y={78.13} mid size={32.071} weight={700} ls={-0.1283} color="#fff">카누</T>

      <div style={{ position: 'absolute', left: 1664.69, top: 22.05, width: 382.849, display: 'flex', flexDirection: 'column', gap: 15.033 }}>
        <p className="sk__sf" style={{ margin: 0, fontSize: 24.053, letterSpacing: -0.0962, color: WHITE_DIM, lineHeight: 'normal' }}>
          ( 2026. 10 - 2026. 10 )
        </p>
        <div style={{ position: 'relative', width: 380, height: 62.395 }}>
          <div style={{ position: 'absolute', left: 85.03, top: 14.04, width: 289.875, height: 5.2, boxSizing: 'border-box', background: '#d9d9d9', border: '0.65px solid #b8b8b9', borderRadius: 3.9 }} />
          <div style={{ position: 'absolute', left: 84.8, top: 13.66, width: 279.62, height: 6.013, boxSizing: 'border-box', background: '#007aff', border: '0.65px solid #006be0', borderRadius: 3.9 }} />
          <div style={{ position: 'absolute', left: 355.4, top: 3.64, width: 25.998, height: 25.998 }}>
            <img src={A('6a1c0.svg')} alt="" style={{ position: 'absolute', left: '-20%', top: '-20%', width: '140%', height: '140%', maxWidth: 'none' }} />
          </div>
          <div style={{ position: 'absolute', left: 0, top: 0, width: 63.043, height: 62.395, overflow: 'clip' }}>
            <img src={A('27557.svg')} alt="" style={{ position: 'absolute', left: '25%', right: '25%', top: '12.5%', bottom: '12.5%', width: '50%', height: '75%', maxWidth: 'none' }} />
          </div>
          <p style={{ position: 'absolute', left: 105.84, top: 26.69, margin: 0, fontSize: 23.398, letterSpacing: -0.0936, color: WHITE_DIM, whiteSpace: 'nowrap', lineHeight: 'normal' }}>
            피그마, 개인작업 100%
          </p>
        </div>
        <div style={{ position: 'relative', height: 37.082 }}>
          {tags.map(({ tag, left, bg }) => (
            <div
              key={tag}
              className="sk__sf"
              style={{
                position: 'absolute', left, top: 0, width: 122.271, height: 37.082,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: bg, color: '#fff', borderRadius: 30.067,
                fontSize: 23.051, fontWeight: 300, letterSpacing: -0.0922, whiteSpace: 'nowrap',
              }}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default function KanuDetail({ onBack }) {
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

        {/* ① 표지 — 카누 표지 (1326:31924) */}
        <Slide label="카누 표지" bg="#1c1815" width={SW} height={SH}>
          <Pic src="cover-beans.webp" x={-130.02} y={-3.87} w={2323.164} h={1306.779} style={{ objectFit: 'cover' }} />
          <div style={{ position: 'absolute', left: -126.4, top: 3.38, width: 2343.337, height: 1266.257, background: 'rgba(0,0,0,0.4)' }} />

          <div className="kn__par" style={{ left: 1339.21, top: 331.8, width: 684.64 }}>
            <Par title="Problem" headLeft={0.51} headW={199.478} bodyTop={69.7} bodyW={712} bodyH={192}>
              기존 웹사이트는 카누의 시그니처인 블랙&amp;레드 컬러가 충분히 드러나지 않아 브랜드의 개성이 약하게 느껴졌습니다. <b>헤더의 불필요한 요소</b>와 <b>여러 컬러가 사용된 아이콘형 카테고리</b> 영역은 완성도가 떨어진다고 생각되었습니다. 카누의 브랜드 이미지를 살리기에 전체적인 콘텐츠 길이도 짧았습니다.
            </Par>
            <Par title="Action" headLeft={0} headW={199.478} bodyTop={70.17} bodyW={684.64} bodyH={191.459}>
              <b>블랙과 레드를 메인 컬러</b>로 잡아 카누의 시그니처 이미지를 강조했습니다. 가독성을 방해하던 헤더 요소와 카테고리 아이콘을 단순화하여 핵심 콘텐츠가 들어오도록 레이아웃을 정리했습니다. 또한 border-radius 를 줄여 <b>모던한 인상</b>을 주고, 레시피 및 브랜드 감성 이미지를 추가해 사용자에게 더 다양한 브랜드 경험을 제공합니다.
            </Par>
            <Par title="Result" headLeft={0.3} headW={249.988} bodyTop={70.17} bodyW={684.64} bodyH={191.459}>
              불필요한 요소를 정리하고 <b>콘텐츠를 확장</b>하면서 웹사이트의 완성도를 높였습니다. 블랙&amp;레드 컬러를 확실하게 잡아 <b>모던하고 깔끔한 카누만의 감성</b>을 즐길 수 있는 브랜드 디자인으로 개선하였습니다.
            </Par>
          </div>

          <Pic src="logo.png" x={82.25} y={74.8} w={245.226} h={60.675} style={{ objectFit: 'cover' }} />

          <div style={{ position: 'absolute', left: 71.17, top: 869.08, width: 551.239, display: 'flex', flexDirection: 'column', gap: 49.841 }}>
            <div style={{ position: 'relative', height: 75 }}>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 0, margin: 0, fontSize: 23.924, letterSpacing: -0.0957, color: WHITE_DIM, lineHeight: 1.2, whiteSpace: 'nowrap' }}>main page pc &amp; mobile</p>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 36.88, margin: 0, fontSize: 31.898, fontWeight: 700, letterSpacing: -0.1276, color: '#fff', lineHeight: 1.2, whiteSpace: 'nowrap' }}>카누</p>
            </div>
            <p className="sk__sf" style={{ margin: 0, fontSize: 119.618, fontWeight: 500, color: '#fff', lineHeight: '97.688px', whiteSpace: 'nowrap' }}>
              Web<br />Re-Design
            </p>
          </div>
        </Slide>

        {/* ② 설명 — 카누 설명 (1326:31943) */}
        <Slide label="카누 설명" bg={GRADIENT} width={SW} height={SH}>
          <Pic src="overview-art.webp" x={0} y={0} w={2086.629} h={1251.777} />

          <div style={{ position: 'absolute', left: 38.08, top: 1054.23, width: 775.721, transform: 'translateY(-50%)', fontSize: 20.244, letterSpacing: -0.081, lineHeight: '28px', color: '#fff' }}>
            <p style={{ margin: 0 }}>PC 버전에서 구성한 카누의 메인 컬러와 모던한 디자인 방향을 유지하면서</p>
            <p style={{ margin: 0 }}>모바일 환경에 맞게 폰트 크기와 화면 배열, 요소 간 간격을 조정하였습니다.</p>
            <p style={{ margin: 0 }}>모바일에서도 카누의 브랜드 이미지와 주요 콘텐츠가 자연스럽게 전달될 수 있도록</p>
            <p style={{ margin: 0 }}>최적화하였습니다.</p>
          </div>

          <ProjectInfo />

          {/* 서체 견본 (Inter Bold) */}
          <T x={38.08} y={554.23 + 20.53} size={17.551} weight={700} ls={-0.0702} color="#fff" lh="1.2" className="kn__inter">Inter</T>
          <T x={38.08} y={554.23 + 38.56} size={17.551} weight={700} ls={-0.0702} color="#fff" lh="1.2" className="kn__inter">Bord</T>
          <T x={38.08 + 107.61} y={554.23} size={64.037} weight={700} ls={-0.2561} color="#fff" lh="1.2" className="kn__inter">Aa</T>
          <T x={38.08 + 203.95} y={554.23} size={64.037} weight={700} ls={-0.2561} color="#fff" lh="1.2" className="kn__inter">123</T>

          {/* 컬러 칩 */}
          <div style={{ position: 'absolute', left: 38.08, top: 651.45, width: 313.912, height: 264.594 }}>
            <div style={{ position: 'absolute', left: 0, top: 0, width: 313.912, height: 132.297, background: '#1a1614' }} />
            <T x={7.02} y={7.01} size={18.788} weight={300} ls={-0.0752} color="#fff" lh="1.2">#630003</T>
            <div style={{ position: 'absolute', left: 0, top: 132.3, width: 156.956, height: 132.297, background: '#e61e2e' }} />
            <T x={7.03} y={142.99} size={18.788} weight={300} ls={-0.0752} color="#fff" lh="1.2">#E61E2E</T>
            <div style={{ position: 'absolute', left: 156.96, top: 132.3, width: 156.956, height: 132.297, background: '#c9c4c0' }} />
            <T x={163.23} y={142.99} size={18.788} weight={300} ls={-0.0752} color="#fff" lh="1.2">#CFBC65</T>
          </div>
        </Slide>

        {/* ③ 메인 — 메인 1~3(1326:32400 / 32825 / 33247)을 한 슬라이드로 합침.
              프레임 안에서 PC·모바일 페이지가 함께 세로 스크롤되고,
              design point 말풍선도 페이지와 함께 움직인다. */}
        <Slide label="카누 메인" bg={SCROLL_GRADIENT} width={SW} height={SH}>
          <ScrollLayer width={SW} height={MAIN_SCROLL_H} bg={SCROLL_GRADIENT} hintClass="kn__hint">
            <Pic src="pc-page.webp" x={752.35} y={224.44} w={860.316} h={3052.239} />
            <Pic src="mobile-page.webp" x={1718.18} y={48.13} w={286.007} h={2642.258} style={{ borderRadius: '30px 30px 0 0' }} />

            {/* design point — 페이지 내용 좌표에 고정돼 스크롤과 함께 이동 */}
            <DesignComment
              left={178.39} top={415.92} size={19.958} ls={-0.0798}
              textLeft={86.35} textTop={119.95} textW={493.954} textH={190.596}
              lines={['블랙 컬러 #1A1614 와 레드 컬러 #E61E2E', '로 카누만의 상징적인 이미지를 확고히 하고자', '하였습니다.']}
            />
            <DesignComment
              left={192.43} top={1795.1} size={18.04} ls={-0.0722}
              textLeft={86.19} textTop={123.27} textW={374.832} textH={190.422}
              lines={['카누만의 감성 문구를 더해, 일상 속 여유가 느껴지는 생동감 있는 라이프스타일 섹션을 연출했습니다.']}
            />
          </ScrollLayer>
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
