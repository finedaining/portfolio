import { useEffect } from 'react'
import TopButton from '../components/TopButton'
import { Slide, ScrollLayer, T, DesignComment as KitDesignComment, H } from './slideKit'
import './DonghaeDetail.css'

/* ──────────────────────────────────────────────────────────────
   동해관광 상세 — Figma "ppt 포트폴리오" 슬라이드 10장
   각 슬라이드는 Figma 프레임(2082×1249) 좌표를 그대로 쓰고,
   <Slide>가 화면 너비에 맞춰 통째로 축소/확대한다.
   에셋: /public/images/donghae/figma/ (Figma에서 내려받은 원본)
────────────────────────────────────────────────────────────── */

const A = (name) => `/images/donghae/figma/${name}`

const SAFARI_COVER = {
  right: ['1a5e9.svg', 'a83c5.svg', '9736e.svg', 'fe2d9.svg'],
  group: ['79780.svg', '802a1.svg'],
  single: 'b4180.svg',
  lights: 'c85aa.svg',
  sideItem: '8dad4.svg',
  lock: '47d27.svg',
  lock1: 'a714b.svg',
}
const SAFARI_SUB = {
  right: ['4b109.svg', '72512.svg', 'f5137.svg', 'c80d6.svg'],
  group: ['64d95.svg', '065c4.svg'],
  single: 'c9bfa.svg',
  lights: 'b7f5b.svg',
  sideItem: '8d24c.svg',
  lock: 'e3acc.svg',
  lock1: 'a3e6d.svg',
}

/* 메인 슬라이드 스크롤 전체 높이 (Figma 메인 1~4 내용을 이어 붙인 길이) */
const MAIN_SCROLL_H = 5123.75
/* 서브 슬라이드 스크롤 전체 높이 (Figma 서브 1~4 내용을 이어 붙인 길이) */
const SUB_SCROLL_H = 4863

/* ── 크롭된 이미지 (overflow hidden + 퍼센트 오프셋) ── */
function Crop({ style, imgStyle, src }) {
  return (
    <div style={{ position: 'absolute', overflow: 'hidden', pointerEvents: 'none', ...style }}>
      <img src={A(src)} alt="" style={{ position: 'absolute', maxWidth: 'none', ...imgStyle }} />
    </div>
  )
}

/* ── 사선(rotate·scaleY·skewX) + 마스크 이미지 ── */
function Tilt({ frame, rotate, scaleY, skewX, w, h, mask, maskSize, maskPos, blur, opacity, src, bg }) {
  const [l, t, fw, fh] = frame
  const maskStyle = mask
    ? {
        maskImage: `url(${A(mask)})`,
        WebkitMaskImage: `url(${A(mask)})`,
        maskRepeat: 'no-repeat',
        WebkitMaskRepeat: 'no-repeat',
        maskClip: 'no-clip',
        maskSize: `${maskSize[0]}px ${maskSize[1]}px`,
        WebkitMaskSize: `${maskSize[0]}px ${maskSize[1]}px`,
        maskPosition: maskPos,
        WebkitMaskPosition: maskPos,
      }
    : null
  return (
    <div
      style={{
        position: 'absolute', left: l, top: t, width: fw, height: fh,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
      }}
    >
      <div style={{ flex: 'none', rotate: `${rotate}deg`, scale: `1 ${scaleY}`, transform: `skewX(${skewX}deg)` }}>
        <div
          style={{
            position: 'relative', width: w, height: h, background: bg,
            filter: blur ? `blur(${blur}px)` : undefined, opacity, ...maskStyle,
          }}
        >
          {src && (
            <img
              src={A(src)} alt=""
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', maxWidth: 'none', objectFit: 'cover', pointerEvents: 'none' }}
            />
          )}
        </div>
      </div>
    </div>
  )
}

