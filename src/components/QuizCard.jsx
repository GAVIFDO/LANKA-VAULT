import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { useRef, useState } from 'react'
import { QUIZ_QUESTIONS } from '../data/archiveData'

function getRank(score, total) {
  if (score === total) return 'Vault Keeper'
  if (score >= total - 1) return 'Senior Archivist'
  if (score >= 3) return 'Field Scholar'
  return 'Curious Pilgrim'
}

export default function QuizCard() {
  const cardRef = useRef(null)
  const [step, setStep] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

  const current = QUIZ_QUESTIONS[step]
  const total = QUIZ_QUESTIONS.length
  const answered = selectedOption !== null
  const isCorrect = selectedOption === current.correctIndex

  const handlePointerMove = (e) => {
    const el = cardRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--my', `${e.clientY - rect.top}px`)
    el.style.setProperty('--spot', '1')
  }

  const handlePointerLeave = () => {
    const el = cardRef.current
    if (el) el.style.setProperty('--spot', '0')
  }

  const handleSelect = (idx) => {
    if (answered) return
    setSelectedOption(idx)
    if (idx === current.correctIndex) {
      setScore((prev) => prev + 1)
    }
  }

  const handleNext = () => {
    if (step + 1 >= total) {
      setCompleted(true)
    } else {
      setStep((prev) => prev + 1)
      setSelectedOption(null)
    }
  }

  const handleReplay = () => {
    setStep(0)
    setSelectedOption(null)
    setScore(0)
    setCompleted(false)
  }

  return (
    <section
      id="quiz"
      className="relative z-10 px-4 pb-24 pt-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-4xl">
        <motion.article
          ref={cardRef}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          style={{ '--mx': '50%', '--my': '50%', '--spot': '0' }}
          className="smoked-glass relative overflow-hidden rounded-[28px] p-6 sm:p-8 lg:p-10"
        >
          <div
            className="spotlight-border-layer pointer-events-none absolute inset-0 rounded-[28px] transition-opacity duration-300"
            style={{
              opacity: 'var(--spot)',
              background:
                'radial-gradient(360px circle at var(--mx) var(--my), rgba(255,77,0,0.88), rgba(212,161,90,0.4) 38%, transparent 68%)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-0 rounded-[28px] transition-opacity duration-300"
            style={{
              opacity: 'var(--spot)',
              background:
                'radial-gradient(420px circle at var(--mx) var(--my), rgba(255,77,0,0.11), rgba(212,161,90,0.03) 42%, transparent 72%)',
            }}
            aria-hidden="true"
          />

          <div className="relative z-10">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
              <div>
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#D4A15A]">
                  Heritage Knowledge Check · 05 Questions
                </p>
                <h2 className="font-display mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-[#F4F4F5] sm:text-[28px]">
                  Test Your Archive Fluency
                </h2>
              </div>

              <motion.div
                key={score}
                initial={{ scale: 0.92 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                className="font-mono-tech inline-flex items-center gap-2.5 rounded-full border border-[#D4A15A]/40 bg-[#D4A15A]/[0.1] px-4 py-1.5 text-[11px] tracking-[0.18em] text-[#D4A15A]"
              >
                <span>SCORE</span>
                <span className="text-[#F4F4F5]">
                  {score} / {total}
                </span>
              </motion.div>
            </div>

            <div className="mt-5 h-[3px] w-full overflow-hidden rounded-full bg-white/[0.07]">
              <motion.div
                className="h-full origin-left rounded-full"
                animate={{
                  width: `${((completed ? total : step + (answered ? 1 : 0)) / total) * 100}%`,
                }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  background: 'linear-gradient(90deg, #D4A15A 0%, #FF4D00 100%)',
                }}
              />
            </div>

            <AnimatePresence mode="wait">
              {completed ? (
                <motion.div
                  key="summary"
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="py-10 text-center"
                >
                  <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4A15A]/40 bg-gradient-to-br from-[#FF4D00]/22 to-[#D4A15A]/12 text-[#FF8C42]">
                    <Award className="h-7 w-7" />
                  </div>
                  <p className="font-mono-tech mt-5 text-[10px] uppercase tracking-[0.26em] text-[#D4A15A]">
                    Classification · {getRank(score, total)}
                  </p>
                  <h3 className="font-display mt-2 text-3xl font-semibold text-[#F4F4F5]">
                    {score} of {total} Verified
                  </h3>
                  <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-[#8A8A93]">
                    {score >= 4
                      ? 'Remarkable command of Sri Lanka’s architectural dynasties, craft lineages, and living ceremonies.'
                      : 'Explore the Chronicles and Living Crafts dossiers above, then replay to strengthen your archival recall.'}
                  </p>
                  <button
                    type="button"
                    onClick={handleReplay}
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#FF4D00]/60 bg-[#FF4D00]/20 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F4F4F5] shadow-[inset_0_1px_0_rgba(255,255,255,0.18),0_0_24px_rgba(255,77,0,0.22)] transition hover:bg-[#FF4D00]/32"
                  >
                    <RotateCcw className="h-3.5 w-3.5 text-[#FF8C42]" />
                    <span>Replay Quiz</span>
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.26 }}
                  className="mt-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
                      Question 0{step + 1} / 0{total} · {current.catalog}
                    </span>
                    <span className="font-mono-tech rounded-full border border-white/[0.09] bg-white/[0.03] px-3 py-0.5 text-[9.5px] uppercase tracking-[0.16em] text-[#D4A15A]">
                      {current.topic}
                    </span>
                  </div>

                  <h3 className="font-display mt-4 text-xl font-medium leading-snug text-[#F4F4F5] sm:text-[22px]">
                    {current.question}
                  </h3>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {current.options.map((opt, idx) => {
                      const isPicked = selectedOption === idx
                      const isRightOpt = idx === current.correctIndex

                      let styleClass =
                        'border-white/[0.09] bg-white/[0.025] text-[#F4F4F5]/90 hover:border-[#D4A15A]/50 hover:bg-white/[0.05]'
                      if (answered) {
                        if (isRightOpt) {
                          styleClass =
                            'border-emerald-400/55 bg-emerald-400/12 text-emerald-200'
                        } else if (isPicked) {
                          styleClass =
                            'border-[#FF4D00]/65 bg-[#FF4D00]/16 text-[#FFB088]'
                        } else {
                          styleClass =
                            'border-white/[0.06] bg-white/[0.015] text-[#8A8A93]/65'
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={answered}
                          onClick={() => handleSelect(idx)}
                          className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left text-[13.5px] font-medium transition ${styleClass} ${
                            answered ? 'cursor-default' : ''
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="font-mono-tech text-[10px] text-[#D4A15A]/80">
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <span>{opt}</span>
                          </span>
                          {answered && isRightOpt && (
                            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-300" />
                          )}
                          {answered && isPicked && !isRightOpt && (
                            <XCircle className="h-4 w-4 shrink-0 text-[#FF6B2B]" />
                          )}
                        </button>
                      )
                    })}
                  </div>

                  <AnimatePresence>
                    {answered && (
                      <motion.div
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 20 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        className="overflow-hidden"
                      >
                        <div
                          className={`flex flex-col justify-between gap-4 rounded-2xl border p-4 sm:flex-row sm:items-center ${
                            isCorrect
                              ? 'border-emerald-400/30 bg-emerald-400/[0.06]'
                              : 'border-[#FF4D00]/35 bg-[#FF4D00]/[0.07]'
                          }`}
                        >
                          <div>
                            <p
                              className={`font-mono-tech text-[10px] uppercase tracking-[0.2em] ${
                                isCorrect ? 'text-emerald-300' : 'text-[#FF8C42]'
                              }`}
                            >
                              {isCorrect ? 'Verified Fact' : 'Archive Note'}
                            </p>
                            <p className="mt-1 text-[13.5px] leading-relaxed text-[#F4F4F5]/82">
                              {current.fact}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={handleNext}
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.07] px-5 py-2.5 text-xs font-medium text-[#F4F4F5] transition hover:border-[#FF4D00]/65"
                          >
                            <span>{step + 1 === total ? 'Final Tally' : 'Next'}</span>
                            <ArrowRight className="h-3.5 w-3.5 text-[#FF8C42]" />
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.article>
      </div>
    </section>
  )
}
