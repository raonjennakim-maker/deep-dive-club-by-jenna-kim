import { useState, useEffect, useRef } from 'react'
import { QUESTIONS } from './questions'
import './QuizPage.css'

/* ── Part Transition Overlay (5.3 스펙 — 네이비 풀스크린) ───────── */
function PartTransition({ partNum, title, onDone }) {
  const [phase, setPhase] = useState('enter') // enter → hold → leave

  useEffect(() => {
    const t1 = setTimeout(() => setPhase('hold'),  200)
    const t2 = setTimeout(() => setPhase('leave'), 1000)
    const t3 = setTimeout(onDone,                  1700)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [onDone])

  return (
    <div className={`qpt qpt--${phase}`} aria-live="assertive">
      {/* 배경 하프톤 */}
      <div className="qpt__halftone" aria-hidden="true" />

      <div className="qpt__content">
        <span className="qpt__part-label">PART {partNum}</span>
        <div className="qpt__rule" aria-hidden="true" />
        <h2 className="qpt__title">{title}</h2>
        <p className="qpt__sub">잠시 후 이어집니다</p>
      </div>

      {/* 진행 도트 인디케이터 */}
      <div className="qpt__dots" aria-hidden="true">
        {[0, 1, 2].map((i) => (
          <span key={i} className={`qpt__dot${i === 1 ? ' qpt__dot--active' : ''}`} />
        ))}
      </div>
    </div>
  )
}

/* ── Complete Screen ──────────────────────────────────────────── */
function CompleteScreen({ onViewResult, onRestart }) {
  return (
    <div className="qz-complete">
      <span className="qz-complete__icon" aria-hidden="true">✦</span>
      <p className="qz-complete__eyebrow">Analysis Complete</p>
      <h2 className="qz-complete__title">
        당신의 공간 언어를<br /><em>발견했습니다</em>
      </h2>
      <p className="qz-complete__desc">
        20개의 질문이 담아낸 당신만의 공간 취향 유형을 확인하세요.
      </p>
      <div className="qz-complete__actions">
        <button className="qz-complete__cta" onClick={onViewResult}>
          결과 보기 →
        </button>
        <button className="qz-complete__restart" onClick={onRestart}>
          다시 시작하기
        </button>
      </div>
    </div>
  )
}

/* ── QuizPage ─────────────────────────────────────────────────── */
export default function QuizPage({ onComplete, onBack }) {
  const [currentIndex, setCurrentIndex]         = useState(0)
  const [answers, setAnswers]                   = useState([])
  const [cardKey, setCardKey]                   = useState(0)
  const [isExiting, setIsExiting]               = useState(false)
  const [showPartTransition, setShowPartTransition] = useState(false)
  const [isDone, setIsDone]                     = useState(false)

  const question       = QUESTIONS[currentIndex]
  const totalQuestions = QUESTIONS.length
  const progressPct    = (currentIndex / totalQuestions) * 100
  const isLastQuestion = currentIndex === totalQuestions - 1
  const currentPart    = question?.part ?? 1

  /* 선택지 클릭 핸들러 */
  function handleSelect(optionKey) {
    if (isExiting || showPartTransition || isDone) return

    const newAnswers = [...answers, { qId: question.id, key: optionKey }]
    const nextIndex  = currentIndex + 1
    const crossPart  = currentIndex === 9  // Q10→Q11 파트 경계

    setIsExiting(true)

    setTimeout(() => {
      setAnswers(newAnswers)

      if (isLastQuestion) {
        setIsDone(true)
        setIsExiting(false)
        return
      }

      if (crossPart) {
        setShowPartTransition(true)
        setIsExiting(false)
      } else {
        setCurrentIndex(nextIndex)
        setCardKey((k) => k + 1)
        setIsExiting(false)
      }
    }, 320)
  }

  function handlePartTransitionDone() {
    setShowPartTransition(false)
    setCurrentIndex(10)
    setCardKey((k) => k + 1)
  }

  /* 선택지 stagger delay */
  const optDelay = (i) => `${0.06 + i * 0.055}s`

  return (
    <div className="qz-page">

      {/* ── Part Transition Overlay ── */}
      {showPartTransition && (
        <PartTransition
          partNum={2}
          title="주거 공간 취향 찾기"
          onDone={handlePartTransitionDone}
        />
      )}

      {/* ── Header ─────────────────────────────────────────── */}
      <header className="qz-header">
        <button className="qz-back" onClick={onBack} aria-label="홈으로">
          ← 홈
        </button>

        {!isDone && (
          <div className="qz-header__meta">
            <span className="qz-header__part">
              {question.partTitle}
            </span>
            <span className="qz-header__count">
              <strong>{currentIndex + 1}</strong>
              <span className="qz-header__total"> / {totalQuestions}</span>
            </span>
          </div>
        )}
      </header>

      {/* ── Progress Bar (5.3 스펙) ─────────────────────────── */}
      {!isDone && (
        <div className="qz-progress">
          {/* 라벨 행 */}
          <div className="qz-progress__labels">
            <span className="qz-progress__part-label">
              {currentPart === 1 ? 'Part 1 · 상업 공간' : 'Part 2 · 주거 공간'}
            </span>
            <span className="qz-progress__q-label">
              Q {currentIndex + 1} / {totalQuestions}
            </span>
          </div>

          {/* 트랙 */}
          <div className="qz-progress__track" role="progressbar"
               aria-valuenow={currentIndex + 1}
               aria-valuemin={1}
               aria-valuemax={totalQuestions}>
            <div
              className="qz-progress__fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      )}

      {/* ── Main ────────────────────────────────────────────── */}
      <main className="qz-main">

        {isDone ? (
          <CompleteScreen
            onViewResult={() => onComplete(answers)}
            onRestart={() => {
              setCurrentIndex(0); setAnswers([])
              setCardKey(0); setIsDone(false)
            }}
          />
        ) : (
          /* ── Question Card (5.4 스펙) ─────────────────────── */
          <div
            key={cardKey}
            className={`qz-card${isExiting ? ' qz-card--exit' : ''}`}
          >
            {/* Part + Q번호 뱃지 */}
            <div className="qz-card__top-row">
              <span className="qz-card__part-badge">
                {question.partTitle}
              </span>
              <span className="qz-card__q-num">
                Q{String(question.id).padStart(2, '0')}
              </span>
            </div>

            {/* Context (상황 설명) */}
            {question.context && (
              <p className="qz-card__context">{question.context}</p>
            )}

            {/* 질문 본문 — Playfair Display 28px */}
            <h2 className="qz-card__question">{question.question}</h2>

            {/* 선택지 목록 */}
            <div className="qz-options">
              {question.options.map((opt, i) => (
                <button
                  key={opt.key}
                  className="qz-option"
                  onClick={() => handleSelect(opt.key)}
                  style={{ animationDelay: optDelay(i) }}
                >
                  {/* 키 뱃지 — 네이비 bg → hover 네온 그린 */}
                  <span className="qz-option__key">{opt.key}</span>

                  {/* 선택지 텍스트 */}
                  <span className="qz-option__text">{opt.text}</span>

                  {/* 화살표 — hover 시 등장 */}
                  <span className="qz-option__arrow" aria-hidden="true">→</span>
                </button>
              ))}
            </div>
          </div>
        )}

      </main>

      {/* ── 플로팅 오브제 데코 (배경 분위기) ─────────────────── */}
      <div className="qz-decor" aria-hidden="true">
        <span className="qz-decor__item qz-decor__item--1">🪴</span>
        <span className="qz-decor__item qz-decor__item--2">💡</span>
        <span className="qz-decor__item qz-decor__item--3">🛋️</span>
        <span className="qz-decor__item qz-decor__item--4">🪞</span>
        <span className="qz-decor__item qz-decor__item--5">📐</span>
      </div>

    </div>
  )
}
