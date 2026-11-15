import { useEffect } from 'react'
import TopButton from '../components/TopButton'
import { Slide } from './slideKit'
import { Tx, Body, Card, Fill, Pill } from './slideParts'

/* ──────────────────────────────────────────────────────────────
   대구 지하철 노선도 앱 상세 — 다른 프로젝트와 같은 슬라이드 형식(2082×1249)
     ① 표지
     ② 맡은 역할 · 성과 · 배운 점 + 노선도 구현
     ③ 실행 화면
   기존 지하철 페이지의 내용과 이미지를 그대로 쓰고, 배치만 슬라이드 형식으로 옮겼다.
   (Figma 디자인이 없어 같은 형식으로 새로 구성)
────────────────────────────────────────────────────────────── */

const A = (name) => `/images/subway/${name}`
const BG = '#efeefe'
const ACCENT = '#6A66FF'
const GRAY = '#474747'
const DIM = 'rgba(0,0,0,0.8)'

const ROLES = [
  {
    label: '맡은 역할',
    text: '프론트엔드를 맡아 Tkinter로 대구 지하철 1, 2, 3호선 노선도를 직접 찍어서 만들었습니다. 역마다 위치를 좌표로 잡고 노선을 이어서 앱의 메인 화면을 만들었고 팀원과 함께 다듬어 완성했습니다. 발표 PPT 디자인도 맡았고 팀원과 같이 발표했습니다.',
  },
  {
    label: '성과',
    text: '9일 동안 기획부터 디자인과 개발까지 마치고 실제로 돌아가는 앱을 완성했습니다. 제가 만든 노선도는 앱의 메인 화면이 되었고 사용자는 여기서 역을 눌러 출발지와 도착지를 정한 뒤 가장 빠른 경로와 도착 시간을 확인할 수 있습니다.',
  },
  {
    label: '배운 점',
    text: 'Tkinter는 처음 써보는 도구였는데 화면 요소를 좌표로 하나하나 배치해야 해서 생각보다 손이 많이 갔습니다. 웹과 다른 환경에서 UI를 만들어 보면서 상황에 맞는 도구를 고르는 게 중요하다는 걸 배웠습니다.',
  },
]

const SCREENS = [
  { src: 'app-main.png', title: '메인', text: '노선도를 확대하고 옮겨 보면서 역을 눌러 출발지와 도착지를 정합니다' },
  { src: 'app-route.png', title: '길찾기', text: '출발지와 도착지를 정하고 즐겨찾기와 최근 검색을 볼 수 있습니다' },
  { src: 'app-result.png', title: '경로 결과', text: '가장 빠른 열차와 걸리는 시간과 환승역을 한눈에 보여줍니다' },
  { src: 'app-search.png', title: '역 검색', text: '역 이름을 두 글자 이상 입력하면 비슷한 역을 찾아줍니다' },
]

export default function SubwayDetail({ onBack }) {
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

        {/* ① 표지 */}
        <Slide label="지하철 앱 표지" bg={BG}>
          <Tx x={72} y={71} h={29} size={24} color={GRAY}>desktop app, python tkinter, team project</Tx>
          <Tx x={72} y={123} h={38} size={32} weight={700}>대구 지하철 노선도</Tx>
          <Tx x={72} y={211} h={98} size={120} weight={500} ls={0}>Python</Tx>
          <Tx x={72} y={309} h={98} size={120} weight={500} ls={0}>GUI App</Tx>
          <Tx x={72} y={493} h={51} size={34.73} font="inter">대구 지하철 노선도 데스크톱 앱</Tx>
          <Body x={72} y={583.6} w={880}>
            <p>대구 지하철 1, 2, 3호선 노선도에서 출발역과 도착역을 고르면</p>
            <p>가장 빠른 경로와 도착 시간을 알려주는 데스크톱 앱 팀 프로젝트입니다.</p>
            <p>프론트엔드를 맡아 <b>Python Tkinter로 노선도를 직접 찍어서</b> 앱의 메인 화면을</p>
            <p>만들었고 발표 PPT 디자인도 맡았습니다.</p>
          </Body>
          <img src={A('logo.png')} alt="" style={{ position: 'absolute', left: 72, top: 820, width: 240, height: 240 }} />

          <Card x={1040} y={100} w={900} h={823} pad={20}>
            <Fill src={A('map.png')} alt="대구 지하철 1, 2, 3호선 노선도" />
          </Card>
          <Card x={1700} y={540} w={300} h={549} radius={30}>
            <Fill src={A('app-main.png')} alt="앱 메인 화면" fit="cover" />
          </Card>

          <Tx x={72} y={1159} h={28} size={23.3} color={GRAY} font="pretendard">프론트엔드 · 노선도 구현 · PPT 디자인</Tx>
          <Tx x={1576} y={1028} h={29} size={24} color={DIM}>( 2025. 07. 07 - 2025. 07. 15 )</Tx>
          <Tx x={1576} y={1100} h={28} size={23.25} color={DIM} font="pretendard">Python · Tkinter · Tkinter Designer, 4인 팀</Tx>
          <Pill x={1576} y={1155} w={122} bg={ACCENT}>#Python</Pill>
          <Pill x={1706} y={1155} w={140} bg={ACCENT}>#Tkinter</Pill>
          <Pill x={1854} y={1155} w={150} bg={ACCENT}>#팀프로젝트</Pill>
        </Slide>

        {/* ② 맡은 역할 · 성과 · 배운 점 + 노선도 구현 */}
        <Slide label="지하철 앱 역할 · 노선도 구현" bg={BG}>
          <Tx x={72} y={71} h={29} size={24} color={GRAY}>desktop app, python tkinter, team project</Tx>
          {ROLES.map(({ label, text }, i) => (
            <div key={label}>
              <Tx x={72} y={185 + i * 335} h={51} size={34.73} font="inter">{label}</Tx>
              <Body x={72} y={273 + i * 335} w={880}>{text}</Body>
            </div>
          ))}

          <Card x={1040} y={150} w={900} h={823} pad={20}>
            <Fill src={A('map.png')} alt="대구 지하철 1, 2, 3호선 노선도" />
          </Card>
          <Body x={1040} y={1005} w={900}>
            <p><b>노선도 구현</b> — 1, 2, 3호선의 역 위치를 좌표로 하나하나 찍어서 Tkinter 캔버스 위에 그렸습니다. 확대·축소·이동이 되고, 역을 누르면 출발지·도착지·즐겨찾기를 정하는 팝업이 뜹니다.</p>
          </Body>
        </Slide>

        {/* ③ 실행 화면 */}
        <Slide label="지하철 앱 실행 화면" bg={BG}>
          <Tx x={72} y={71} h={29} size={24} color={GRAY}>desktop app, python tkinter, team project</Tx>
          <Tx x={72} y={123} h={38} size={32} weight={700}>실행 화면</Tx>
          {SCREENS.map(({ src, title, text }, i) => {
            const w = 415
            const x = 151 + i * (w + 40)
            return (
              <div key={title}>
                <Card x={x} y={200} w={w} h={760} radius={28}>
                  <Fill src={A(src)} alt={`${title} 화면`} fit="cover" />
                </Card>
                <Tx x={x} y={992} h={34} size={26} weight={700}>{title}</Tx>
                <Body x={x} y={1034} w={w} size={18} lh={27} color={DIM}>{text}</Body>
              </div>
            )
          })}
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
