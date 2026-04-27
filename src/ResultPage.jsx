import { useState, useMemo, useEffect, useRef } from 'react'
import './ResultPage.css'

/* ── Scoring map ─────────────────────────────────────────────── */
const SCORE_MAP = {
  '1-A': ['C'],  '1-B': ['B'],
  '2-B': ['A'],  '2-C': ['A','C'],  '2-D': ['A'],
  '4-A': ['E'],  '4-B': ['D'],      '4-C': ['E'],
  '5-B': ['D'],  '5-C': ['D'],
  '7-B': ['A'],  '7-C': ['D'],
  '8-B': ['B'],  '8-C': ['D'],
  '9-B': ['C'],  '9-C': ['C'],
  '10-A': ['A'], '10-B': ['A'],
  '12-A': ['E'], '12-C': ['E'],
  '13-A': ['C'], '13-C': ['A'], '13-D': ['B','E'],
  '14-C': ['C'], '14-D': ['D'],
  '15-B': ['E'], '15-D': ['E'],
  '16-A': ['C'], '16-B': ['A'], '16-C': ['C'], '16-D': ['C'],
  '17-A': ['E'], '17-D': ['B'],
  '18-A': ['B'], '18-B': ['D'], '18-D': ['B'],
  '19-A': ['C'], '19-B': ['C'],
  '20-A': ['B','E'], '20-C': ['A'], '20-D': ['C'],
}