/* ── iPhone 다이나믹 아일랜드 ── */
function Island({ left, top, w, h }) {
  const f = w / 70.96
  return (
    <div style={{ position: 'absolute', left, top, width: w, height: h, overflow: 'clip' }}>
      <div
        style={{
          position: 'absolute', left: '50%', top: 0, width: w, height: h,
          transform: 'translateX(-50%)', background: '#000', borderRadius: 29.815 * f,
        }}
      />
      <img
        src={A('64041.png')} alt=""
        style={{
          position: 'absolute', left: 55.16 * f, top: 5.07 * f,
          width: 10.137 * f, height: 10.137 * f, opacity: 0.6,
          borderRadius: 8.945 * f, objectFit: 'cover',
        }}
      />
    </div>
  )
}

/* ── Safari(Big Sur · Dark) 브라우저 프레임 ── */
function Safari({ left, top, w, h, k = 1, set, url, children }) {
  const p = (n) => n * k
  const img = (name, width, height, extra) => (
    <img src={A(name)} alt="" style={{ display: 'block', width: width, height: height, ...extra }} />
  )
  return (
    <div
      style={{
        position: 'absolute', left, top, width: w, height: h,
        background: '#38393a', border: `${p(0.298)}px solid #070707`, borderRadius: p(5.961),
        overflow: 'clip',
        boxShadow: `0 0 ${p(0.596)}px 0 rgba(0,0,0,.7), 0 ${p(11.922)}px ${p(17.883)}px 0 rgba(0,0,0,.3), 0 ${p(5.961)}px ${p(29.805)}px 0 rgba(0,0,0,.2)`,
      }}
    >
      <div style={{ position: 'absolute', background: '#38393a', left: -0.3, right: -0.3, top: p(31.29), bottom: p(-9.64) }} />
      {children}
      <div style={{ position: 'absolute', left: -0.3, right: -0.3, top: -0.3, height: p(31.593) }}>
        <div style={{ position: 'absolute', inset: 0, background: '#191c1f', borderRadius: `${p(5.961)}px ${p(5.961)}px 0 0` }} />
        {/* 우측 툴바 그룹 */}
        <div style={{ position: 'absolute', right: p(7.15), top: p(7.15), display: 'flex', alignItems: 'center', gap: p(4.769) }}>
          {set.right.map((n) => (
            <div key={n} style={{ width: p(19.671), height: p(16.691), flex: 'none' }}>{img(n, '100%', '100%')}</div>
          ))}
        </div>
        {/* 좌측 툴바 그룹 */}
        <div style={{ position: 'absolute', left: p(79.88), top: p(7.15), display: 'flex', alignItems: 'center' }}>
          {set.group.map((n) => (
            <div key={n} style={{ width: p(19.671), height: p(16.691), flex: 'none' }}>{img(n, '100%', '100%')}</div>
          ))}
        </div>
        <div style={{ position: 'absolute', left: p(54.84), top: p(7.15), width: p(19.671), height: p(16.691) }}>
          {img(set.single, '100%', '100%')}
        </div>
        <div style={{ position: 'absolute', left: p(12.52), top: p(11.92), width: p(30.997), height: p(7.153) }}>
          {img(set.lights, '100%', '100%')}
        </div>
        {/* 주소창 */}
        <div style={{ position: 'absolute', left: '26.56%', right: '26.56%', top: p(7.15), height: p(16.691), overflow: 'clip' }}>
          <div style={{ position: 'absolute', left: 0, top: 0, width: p(19.671), height: p(16.691) }}>
            {img(set.sideItem, '100%', '100%')}
          </div>
          <div
            style={{
              position: 'absolute', left: p(25.04), right: p(24.69), top: 0, height: p(16.691),
              background: '#0c0f12', borderRadius: p(3.577),
            }}
          >
            <div
              style={{
                position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)',
                display: 'flex', alignItems: 'center', gap: p(3.577), overflow: 'clip',
              }}
            >
              {img(set.lock, p(4.666), p(6.814), { flex: 'none' })}
              <span style={{ fontSize: p(7.749), color: '#fff', letterSpacing: p(-0.031), whiteSpace: 'nowrap', lineHeight: 'normal' }}>{url}</span>
            </div>
            <div style={{ position: 'absolute', right: p(3.7), top: '50%', transform: 'translateY(-50%)', width: p(6.172), height: p(7.52) }}>
              {img(set.lock1, '100%', '100%')}
            </div>
          </div>
        </div>
        <div
          style={{
            position: 'absolute', inset: 0, pointerEvents: 'none', borderRadius: `${p(5.961)}px ${p(5.961)}px 0 0`,
            boxShadow: `inset 0 ${p(0.298)}px 0 0 rgba(255,255,255,.4), inset 0 ${p(0.596)}px 0 0 rgba(255,255,255,.4), inset ${p(-0.596)}px 0 0 0 #47494b, inset ${p(0.596)}px 0 0 0 #47494c`,
          }}
        />
      </div>
    </div>
  )
}

