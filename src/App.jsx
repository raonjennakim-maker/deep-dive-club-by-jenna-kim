import { useState, useEffect, useRef } from 'react'
import QuizPage from './QuizPage'
import ResultPage from './ResultPage'
import './App.css'

/* ── 5가지 유형 데이터 (디자인 시스템 시그니처 컬러 적용) ──────────── */
const TYPES = [
  {
    code: 'A',
    name: '감각 회복자',
    nameEn: 'Sensory Restorer',
    color: '#E85D75',
    styleName: 'Japandi',
    keywords: ['자연광·향기·소재 민감형', '다감각 통합 공간 선호', '감각이 회복의 출발점'],
    desc: '빛·향기·소리·소재의 질감이 공간 선택의 1순위. 단 하나의 감각이 불쾌해도 공간 전체 인상이 무너진다.',
  },
  {
    code: 'B',
    name: '명료한 미니멀리스트',
    nameEn: 'Clarity Minimalist',
    color: '#4A4A4A',
    styleName: 'Minimalist',
    keywords: ['시각 노이즈에 즉각 반응', '비움이 곧 채움', '정돈이 생존 전략'],
    desc: '공간이 비워질수록 마음이 채워지는 유형. 시각적 노이즈가 심리적 부담으로 직결된다.',
  },
  {
    code: 'C',
    name: '자연 회복자',
    nameEn: 'Biophilic Dweller',
    color: '#2EC4B6',
    styleName: 'Biophilic',
    keywords: ['자연 없으면 미세 긴장 지속', '채광·식물·조망 우선', '자연 소재로 회복'],
    desc: '자연 요소가 충분할 때 비로소 이완이 시작된다. 자연 없는 공간에서 지속적인 미세 긴장이 유지된다.',
  },
  {
    code: 'D',
    name: '경험 큐레이터',
    nameEn: 'Experience Curator',
    color: '#E8843C',
    styleName: 'Eclectic',
    keywords: ['공간을 편집물로 소비', '이야기 있는 오브제 선호', '개방성 높은 취향형'],
    desc: '공간을 하나의 편집된 세계관으로 소비하고 창조하는 유형. 의도와 이야기가 있는 공간에서 지적 쾌감을 느낀다.',
  },
  {
    code: 'E',
    name: '기능 분리 설계자',
    nameEn: 'Functional Planner',
    color: '#27397D',
    styleName: 'Scandinavian',
    keywords: ['기능 명료함이 최우선', '일·휴식 공간 분리 필요', '동선 직관성이 미학'],
    desc: '공간의 기능적 명료함이 심리적 안정의 기반. 동선의 직관성, 수납의 논리성이 미학보다 우선한다.',
  },
]