/* ── Type data — design-system signature colors ──────────────── */
const TYPES = {
  A: {
    code: 'A',
    color: '#E85D75',
    name: '감각 회복자',
    nameEn: 'The Sensory Restorer',
    keyword: '빛 · 향기 · 소재',
    quote: '빛·향기·소리·소재의 질감이\n공간 선택의 1순위인 당신.',
    description:
      '빛·향기·소리·소재의 질감이 공간 선택의 1순위인 당신. 이 감각들이 조화롭게 설계된 공간에서만 진정한 회복을 경험합니다. 단 하나의 감각이 불쾌해도 공간 전체 인상이 무너지는, 섬세하고 예민한 감각의 소유자입니다.',
    styleTitle: '바이오필릭 + 재팬디',
    styleDesc:
      '자연 소재(나무·린넨·세라믹)와 절제된 색감, 확산형 조명, 향기 레이어링이 당신의 이상적인 공간입니다.',
    styleTags: ['바이오필릭', '재팬디', '자연 소재', '확산 조명', '향기 설계'],
    tips: [
      { num: '01', title: '조명은 간접·확산으로',     body: '색온도 2700~3000K의 따뜻한 빛이 부교감신경을 자극합니다. 직접 조명보다 확산형 조명으로 공간을 채우세요.' },
      { num: '02', title: '소재를 의도적으로 선택하라', body: '손이 닿는 모든 면 — 테이블 상판, 커튼 원단, 러그의 파일 높이까지 — 의 소재를 의도적으로 선택하세요.' },
      { num: '03', title: '공간마다 향기를 다르게',     body: '거실·침실·욕실이 각기 다른 향을 가질 때 공간 전환이 의례가 됩니다. 향기는 당신만의 공간 전환 신호입니다.' },
      { num: '04', title: '패브릭으로 흡음하라',        body: '러그·커튼·패브릭 가구로 흡음하세요. 소리의 반향을 줄이면 공간이 부드럽고 아늑해집니다.' },
    ],
  },
  B: {
    code: 'B',
    color: '#4A4A4A',
    name: '명료한 미니멀리스트',
    nameEn: 'The Clarity Minimalist',
    keyword: '비움 · 질서 · 정돈',
    quote: '공간이 비어있을수록\n마음이 채워지는 당신.',
    description:
      '공간이 비어있을수록 마음이 채워지는 당신. 시각적 노이즈가 심리적 부담으로 직결됩니다. 정리정돈이 취미가 아닌 생존 전략인 유형으로, 성실성(Conscientiousness) 높은 성격 특성과 강하게 연관됩니다.',
    styleTitle: '미니멀리즘 + 재팬디',
    styleDesc:
      '화이트·베이지·그레이 계열 팔레트, 빌트인 수납, 노출된 표면의 최소화가 당신에게 어울리는 공간입니다.',
    styleTags: ['미니멀리즘', '재팬디', '빌트인 수납', '뉴트럴 팔레트', '비움의 미학'],
    tips: [
      { num: '01', title: '선택받은 것만 눈에 보이게', body: '매일 사용하지 않는 것은 반드시 닫힌 수납 안으로. 눈에 보이는 것은 선택받은 것만이라는 원칙을 지키세요.' },
      { num: '02', title: '색을 세 가지로 제한하라',   body: '벽·바닥·가구가 같은 톤 계열일 때 공간이 확장됩니다. 색의 수를 3가지로 제한하는 것만으로 공간이 넓어집니다.' },
      { num: '03', title: '가구의 다리를 드러내라',     body: '공간 하부가 보이는 구조가 시각적 가벼움과 공간감을 만듭니다. 다리 있는 가구로 바닥을 개방하세요.' },
      { num: '04', title: '침실은 절대 미니멀로',       body: '수면 전후 시각 자극이 가장 직접적으로 수면 질과 연결됩니다. 침실만큼은 미니멀을 절대 지키세요.' },
    ],
  },
  C: {
    code: 'C',
    color: '#2EC4B6',
    name: '자연 회복자',
    nameEn: 'The Biophilic Dweller',
    keyword: '자연 · 빛 · 생명',
    quote: '자연 요소가 충분할 때\n비로소 이완이 시작되는 당신.',
    description:
      '자연광·식물·외부 조망·자연 소재 중 어느 것이든 자연 요소가 충분할 때 비로소 이완이 시작되는 당신. 자연 요소가 없는 공간에서는 지속적인 미세 긴장이 유지됩니다. 몸이 먼저 자연을 감지합니다.',
    styleTitle: '바이오필릭 디자인',
    styleDesc:
      '대형 창과 실내 정원, 나무와 돌 소재, 자연 채광 최대화가 당신의 공간 언어입니다.',
    styleTags: ['바이오필릭', '실내 정원', '자연 채광', '자연 소재', '외부 조망'],
    tips: [
      { num: '01', title: '창의 방향이 최우선',         body: '남향·동향이 자연광과 자연 기상 리듬을 동시에 제공합니다. 공간 선택 시 창의 방향을 최우선 조건으로 삼으세요.' },
      { num: '02', title: '살 수 있는 식물을 선택하라', body: '죽어가는 식물이 주는 스트레스는 없는 것보다 나쁠 수 있습니다. 관리 가능한 식물부터 시작하세요.' },
      { num: '03', title: '촉각에 투자하라',             body: '린넨 커튼, 나무 바닥, 세라믹 오브제 — 자연 소재는 보는 것보다 만지는 것에서 회복이 시작됩니다.' },
      { num: '04', title: '자연 요소는 20% 이하로',     body: '자연 요소는 전체 공간의 15~20%를 넘지 않도록 하세요. 과잉 자연 요소는 오히려 감각 과부하를 유발합니다.' },
    ],
  },
  D: {
    code: 'D',
    color: '#E8843C',
    name: '경험 큐레이터',
    nameEn: 'The Experience Curator',
    keyword: '이야기 · 편집 · 큐레이션',
    quote: '의도와 이야기가 있는 공간에서\n지적 쾌감을 느끼는 당신.',
    description:
      '공간을 하나의 편집된 세계관으로 소비하고 창조하는 당신. 의도와 이야기가 있는 공간에서 지적 쾌감을 느끼며, 개방성(Openness) 성격 특성이 높아 절충적·비선형적 공간 구성을 자연스럽게 선호합니다.',
    styleTitle: '맥시멀리즘 + 절충주의',
    styleDesc:
      '다양한 시대·스타일이 공존하되 색감 혹은 소재로 통일성을 만드는 방식이 당신의 공간 문법입니다.',
    styleTags: ['맥시멀리즘', '절충주의', '이야기 있는 오브제', '어스 톤', '큐레이션'],
    tips: [
      { num: '01', title: '이야기 있는 것만 들여라', body: '어디서 왔는지 말할 수 있는 오브제만 공간에 남기세요. 이야기 없는 물건이 공간의 밀도를 낮춥니다.' },
      { num: '02', title: '혼란을 막는 원칙 하나',   body: '색(어스 톤), 소재(자연 소재), 또는 높이(낮은 가구 라인) 중 통일 원칙 하나가 절충주의 공간을 완성합니다.' },
      { num: '03', title: '공간을 주기적으로 편집하라', body: '같은 소품도 위치와 조합이 바뀌면 새로운 공간이 됩니다. 공간은 완성이 아닌 진화입니다.' },
      { num: '04', title: '\'쉬는 면\'을 만들어라',   body: '아무것도 없는 벽 하나, 빈 선반 하나가 나머지 큐레이션을 돋보이게 합니다. 여백이 큐레이션의 완성입니다.' },
    ],
  },
  E: {
    code: 'E',
    color: '#27397D',
    name: '기능 분리 설계자',
    nameEn: 'The Functional Planner',
    keyword: '구조 · 동선 · 분리',
    quote: '공간의 기능적 명료함이\n심리적 안정의 기반인 당신.',
    description:
      '공간의 기능적 명료함이 심리적 안정의 기반인 당신. 일·휴식·사교 공간이 명확히 구분되어야 각 모드에서 완전히 몰입할 수 있습니다. 동선의 직관성, 수납의 논리성이 미학보다 우선합니다.',
    styleTitle: '모던 미니멀 + 스칸디나비안',
    styleDesc:
      '기능별 존(zone) 구획과 충분한 빌트인 수납, 동선 최적화, 뉴트럴 컬러가 당신의 공간 DNA입니다.',
    styleTags: ['모던 미니멀', '스칸디나비안', '존 구획', '동선 최적화', '기능 우선'],
    tips: [
      { num: '01', title: '벽 없이도 존을 만들어라',     body: '러그·조명·파티션으로 심리적 존(zone)을 만드세요. 물리적 벽이 없어도 원룸에서 공간 분리는 가능합니다.' },
      { num: '02', title: '책상은 침대에서 안 보이게',   body: '잠자리에서 업무 공간이 시야에 들어오면 수면 전 각성이 유지됩니다. 배치만으로도 수면의 질이 달라집니다.' },
      { num: '03', title: '수납은 빈도와 위치를 맞춰라', body: '매일 쓰는 것은 손높이, 가끔 쓰는 것은 위아래로. 사용 빈도와 수납 위치가 일치할 때 공간이 유지됩니다.' },
      { num: '04', title: '현관을 전환 의례의 공간으로', body: '현관이 외부-내부 모드 전환의 물리적 경계가 될 때 심리적 전환이 더 빠르게 이루어집니다.' },
    ],
  },
}