/* ── 프로젝트명 (좌상단/좌하단) ── */
function ProjectName({ x, subY, nameY, subSize, nameSize, subW, nameW, sub, subColor, nameColor }) {
  return (
    <>
      <T x={x} y={subY} w={subW} mid size={subSize} ls={-subSize * 0.004} color={subColor}>{sub}</T>
      <T x={x} y={nameY} w={nameW} mid size={nameSize} ls={-nameSize * 0.004} weight={700} color={nameColor}>동해관광</T>
    </>
  )
}

/* ── 기간 · 툴 · 해시태그 ── */
function ProjectDetail({ left, top, dark, ps, tagGap }) {
  const c = dark ? 'rgba(255,255,255,0.8)' : '#474747'
  const pill = dark ? { bg: '#fff', fg: '#0072bb' } : { bg: '#0072bb', fg: '#fff' }
  return (
    <div style={{ position: 'absolute', left, top, width: 382, display: 'flex', flexDirection: 'column', gap: 15 }}>
      <p className="sk__sf" style={{ margin: 0, fontSize: 24, letterSpacing: -0.096, color: c, lineHeight: 'normal' }}>
        ( 2024. 05 - 2024. 06 )
      </p>
      <div
        style={{
          position: 'relative', width: 379.292, height: 61.987, boxSizing: 'border-box',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'flex-end', padding: '6.97px 58.745px',
        }}
      >
        <div style={{ position: 'absolute', left: 0, top: '-1.91%', right: '-1.36%', bottom: 0 }}>
          <img src={A(ps)} alt="" style={{ display: 'block', width: '100%', height: '100%' }} />
        </div>
        <p
          style={{
            position: 'relative', margin: 0, width: 215.924, textAlign: 'center',
            fontSize: 23.245, letterSpacing: -0.093, color: c, lineHeight: 'normal',
          }}
        >
          포토샵, 개인작업 100%
        </p>
      </div>
      <div style={{ position: 'relative', height: 37 }}>
        {['#여행', '#관광', '#청량'].map((tag, i) => (
          <div
            key={tag}
            className="sk__sf"
            style={{
              position: 'absolute', top: 0, left: i * tagGap, width: 122, height: 37,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: pill.bg, color: pill.fg, borderRadius: 30,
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

/* ── design point 말풍선 (공통 부품 + 이 페이지 아이콘 폴더) ── */
const DesignComment = (props) => <KitDesignComment base="/images/donghae/figma" {...props} />

/* ── 메인 페이지 PC 스크린샷 (슬라이드마다 세로 오프셋만 다름) ── */
function MainPc({ top }) {
  return (
    <img
      src={A('0b9ec.webp')} alt=""
      style={{ position: 'absolute', left: 402.44, top, width: 756.572, height: 4120.904, objectFit: 'cover', maxWidth: 'none', pointerEvents: 'none' }}
    />
  )
}

/* ── 서브 페이지 PC / 모바일 세로 스트립 ── */
function SubPc({ top }) {
  return (
    <Crop
      src="1ad44.webp"
      style={{ left: '11.48%', right: '51.92%', top, aspectRatio: '762 / 4149' }}
      imgStyle={{ height: '100.13%', left: '-0.02%', top: '-0.16%', width: '100.1%' }}
    />
  )
}

/* ── 서체 견본 ── */
function Specimen({ x, y, weight, name, color, aaX, numX, nameY }) {
  const common = { className: 'sk__noto-kr', weight, color, mid: true, ls: -0.1246 }
  return (
    <>
      <T {...common} x={x} y={nameY[0]} size={31.152}>Noto Sans</T>
      <T {...common} x={x} y={nameY[1]} size={31.152}>{name}</T>
      <T {...common} x={aaX} y={y} size={113.661} ls={-0.4546}>Aa</T>
      <T {...common} x={numX} y={y} size={113.661} ls={-0.4546}>123</T>
    </>
  )
}
function SpecimenRow({ top, weight, name }) {
  const common = { className: 'sk__noto-kr', weight, color: '#fff', lh: 1.448 }
  return (
    <>
      <T {...common} x={1446} y={top + 38} size={31.152} ls={-0.1246}>Noto Sans</T>
      <T {...common} x={1446} y={top + 70} size={31.152} ls={-0.1246}>{name}</T>
      <T {...common} x={1446 + 191} y={top} size={113.661} ls={-0.4546}>Aa</T>
      <T {...common} x={1446 + 362} y={top} size={113.661} ls={-0.4546}>123</T>
    </>
  )
}

/* ── 아이폰 목업 (슬라이드별 화면 크롭만 다름) ── */
function Phone({ frame, frameSrc, island, children }) {
  const [fl, ft, fw, fh] = frame
  return (
    <>
      {children}
      <img src={A(frameSrc)} alt="" style={{ position: 'absolute', display: 'block', left: fl, top: ft, width: fw, height: fh, maxWidth: 'none' }} />
      <Island {...island} />
    </>
  )
}

export default function DonghaeDetail({ onBack }) {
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

        {/* ① 표지 — 동해관광 표지 (1326:26907) */}
        <Slide label="동해관광 표지" bg="rgba(0,114,187,0.2)">
          <Phone
            frame={[1630, 212, 245.379, 500]} frameSrc="fe2fc.png"
            island={{ left: 1716.76, top: 228.1, w: 70.96, h: 20.572 }}
          >
            <Crop
              src="9dfc2.webp"
              style={{ left: 1639, top: 212, width: 227, height: 500, borderRadius: 30 }}
              imgStyle={{ height: '535.46%', left: 0, top: '-79.2%', width: '100.21%' }}
            />
            <Crop
              src="9dfc2.webp"
              style={{ left: 1665, top: 712, width: 175, height: 579.736 }}
              imgStyle={{ height: '356.02%', left: 0, top: '-114.76%', width: '100.21%' }}
            />
          </Phone>

          <Safari left={728} top={69} w={763} h={458} set={SAFARI_COVER} url="dh.go.kr" />
          <img src={A('0b9ec.webp')} alt="" style={{ position: 'absolute', left: 734, top: 101, width: 759.86, height: 4138.813, objectFit: 'cover', maxWidth: 'none', pointerEvents: 'none' }} />
          <img src={A('e130c.png')} alt="" style={{ position: 'absolute', left: 605, top: 44, width: 1010, height: 729.731, objectFit: 'cover', maxWidth: 'none', pointerEvents: 'none' }} />

          <div style={{ position: 'absolute', left: 71, top: 864.74, width: 555.403, display: 'flex', flexDirection: 'column', gap: 50.217 }}>
            <div style={{ position: 'relative', height: 75.7 }}>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 0, margin: 0, width: 246.065, fontSize: 24.104, letterSpacing: -0.0964, color: '#474747', lineHeight: 1.2, whiteSpace: 'nowrap' }}>main page pc &amp; mobile</p>
              <p className="sk__sf" style={{ position: 'absolute', left: 0, top: 37.16, margin: 0, width: 209.987, fontSize: 32.139, fontWeight: 700, letterSpacing: -0.1286, color: '#000', lineHeight: 1.2, whiteSpace: 'nowrap' }}>동해관광</p>
            </div>
            <p className="sk__sf" style={{ margin: 0, fontSize: 120.522, fontWeight: 500, color: '#000', lineHeight: '98.426px', whiteSpace: 'nowrap' }}>
              Web<br />Re-Design
            </p>
          </div>
        </Slide>

        {/* ② 서브 케이스 스터디 — 동해관광 설명 (1326:27850) */}
        <Slide label="동해관광 설명" bg="#f0f0f0">
          <div style={{ position: 'absolute', left: 601, top: 0, width: 1521.03, height: H, backgroundImage: 'linear-gradient(140.609deg, rgb(236,237,242) 0%, rgb(191,195,209) 100%)' }} />
          <div style={{ position: 'absolute', left: 601.3, top: 0, width: 1521.03, height: H, backgroundImage: 'linear-gradient(144.964deg, rgb(245,245,245) 6.5899%, rgb(210,210,210) 103.94%)' }} />

          <Tilt frame={[1397.58, 0, 568.295, 1049.16]} rotate={0} scaleY={1} skewX={0} w={568.295} h={1049.16} mask="be039.svg" maskSize={[568.295, 1049.16]} src="b5bc9.png" />
          <div style={{ position: 'absolute', left: 775.16, top: 204, width: 676.542, height: 1044.997, background: 'rgba(0,0,0,0.05)', filter: 'blur(52.042px)' }} />
          <Tilt frame={[664.83, 204, 676.542, 1044.997]} rotate={0} scaleY={1} skewX={0} w={676.542} h={1044.997} mask="42dbd.svg" maskSize={[676.542, 1044.997]} src="b5bc9.png" />

          <Crop
            src="1ad44.webp"
            style={{ left: '31.94%', right: '35.59%', top: 0, aspectRatio: '676 / 2521' }}
            imgStyle={{ height: '146.2%', left: '-0.02%', top: '-46.23%', width: '100.1%' }}
          />
          <Crop
            src="1ad44.webp"
            style={{ left: '67.13%', right: '5.58%', top: -769.18, aspectRatio: '546 / 1747' }}
            imgStyle={{ height: '170.3%', left: 0, top: '-63.27%', width: '100%' }}
          />

          <Phone
            frame={[1832.65, 13.53, 217.534, 443.262]} frameSrc="92540.png"
            island={{ left: 1909.57, top: 27.8, w: 62.908, h: 18.238 }}
          >
            <Crop
              src="14184.webp"
              style={{ left: 1841.84, top: 20.68, width: 200.183, height: 427.942, borderRadius: 10.408 }}
              imgStyle={{ height: '608.26%', left: 0, top: '-372.67%', width: '100%' }}
            />
          </Phone>

          <Safari left={637.06} top={231.89} w={734.878} h={450.112} k={0.9631} set={SAFARI_SUB} url="figma.com">
            <img src={A('1ad44.webp')} alt="" style={{ position: 'absolute', left: -0.29, top: -1543.64, width: 734.878, height: 4002.737, objectFit: 'cover', maxWidth: 'none' }} />
          </Safari>

          <img src={A('62815.svg')} alt="" style={{ position: 'absolute', left: 1978.39, top: 1143.26, width: 35.793, height: 35.793 }} />

          <div className="dh__par" style={{ left: 71.31, top: 81.06, width: 563 }}>
            <div className="dh__par-item">
              <h3 className="dh__par-h sk__sf">Problem</h3>
              <div className="dh__par-b" style={{ width: 518.242, height: 190.826 }}>
                <p>한 화면에 정보량이 많아 전체적으로 <b>복잡한 인상</b>을 주었습니다.</p>
                <p>전체적으로 <b>깔끔한 레이아웃</b>으로 구성하고 <b>동해관광만의</b></p>
                <p><b>아이덴티티</b>가 한 눈에 보일 수 있도록 개선할 필요가 있다고</p>
                <p>느꼈습니다.</p>
              </div>
            </div>
            <div className="dh__par-item">
              <h3 className="dh__par-h sk__sf">Action</h3>
              <div className="dh__par-b" style={{ width: 563, height: 191 }}>
                <p>동해 고유의 <b>청량하고 시원한 이미지</b>를 직관적으로 전달하고자</p>
                <p>바다를 연상시키는 블루 컬러(#0072BB)를 메인 컬러로</p>
                <p>선정하여 브랜드 아이덴티티를 확립했습니다.</p>
                <p>또한 <b>여백</b>을 살려 시각적 피로도를 낮추고자 하였고,</p>
                <p><b>이미지 배치와 타이포그래피</b>를 신경썼습니다.</p>
              </div>
            </div>
            <div className="dh__par-item">
              <h3 className="dh__par-h sk__sf">Result</h3>
              <div className="dh__par-b" style={{ width: 495, height: 191 }}>
                <p>
                  보다 <b>깔끔한 레이아웃</b>으로 인해 사용자가 정보를 한눈에 파악할 수 있게 되었습니다.
                  블루 컬러 (#0072BB) 를 중심으로 통일감을 주어 <b>동해의 청량한 분위기</b>를 효과적으로 전달하고자 하였습니다.
                </p>
              </div>
            </div>
          </div>

          <ProjectName
            x={71.31} subY={1126.31} nameY={1167.97} subSize={24.104} nameSize={32.139}
            subW={246.065} nameW={209.987} sub="sub page pc & mobile" subColor="#474747" nameColor="#000"
          />
        </Slide>

        {/* ③ 메인 — 메인 1~4(1326:25680 / 25733 / 25748 / 25762)를 한 슬라이드로 합침.
              프레임 안에서 세로 스크롤되고, design point 말풍선은 페이지와 함께 움직인다. */}
        <Slide label="동해관광 메인" bg="#f0f0f0">
          <ScrollLayer height={MAIN_SCROLL_H}>
            <MainPc top={302.75} />
            <Phone
              frame={[1318, 670, 244.317, 497.836]} frameSrc="d89ed.png"
              island={{ left: 1404.39, top: 686.03, w: 70.653, h: 20.483 }}
            >
              <Crop
                src="9dfc2.webp"
                style={{ left: 1327, top: 677, width: 226, height: 483, borderRadius: 29.87 }}
                imgStyle={{ height: '551.91%', left: '-0.02%', top: '0.35%', width: '100.21%' }}
              />
              {/* 모바일 페이지가 폰 아래로 이어지도록 푸터 끝(원본 3585px 지점)까지만 확장 — 그 아래는 흰 여백 */}
              <Crop
                src="9dfc2.webp"
                style={{ left: 1353, top: 1160, width: 174, height: 1427.3 }}
                imgStyle={{ height: 2055, left: -0.16, top: -371.4, width: 174.6 }}
              />
            </Phone>
            <ProjectDetail left={1661} top={25} ps="4a530.svg" tagGap={129} />
            <ProjectName
              x={29} subY={39.5} nameY={81} subSize={24} nameSize={32}
              subW={245} nameW={209.078} sub="main page pc & mobile" subColor="#474747" nameColor="#000"
            />

            <div style={{ position: 'absolute', left: 1604, top: 763, width: 401, height: 201, background: '#0072bb' }} />
            <T x={1613} y={789.5} mid size={24} weight={300} ls={-0.096} color="#fff">#0072BB</T>
            <div style={{ position: 'absolute', left: 1805, top: 964, width: 200, height: 137, background: '#4d8ec4' }} />
            <T x={1813} y={987.5} mid size={24} weight={300} ls={-0.096} color="#fff">#4D8EC4</T>
            <div style={{ position: 'absolute', left: 1604, top: 964, width: 201, height: 137, background: '#2f83c1' }} />
            <T x={1613} y={987.5} mid size={24} weight={300} ls={-0.096} color="#fff">#2F83C1</T>

            <Specimen x={1284} aaX={1475} numX={1646} y={405} nameY={[393.5, 425.5]} weight={500} name="Medium" color="#0072bb" />
            <Specimen x={1284} aaX={1475} numX={1646} y={541} nameY={[529.5, 561.5]} weight={350} name="DemiLight" color="#0072bb" />

            {/* design point — 페이지 내용 좌표에 고정돼 스크롤과 함께 이동 */}
            <DesignComment
              left={1568} top={1453.75} size={19.913} ls={-0.0797}
              textLeft={86.16} textTop={119.69} textW={492.858} textH={190.174}
              lines={['불필요한 캐릭터와 콘텐츠 요소를 줄이고,', '폰트를 하나로 통일했습니다.']}
            />
            <DesignComment
              left={1195} top={3093.75} size={18} ls={-0.072}
              textLeft={86} textTop={123} textW={374} textH={190}
              lines={['동일한 컬러 톤 내에서 Opacity Variation을', '주어 주요 컨텐츠와 보조 컨텐츠를 구분하였습니다.']}
            />

            <T x={56} y={4584.75} size={350} weight={700} color="#0072bb" className="sk__noto">MAIN PAGE</T>
          </ScrollLayer>
        </Slide>

        {/* ④ 서브 — 서브 1~4(1326:25765 / 25812 / 25827 / 26904)를 한 슬라이드로 합침.
              프레임 안에서 세로 스크롤되고, design point 말풍선은 페이지와 함께 움직인다. */}
        <Slide label="동해관광 서브" bg="#0072bb">
          <ScrollLayer height={SUB_SCROLL_H} light>
            <SubPc top={154} />
            {/* 모바일 서브 페이지 한 장 (Figma 서브 1~4 스트립을 이어 붙임) */}
            <Crop
              src="14184.webp"
              style={{ left: 1167, top: 281, width: 190, height: 2490.7 }}
              imgStyle={{ height: 2475.7, left: 0, top: 15.1, width: '100.2%' }}
            />
            <Phone
              frame={[1154, 281, 216.593, 441.344]} frameSrc="78f7b.png"
              island={{ left: 1230.59, top: 295.21, w: 62.636, h: 18.159 }}
            >
              <Crop
                src="14184.webp"
                style={{ left: 1163, top: 289, width: 199, height: 430, borderRadius: '10.363px 10.363px 19px 19px' }}
                imgStyle={{ height: '602.73%', left: '0.08%', top: '0.04%', width: '100.16%' }}
              />
            </Phone>

            <SpecimenRow top={722} weight={100} name="Thin" />
            <SpecimenRow top={722 + 113.661 * 1.448} weight={350} name="DemiLight" />
            <SpecimenRow top={722 + 2 * 113.661 * 1.448} weight={500} name="Medium" />

            <ProjectName
              x={38} subY={30.5} nameY={72} subSize={24} nameSize={32}
              subW={245} nameW={209.078} sub="sub page pc & mobile" subColor="rgba(255,255,255,0.8)" nameColor="#fff"
            />
            <ProjectDetail left={1662} top={22} dark ps="c5a53.svg" tagGap={129} />

            {/* design point — 페이지 내용 좌표에 고정돼 스크롤과 함께 이동 */}
            <DesignComment
              left={1452} top={1707} size={19.913} ls={-0.0797}
              textLeft={86.16} textTop={119.69} textW={492.858} textH={190.174}
              lines={['‘추암해변’ 과 ‘촛대바위’ 라는 텍스트를', '타이포그래피를 활용하여 디자인하였습니다.']}
            />

            <T x={97} y={4349} size={395.905} weight={700} color="#fff" className="sk__noto">SUB PAGE</T>
          </ScrollLayer>
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
