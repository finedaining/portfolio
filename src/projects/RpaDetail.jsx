import { useEffect } from 'react'
import TopButton from '../components/TopButton'
import { Slide } from './slideKit'
import { Tx, Body, Card, Fill, Pill } from './slideParts'

/* ──────────────────────────────────────────────────────────────
   수익성 개선 자동 분석 시스템(RPA) 상세 — 다른 프로젝트와 같은 슬라이드 형식(2082×1249)
     ① 표지
     ② 맡은 역할 · 성과 · 배운 점 + 자동화 흐름
     ③ 분석 결과 · 메일 자동 발송
   기존 RPA 페이지의 내용과 이미지를 그대로 쓰고, 배치만 슬라이드 형식으로 옮겼다.
   (Figma 디자인이 없어 같은 형식으로 새로 구성)
────────────────────────────────────────────────────────────── */

const A = (name) => `/images/rpa/${name}`
const BG = '#eaf0fc'
const ACCENT = '#2563eb'
const NAVY = '#0f1f4d'
const GRAY = '#474747'
const DIM = 'rgba(0,0,0,0.8)'
const LABEL = 'rpa automation, python, excel, team project'

const ROLES = [
  {
    label: '맡은 역할',
    text: '데이터 관리를 맡아 DART API로 받아온 재무 데이터를 엑셀 표로 정리하고 분석에 맞게 가공했습니다. 매출액과 영업이익률과 영업비용률을 기업별 분기별로 비교할 수 있게 피벗 테이블과 차트로 만들었고 LG전자 2025년 데이터를 넣어 개선 전후를 비교하는 표를 만들었습니다.',
  },
  {
    label: '성과',
    text: '데이터 수집부터 가공과 시각화와 메일 발송까지 한 번에 돌아가는 자동화 흐름을 완성했습니다. LG전자와 삼성전자의 2020년부터 2024년까지 분기별 수익성을 한눈에 비교할 수 있게 만들었고 개선안을 적용하면 LG전자 영업비용률이 94.8%에서 88.6%로 줄어 절감률 6.63%라는 결과를 냈습니다.',
  },
  {
    label: '배운 점',
    text: 'API에서 받을 수 있는 데이터가 한정적이라 분석을 더 깊게 하지 못한 게 아쉬웠습니다. 피벗 테이블은 클릭으로만 처리해야 하는 부분이 많아서 RPA 반복 기능을 충분히 쓰기 어려웠고 자동화하기 좋은 작업을 고르는 눈이 중요하다는 걸 배웠습니다.',
  },
]

const STEPS = [
  { no: '01', title: '데이터 수집', text: 'Python으로 DART API에서 업종별 기업 재무 데이터를 받아 엑셀 파일로 만듭니다' },
  { no: '02', title: '데이터 가공', text: 'RPA로 표를 정리하고 영업이익률과 영업비용률 같은 지표를 계산합니다' },
  { no: '03', title: '시각화', text: '피벗 테이블과 차트로 기업별 분기별 수익성을 비교하고 개선안을 만듭니다' },
  { no: '04', title: '메일링', text: '완성된 분석 파일을 메일로 자동 발송합니다' },
]