const COMBOS = {
  'A-C': '재팬디 바이오필릭 — 자연 소재와 감각이 가득한 유기적 공간',
  'C-A': '재팬디 바이오필릭 — 자연 소재와 감각이 가득한 유기적 공간',
  'B-E': '존 구획 미니멀리즘 — 극도로 정돈된 기능 공간',
  'E-B': '존 구획 미니멀리즘 — 극도로 정돈된 기능 공간',
  'C-D': '보태니컬 절충주의 — 자연과 이야기가 공존하는 공간',
  'D-C': '보태니컬 절충주의 — 자연과 이야기가 공존하는 공간',
  'A-B': '럭셔리 미니멀 — 감각적이지만 절제된 공간',
  'B-A': '럭셔리 미니멀 — 감각적이지만 절제된 공간',
  'D-E': '에디토리얼 모던 — 큐레이션되었으나 기능적인 공간',
  'E-D': '에디토리얼 모던 — 큐레이션되었으나 기능적인 공간',
}

const TYPE_ORDER = ['A', 'B', 'C', 'D', 'E']

/* ── Calculation ─────────────────────────────────────────────── */
function calculateResult(answers) {
  const scores = { A: 0, B: 0, C: 0, D: 0, E: 0 }
  answers.forEach(({ qId, key }) => {
    ;(SCORE_MAP[`${qId}-${key}`] || []).forEach((t) => { scores[t]++ })
  })
  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1])
  const primary   = sorted[0][0]
  const secondary = sorted[1][1] > 0 ? sorted[1][0] : null
  const comboLabel = secondary ? (COMBOS[`${primary}-${secondary}`] || null) : null
  return { scores, primary, secondary, comboLabel, maxScore: Math.max(sorted[0][1], 1) }
}