/* ── App ─────────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState('landing')
  const [quizAnswers, setQuizAnswers] = useState(null)
  const [navScrolled, setNavScrolled] = useState(false)
  const heroRef = useRef(null)

  /* Nav 스크롤 감지 */
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Scroll Reveal — IntersectionObserver */
  useEffect(() => {
    if (page !== 'landing') return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [page])

  /* ── 퀴즈 / 결과 페이지 라우팅 ─────────────────────────────── */
  if (page === 'quiz') {
    return (
      <QuizPage
        onComplete={(answers) => { setQuizAnswers(answers); setPage('result') }}
        onBack={() => setPage('landing')}
      />
    )
  }
  if (page === 'result') {
    return (
      <ResultPage
        answers={quizAnswers || []}
        onRestart={() => { setQuizAnswers(null); setPage('quiz') }}
        onHome={() => setPage('landing')}
      />
    )
  }

  /* ── 랜딩 페이지 ────────────────────────────────────────────── */
  return (
    <div className="landing-page">

      {/* ░░ NAV ░░ */}
      <nav className={`lp-nav${navScrolled ? ' lp-nav--scrolled' : ''}`}>
        <div className="lp-nav__logo">
          Deep Dive<span> Club</span>
        </div>
        <ul className="lp-nav__menu">
          <li><button className="lp-nav__item" onClick={() => setPage('quiz')}>Quiz</button></li>
          <li><button className="lp-nav__item">유형 보기</button></li>
          <li><button className="lp-nav__item">About</button></li>
        </ul>
        <button className="lp-nav__cta" onClick={() => setPage('quiz')}>
          테스트 시작하기
        </button>
      </nav>

      {/* ░░ HERO — 2컬럼 split ░░ */}
      <section className="lp-hero" ref={heroRef}>

        {/* 좌측 — 네이비 블록 */}
        <div className="lp-hero__left">
          <span className="lp-hero__ghost" aria-hidden="true">SPACE</span>

          <p className="lp-hero__tag">
            <span className="lp-hero__tag-rule" />
            2026 Edition · 공간 취향 심리테스트
          </p>

          <h1 className="lp-hero__title">
            공간이<br />
            <em>말을 건다</em>
          </h1>

          <p className="lp-hero__desc">
            20개의 질문으로 당신이 본능적으로 끌리는 공간의 언어를 찾아냅니다.
            상업 공간과 주거 공간, 두 개의 시선으로 당신만의 유형을 진단합니다.
          </p>

          <div className="lp-hero__actions">
            <button className="lp-hero__cta" onClick={() => setPage('quiz')}>
              <span>테스트 시작하기</span>
              <span className="lp-hero__cta-arrow">→</span>
            </button>
            <button className="lp-hero__ghost-link">유형 먼저 보기</button>
          </div>
        </div>

        {/* 우측 — 하프톤 오브제 비주얼 */}
        <div className="lp-hero__right">
          {/* CSS 하프톤 dot 패턴 레이어 */}
          <div className="lp-hero__halftone" aria-hidden="true" />

          {/* SVG 오브제 콜라주 */}
          <div className="lp-hero__objects" aria-hidden="true">
            {/* 의자 */}
            <div className="hero-obj hero-obj--chair">
              <svg viewBox="0 0 120 140" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="10" y="58" width="100" height="10" fill="#27397D"/>
                <rect x="10" y="68" width="14" height="56" fill="#27397D"/>
                <rect x="96" y="68" width="14" height="56" fill="#27397D"/>
                <rect x="10" y="26" width="100" height="34" fill="#27397D"/>
                <rect x="10" y="18" width="10" height="42" fill="#27397D"/>
                <rect x="100" y="18" width="10" height="42" fill="#27397D"/>
              </svg>
            </div>
            {/* 플로어 램프 */}
            <div className="hero-obj hero-obj--lamp">
              <svg viewBox="0 0 80 180" fill="none" xmlns="http://www.w3.org/2000/svg">
                <polygon points="40,8 72,82 8,82" fill="#3BF93A"/>
                <rect x="36" y="82" width="8" height="76" fill="#27397D"/>
                <ellipse cx="40" cy="162" rx="28" ry="8" fill="#27397D"/>
              </svg>
            </div>
            {/* 화병 */}
            <div className="hero-obj hero-obj--vase">
              <svg viewBox="0 0 80 120" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M30 10 Q18 42 16 72 Q14 104 40 112 Q66 104 64 72 Q62 42 50 10 Z" fill="#27397D"/>
                <rect x="26" y="4" width="28" height="10" fill="#27397D"/>
              </svg>
            </div>
            {/* 식물 */}
            <div className="hero-obj hero-obj--plant">
              <svg viewBox="0 0 90 130" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="28" y="92" width="34" height="34" fill="#27397D"/>
                <ellipse cx="45" cy="66" rx="30" ry="36" fill="#2EC4B6"/>
                <path d="M45 66 Q28 46 12 58" stroke="#27397D" strokeWidth="3.5" fill="none"/>
                <path d="M45 66 Q62 46 78 58" stroke="#27397D" strokeWidth="3.5" fill="none"/>
                <path d="M45 66 Q40 88 34 96" stroke="#27397D" strokeWidth="3" fill="none"/>
              </svg>
            </div>
          </div>

          {/* 스탯 밴드 */}
          <div className="lp-hero__stat-band">
            <div className="lp-hero__stat">
              <span className="lp-hero__stat-num">20</span>
              <span className="lp-hero__stat-label">Questions</span>
            </div>
            <div className="lp-hero__stat">
              <span className="lp-hero__stat-num">5</span>
              <span className="lp-hero__stat-label">Types</span>
            </div>
            <div className="lp-hero__stat">
              <span className="lp-hero__stat-num">~8분</span>
              <span className="lp-hero__stat-label">Avg. Time</span>
            </div>
          </div>

          {/* 스크롤 인디케이터 */}
          <div className="lp-hero__scroll-indicator">
            <span className="lp-hero__scroll-line" />
            <span className="lp-hero__scroll-label">Scroll</span>
          </div>
        </div>
      </section>

      {/* ░░ TICKER ░░ */}
      <div className="lp-ticker" aria-hidden="true">
        <div className="lp-ticker__track">
          {[...Array(2)].flatMap((_, gi) =>
            ['공간 취향 심리테스트', 'Deep Dive Club by Jenna Kim', '20개의 질문 · 5가지 유형', '상업 공간 · 주거 공간', '당신의 공간 언어를 발견하세요'].map((t, i) => (
              <span key={`${gi}-${i}`} className="lp-ticker__item">
                <span className="lp-ticker__dot" />
                {t}
              </span>
            ))
          )}
        </div>
      </div>

      {/* ░░ INTRO ░░ */}
      <section className="lp-intro">
        <div className="container">
          <div className="lp-intro__grid">
            <div className="lp-intro__left">
              <p className="lp-eyebrow reveal">공간 취향이란?</p>
              <h2 className="lp-intro__heading reveal">
                우리는 공간에서<br />
                <em>회복하고, 사유하고,</em><br />
                연결된다
              </h2>
              <p className="lp-intro__body reveal">
                공간심리학 연구에 따르면, 자연광·소음·온도·소재 같은 물리적 조건이
                정신건강과 생산성에 직접적인 영향을 미칩니다. 어떤 공간에서 당신이
                가장 편안하고 회복되는지를 아는 것은, 일상을 설계하는 가장 구체적인 방법입니다.
              </p>
              <blockquote className="lp-intro__quote reveal">
                "좋은 건축은 사용자를 그 자신으로 돌아오게 한다."
                <cite>— Juhani Pallasmaa, 『눈의 피부』</cite>
              </blockquote>
            </div>
            <div className="lp-intro__stats">
              {[
                { num: '+15%', title: '자연광과 기분의 상관관계', desc: '자연광에 노출된 환경에서 기분이 최대 15%, 생산성이 25% 향상 (ASID, 2023)' },
                { num: '60dB', title: '집중력 최적 소음 레벨', desc: '60~70dB 앰비언트 소음이 창의적 사고와 집중력을 가장 높인다' },
                { num: '20%', title: '바이오필릭 디자인 최적 비율', desc: '자연 요소가 공간의 약 20%일 때 회복 효과가 가장 높다', accent: true },
              ].map((s) => (
                <div key={s.num} className={`lp-stat-card reveal${s.accent ? ' lp-stat-card--accent' : ''}`}>
                  <span className="lp-stat-card__num">{s.num}</span>
                  <p className="lp-stat-card__title">{s.title}</p>
                  <p className="lp-stat-card__desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ░░ TYPE SHOWCASE ░░ */}
      <section className="lp-types">
        <div className="container">
          <div className="lp-section-header">
            <div>
              <p className="lp-eyebrow reveal">5 Types</p>
              <h2 className="lp-section-title reveal">
                당신은 어떤<br /><em>공간 유형</em>인가요?
              </h2>
            </div>
            <button className="lp-section-link reveal" onClick={() => setPage('quiz')}>
              테스트로 확인하기 →
            </button>
          </div>

          <div className="lp-type-grid">
            {TYPES.map((t, i) => (
              <article
                key={t.code}
                className="lp-type-card reveal"
                style={{ '--tc': t.color, transitionDelay: `${i * 0.07}s` }}
              >
                <div className="lp-type-card__halftone" aria-hidden="true" />
                <div className="lp-type-card__letter">{t.code}</div>
                <p className="lp-type-card__name-kr">{t.name}</p>
                <p className="lp-type-card__name-en">{t.nameEn}</p>
                <div className="lp-type-card__rule" />
                <p className="lp-type-card__desc">{t.desc}</p>
                <ul className="lp-type-card__keywords">
                  {t.keywords.map((kw) => (
                    <li key={kw} className="lp-type-card__kw">
                      <span className="lp-type-card__kw-dot" />
                      {kw}
                    </li>
                  ))}
                </ul>
                <span className="lp-type-card__style-tag">{t.styleName}</span>
                <div className="lp-type-card__bar" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ░░ HOW IT WORKS ░░ */}
      <section className="lp-how">
        <div className="container">
          <div className="lp-section-header">
            <div>
              <p className="lp-eyebrow reveal">How It Works</p>
              <h2 className="lp-section-title reveal">
                단 3단계로<br /><em>당신의 공간 언어</em>를 찾아냅니다
              </h2>
            </div>
          </div>
          <div className="lp-how__steps">
            {[
              { num: '01', icon: '🏙️', sub: 'PART 1 · Q 1 – 10', title: '상업 공간 취향 탐색', desc: '카페·서점·미술관·레스토랑·호텔. 당신이 본능적으로 끌리는 감각적 자극을 10개의 질문으로 발견합니다.' },
              { num: '02', icon: '🏠', sub: 'PART 2 · Q 11 – 20', title: '주거 공간 취향 탐색', desc: '집에 돌아온 순간부터 침실·부엌·거실·동선까지. 당신이 "쉰다"는 느낌을 받는 조건을 파고듭니다.' },
              { num: '03', icon: '✦',  sub: 'Result · 5 Types',   title: '유형 진단 + 조합 해석', desc: '응답 패턴 분석으로 주요·보조 유형 도출. 추천 스타일, 공간 설계 팁 4가지, 유형 조합 해석까지 제공합니다.' },
            ].map((step, i) => (
              <div key={step.num} className="lp-how__step reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
                <span className="lp-how__num-bg" aria-hidden="true">{step.num}</span>
                <span className="lp-how__icon">{step.icon}</span>
                <p className="lp-how__sub">{step.sub}</p>
                <h3 className="lp-how__title">{step.title}</h3>
                <p className="lp-how__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ░░ QUIZ PREVIEW ░░ */}
      <section className="lp-preview">
        <div className="container">
          <div className="lp-preview__grid">
            {/* 샘플 카드 */}
            <div className="lp-preview__card reveal">
              <div className="lp-preview__prog-row">
                <span className="lp-preview__part-label">Part 1 · 상업 공간</span>
                <span className="lp-preview__q-count">Q 7 / 10</span>
              </div>
              <div className="progress-bar lp-preview__bar">
                <div className="progress-bar__fill" style={{ width: '70%' }} />
              </div>
              <h3 className="lp-preview__question">
                다시 찾고 싶은 카페의<br />공통점은 무엇인가요?
              </h3>
              <p className="lp-preview__q-sub">
                '또 오고 싶다'는 생각이 들었던 카페들에는 분명한 공통점이 있었을 거예요.
              </p>
              <div className="lp-preview__options">
                {[
                  { k: 'A', t: '갈색 계열 따뜻한 색감 + 낡은 듯한 소재 — 시간이 멈춘 느낌', sel: true },
                  { k: 'B', t: '군더더기 없이 정돈된 공간 — 침묵이 허용되는 분위기', sel: false },
                  { k: 'C', t: '매번 조금씩 바뀌는 디스플레이 — 주인의 취향이 살아있는 공간', sel: false },
                ].map((o) => (
                  <div key={o.k} className={`lp-prev-opt${o.sel ? ' lp-prev-opt--on' : ''}`}>
                    <span className="lp-prev-opt__key">{o.k}</span>
                    <span className="lp-prev-opt__text">{o.t}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 설명 카피 */}
            <div className="lp-preview__copy reveal">
              <p className="lp-eyebrow">Quiz Structure</p>
              <h2 className="lp-preview__heading">
                깊이 있는<br /><em>20개의 질문</em>
              </h2>
              <p className="lp-preview__body">
                단순한 취향 테스트가 아닙니다. 신경건축학·환경심리학·Bitner 서비스스케이프 등
                공간 연구를 기반으로 설계된 질문들이 당신의 공간 감수성을 정밀하게 읽어냅니다.
              </p>
              <button className="lp-preview__cta" onClick={() => setPage('quiz')}>
                지금 테스트하기 →
              </button>
              <p className="lp-preview__meta">
                Ulrich SRT · Kaplan ART · 신경건축학 · Bitner 서비스스케이프 기반
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ░░ CTA DARK ░░ */}
      <section className="lp-cta">
        <span className="lp-cta__ghost" aria-hidden="true">START</span>
        <div className="lp-cta__inner reveal">
          <p className="lp-cta__tag">당신의 공간 언어를 발견하세요</p>
          <h2 className="lp-cta__title">
            지금 바로<br /><strong>시작하기</strong>
          </h2>
          <p className="lp-cta__desc">
            약 8분 소요 · 20개 질문 · 결과 즉시 확인<br />
            회원가입 없이 누구나 무료로 참여할 수 있습니다.
          </p>
          <div className="lp-cta__actions">
            <button className="lp-cta__btn" onClick={() => setPage('quiz')}>
              테스트 시작하기 →
            </button>
            <button className="lp-cta__btn-ghost">유형 미리 보기</button>
          </div>
        </div>
      </section>

      {/* ░░ FOOTER ░░ */}
      <footer className="lp-footer">
        <div className="container">
          <div className="lp-footer__top">
            <div className="lp-footer__brand">
              <p className="lp-footer__logo">Deep Dive<span> Club</span></p>
              <p className="lp-footer__brand-desc">
                공간 취향 심리테스트. 20개의 질문으로 당신이 본능적으로 끌리는 공간의 언어를 발견합니다.
              </p>
            </div>
            {[
              { title: '테스트', links: [{ label: '테스트 시작', fn: () => setPage('quiz') }, { label: '유형 소개' }, { label: '조합 해석' }] },
              { title: '아카이브', links: [{ label: '공간 리서치' }, { label: 'Q&A 미니북' }, { label: '참고 논문' }] },
              { title: '정보', links: [{ label: 'About' }, { label: '문의하기' }, { label: '개인정보처리' }] },
            ].map((col) => (
              <div key={col.title}>
                <p className="lp-footer__col-title">{col.title}</p>
                <ul className="lp-footer__links">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <button onClick={l.fn}>{l.label}</button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="lp-footer__bottom">
            <p className="lp-footer__copy">© 2026 Deep Dive Club by Jenna Kim. All rights reserved.</p>
            <div className="lp-footer__legal">
              <button>이용약관</button>
              <button>개인정보처리방침</button>
            </div>
          </div>
        </div>
      </footer>

    </div>
  )
}