export default function RpaDetail({ onBack }) {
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
        <Slide label="RPA 표지" bg={BG}>
          <Tx x={72} y={71} h={29} size={24} color={GRAY}>{LABEL}</Tx>
          <Tx x={72} y={123} h={38} size={32} weight={700}>RPA · 5팀</Tx>
          <Tx x={72} y={211} h={98} size={120} weight={500} ls={0}>RPA</Tx>
          <Tx x={72} y={309} h={98} size={120} weight={500} ls={0}>Automation</Tx>
          <Tx x={72} y={493} h={51} size={34.73} font="inter">수익성 개선 자동 분석 시스템</Tx>
          <Body x={72} y={583.6} w={880}>
            <p>기업 재무 데이터를 자동으로 모으고 분석해서 수익성 지표와</p>
            <p>개선안을 차트로 만들고 메일로 보내주는 RPA 팀 프로젝트입니다.</p>
            <p>데이터 관리를 맡아 <b>재무 데이터를 가공하고 피벗 테이블과 차트로</b></p>
            <p>시각화했습니다.</p>
          </Body>

          <Card x={1040} y={100} w={960} h={458} pad={14}>
            <Fill src={A('data-table.jpg')} alt="재무 데이터 표" />
          </Card>
          <Card x={1040} y={590} w={960} h={368} pad={14}>
            <Fill src={A('chart-compare.png')} alt="LG전자와 삼성전자 수익성 비교 차트" />
          </Card>

          <Tx x={72} y={1159} h={28} size={23.3} color={GRAY} font="pretendard">데이터 관리 · 시각화</Tx>
          <Tx x={1576} y={1028} h={29} size={24} color={DIM}>( 2025. 08. 18 - 2025. 08. 26 )</Tx>
          <Tx x={1576} y={1100} h={28} size={23.25} color={DIM} font="pretendard">Brity RPA · Python · Excel, 3인 팀</Tx>
          <Pill x={1576} y={1155} w={122} bg={ACCENT}>#RPA</Pill>
          <Pill x={1706} y={1155} w={140} bg={ACCENT}>#자동화</Pill>
          <Pill x={1854} y={1155} w={150} bg={ACCENT}>#재무분석</Pill>
        </Slide>

        {/* ② 맡은 역할 · 성과 · 배운 점 + 자동화 흐름 */}
        <Slide label="RPA 역할 · 자동화 흐름" bg={BG}>
          <Tx x={72} y={71} h={29} size={24} color={GRAY}>{LABEL}</Tx>
          {ROLES.map(({ label, text }, i) => (
            <div key={label}>
              <Tx x={72} y={185 + i * 335} h={51} size={34.73} font="inter">{label}</Tx>
              <Body x={72} y={273 + i * 335} w={880}>{text}</Body>
            </div>
          ))}

          <Tx x={1040} y={150} h={51} size={34.73} font="inter">자동화 흐름</Tx>
          {STEPS.map(({ no, title, text }, i) => {
            const x = 1040 + (i % 2) * 485
            const y = 240 + Math.floor(i / 2) * 330
            return (
              <Card key={no} x={x} y={y} w={455} h={300} pad={34} radius={24}>
                <p className="sk__sf" style={{ margin: 0, fontSize: 24, fontWeight: 700, color: ACCENT, lineHeight: '30px' }}>{no}</p>
                <p style={{ margin: '14px 0 0', fontSize: 30, fontWeight: 700, color: NAVY, lineHeight: '38px', letterSpacing: -0.12 }}>{title}</p>
                <p style={{ margin: '16px 0 0', fontSize: 20, color: '#4b5568', lineHeight: '30px', wordBreak: 'keep-all' }}>{text}</p>
              </Card>
            )
          })}
          <Tx x={1040} y={900} h={28} size={18} color={DIM} font="pretendard">DART API → Excel → 피벗 테이블 · 차트 → 메일 발송</Tx>
        </Slide>

        {/* ③ 분석 결과 · 메일 자동 발송 */}
        <Slide label="RPA 분석 결과 · 메일 발송" bg={BG}>
          <Tx x={72} y={71} h={29} size={24} color={GRAY}>{LABEL}</Tx>
          <Tx x={72} y={123} h={38} size={32} weight={700}>분석 결과</Tx>

          <Card x={72} y={200} w={1000} h={384} pad={12}>
            <Fill src={A('chart-compare.png')} alt="매출액 영업이익률 영업비용률 비교 차트" />
          </Card>
          <Tx x={72} y={600} h={28} size={18} color={DIM} font="pretendard">LG전자와 삼성전자의 매출액과 영업이익률과 영업비용률 비교</Tx>

          <Card x={72} y={660} w={1000} h={421} pad={12}>
            <Fill src={A('chart-improve.png')} alt="LG전자 영업비용률 개선 전후 차트" />
          </Card>
          <Tx x={72} y={1097} h={28} size={18} color={DIM} font="pretendard">LG전자 영업비용률 개선 전후</Tx>

          <Card x={1140} y={200} w={870} h={190} radius={24} bg={ACCENT} style={{ padding: '30px 40px' }}>
            <p className="sk__sf" style={{ margin: 0, fontSize: 84, fontWeight: 700, color: '#fff', lineHeight: '96px', letterSpacing: -2 }}>6.63%</p>
            <p style={{ margin: '4px 0 0', fontSize: 22, color: 'rgba(255,255,255,0.9)', lineHeight: '30px' }}>영업비용률 절감률 (94.8% → 88.6%)</p>
          </Card>

          <Card x={1140} y={420} w={870} h={190} pad={12}>
            <Fill src={A('table-final.png')} alt="최종 개선안 표" />
          </Card>
          <Tx x={1140} y={626} h={28} size={18} color={DIM} font="pretendard">최종 개선안 표</Tx>

          <Card x={1580} y={680} w={430} h={460} pad={12}>
            <Fill src={A('mail.png')} alt="분석 결과 메일 자동 발송 화면" />
          </Card>
          <Tx x={1140} y={690} h={38} size={30} weight={700} color={NAVY}>메일 자동 발송</Tx>
          <Body x={1140} y={745} w={400} size={19} lh={29} color={DIM}>
            받는 사람과 제목과 내용을 입력하면 분석이 끝난 엑셀 파일을 첨부해서 메일로 자동으로 보내줍니다. 데이터 수집부터 보고까지 사람이 따로 손대지 않아도 한 번에 끝나도록 만들었습니다.
          </Body>
        </Slide>

      </div>

      <TopButton />
    </div>
  )
}