/* ── ResultPage ──────────────────────────────────────────────── */
export default function ResultPage({ answers, onRestart, onHome }) {
  const [barsVisible, setBarsVisible] = useState(false)
  const [copied, setCopied]           = useState(false)
  const pageRef = useRef(null)

  const { scores, primary, secondary, comboLabel, maxScore } = useMemo(
    () => calculateResult(answers),
    [answers]
  )
  const typeData     = TYPES[primary]
  const secondaryData = secondary ? TYPES[secondary] : null

  useEffect(() => {
    window.scrollTo(0, 0)
    const t = setTimeout(() => setBarsVisible(true), 650)
    return () => clearTimeout(t)
  }, [])

  /* scroll-reveal: adds .visible (matches index.css .reveal.visible) */
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target) }
      }),
      { threshold: 0.08 }
    )
    pageRef.current?.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  async function handleShare() {
    const text =
      `나의 공간 취향 유형: ${typeData.name} (TYPE ${typeData.code})\n` +
      `${typeData.nameEn}\n\n` +
      `키워드: ${typeData.keyword}\n` +
      `추천 스타일: ${typeData.styleTitle}\n\n` +
      `#SpaceTasteFinder #공간취향테스트`

    if (navigator.share) {
      try { await navigator.share({ text, title: 'Deep Dive Club by Jenna Kim 결과' }); return }
      catch {}
    }
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {}
  }

  return (
    <div className="rp" ref={pageRef} style={{ '--tc': typeData.color }}>

      {/* ── Sticky Nav ──────────────────────────────────────── */}
      <nav className="rp-nav">
        <button className="rp-nav__back" onClick={onHome}>← 홈</button>
        <span className="rp-nav__logo">Deep Dive Club</span>
        <button className="rp-nav__share" onClick={handleShare}>
          {copied ? '복사됨 ✓' : '결과 공유 ↗'}
        </button>
      </nav>

      {/* ── Hero — Navy fullscreen ───────────────────────────── */}
      <section className="rp-hero">
        {/* Neon green halftone dot grid */}
        <div className="rp-hero__dots" aria-hidden="true" />

        {/* Halftone object collage — scattered across hero */}
        <div className="rp-obj rp-obj--1" aria-hidden="true" />  {/* tall lamp */}
        <div className="rp-obj rp-obj--2" aria-hidden="true" />  {/* wide sofa */}
        <div className="rp-obj rp-obj--3" aria-hidden="true" />  {/* circle vase */}
        <div className="rp-obj rp-obj--4" aria-hidden="true" />  {/* stool */}
        <div className="rp-obj rp-obj--5" aria-hidden="true" />  {/* bookshelf */}

        {/* Ghost watermark type code */}
        <span className="rp-hero__ghost" aria-hidden="true">{typeData.code}</span>

        <div className="rp-hero__inner container">
          <div className="rp-hero__top">
            <span className="rp-hero__eyebrow">당신의 공간 유형</span>
            <span className="rp-hero__badge">TYPE {typeData.code}</span>
          </div>

          <div className="rp-hero__rule" aria-hidden="true" />

          <h1 className="rp-hero__name">{typeData.name}</h1>
          <p className="rp-hero__en">{typeData.nameEn}</p>

          <div className="rp-hero__kws">
            {typeData.keyword.split(' · ').map((kw, i) => (
              <span key={i} className="rp-hero__kw">{kw}</span>
            ))}
          </div>
        </div>

        <div className="rp-hero__scroll" aria-hidden="true">
          <span>↓</span>
        </div>
      </section>

      {/* ── Quote ───────────────────────────────────────────── */}
      <section className="rp-section rp-section--quote">
        <div className="container">
          <blockquote className="rp-quote reveal">
            {typeData.quote.split('\n').map((line, i) => (
              <span key={i}>{line}{i === 0 && <br />}</span>
            ))}
          </blockquote>
        </div>
        {/* Page-body halftone objects using type color */}
        <div className="rp-body-obj rp-body-obj--a" aria-hidden="true" />
        <div className="rp-body-obj rp-body-obj--b" aria-hidden="true" />
      </section>

      {/* ── Description + Style ─────────────────────────────── */}
      <section className="rp-section rp-section--alt">
        <div className="container rp-mid-grid">

          <div className="rp-desc-col reveal">
            <p className="rp-eyebrow">당신에 대하여</p>
            <p className="rp-desc">{typeData.description}</p>
          </div>

          <div className="rp-style-col reveal" style={{ transitionDelay: '0.1s' }}>
            <p className="rp-eyebrow">추천 공간 스타일</p>
            <h3 className="rp-style-title">{typeData.styleTitle}</h3>
            <p className="rp-style-desc">{typeData.styleDesc}</p>
            <div className="rp-tags">
              {typeData.styleTags.map((tag) => (
                <span key={tag} className="rp-tag">{tag}</span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* ── Score breakdown ─────────────────────────────────── */}
      <section className="rp-section">
        <div className="container">
          <p className="rp-eyebrow reveal">공간 취향 분석</p>
          <div className="rp-scores">
            {TYPE_ORDER.map((code, i) => {
              const score     = scores[code]
              const isPrimary = code === primary
              const pct       = (score / maxScore) * 100
              return (
                <div
                  key={code}
                  className={`rp-score-row reveal${isPrimary ? ' is-primary' : ''}`}
                  style={{ transitionDelay: `${i * 0.08}s` }}
                >
                  <span className="rp-score-code">{code}</span>
                  <span className="rp-score-name">{TYPES[code].name}</span>
                  <div className="rp-score-track">
                    <div
                      className="rp-score-fill"
                      style={{
                        width: barsVisible ? `${pct}%` : '0%',
                        transitionDelay: `${i * 0.12}s`,
                      }}
                    />
                  </div>
                  <span className="rp-score-num">{score}pt</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── Tips ────────────────────────────────────────────── */}
      <section className="rp-section rp-section--alt rp-section--tips">
        <div className="rp-body-obj rp-body-obj--c" aria-hidden="true" />
        <div className="container">
          <p className="rp-eyebrow reveal">공간 설계 팁</p>
          <div className="rp-tips">
            {typeData.tips.map((tip, i) => (
              <div
                key={i}
                className="rp-tip reveal"
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <span className="rp-tip__num">{tip.num}</span>
                <div className="rp-tip__body">
                  <h4 className="rp-tip__title">{tip.title}</h4>
                  <p className="rp-tip__text">{tip.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Combination (secondary type) ────────────────────── */}
      {secondaryData && (
        <section className="rp-section">
          <div className="container">
            <p className="rp-eyebrow reveal">나의 공간 언어 조합</p>
            <div className="rp-combo reveal">
              <div className="rp-combo__badges">
                <span
                  className="rp-combo__badge"
                  style={{ background: typeData.color }}
                >
                  {primary}
                </span>
                <span className="rp-combo__plus">+</span>
                <span
                  className="rp-combo__badge"
                  style={{ background: secondaryData.color }}
                >
                  {secondary}
                </span>
              </div>
              <p className="rp-combo__label">
                {comboLabel || `${typeData.name}과 ${secondaryData.name}의 복합 취향`}
              </p>
              <p className="rp-combo__note">
                하나의 유형이 아닌 두 가지가 겹치는 것이 더 정확한 당신의 공간 언어입니다.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ─────────────────────────────────────────────── */}
      <section className="rp-cta">
        <div className="container rp-cta__inner">
          <button className="rp-cta__share" onClick={handleShare}>
            {copied ? '클립보드에 복사되었습니다 ✓' : '결과 공유하기 ↗'}
          </button>
          <button className="rp-cta__restart" onClick={onRestart}>
            테스트 다시하기
          </button>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────── */}
      <footer className="rp-footer">
        <div className="container rp-footer__inner">
          <span>Deep Dive Club by Jenna Kim</span>
          <span>Neuroarchitecture · Biophilic Design · Bitner Servicescape · Kaplan ART</span>
          <span>2026</span>
        </div>
      </footer>

    </div>
  )
}
