import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { useState } from 'react'
import { QUIZ_QUESTIONS } from '../data/archiveData'

function getRank(score, total) {
  if (score === total) return 'Vault Keeper'
  if (score >= total - 1) return 'Senior Archivist'
  if (score >= 3) return 'Field Scholar'
  return 'Curious Pilgrim'
}

export default function QuizCard() {
  const [step, setStep] = useState(0)
  const [selectedOption, setSelectedOption] = useState(null)
  const [score, setScore] = useState(0)
  const [completed, setCompleted] = useState(false)

  const current = QUIZ_QUESTIONS[step]
  const total = QUIZ_QUESTIONS.length
  const answered = selectedOption !== null
  const isCorrect = selectedOption === current.correctIndex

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
      className="border-t border-[#D8CEBD] bg-[#F5F0E6] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-24 lg:px-12"
    >
      <div className="mx-auto max-w-4xl border border-[#D8CEBD] bg-[#F5F0E6] p-6 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#D8CEBD] pb-5">
          <div>
            <p className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#9A7B4F]">
              Heritage Knowledge Check · 05 Questions
            </p>
            <h2 className="font-display mt-1.5 text-3xl font-normal text-[#231F1A]">
              Archive Reading Check
            </h2>
          </div>

          <div className="font-mono-tech border border-[#D8CEBD] bg-[#ECE4D4] px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#231F1A]">
            Score {score} / {total}
          </div>
        </div>

        <div className="mt-5 h-[2px] w-full bg-[#D8CEBD]/70">
          <motion.div
            className="h-full origin-left bg-[#A84A2F]"
            animate={{
              width: `${((completed ? total : step + (answered ? 1 : 0)) / total) * 100}%`,
            }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <AnimatePresence mode="wait">
          {completed ? (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="py-10 text-center"
            >
              <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.22em] text-[#9A7B4F]">
                Classification · {getRank(score, total)}
              </p>
              <h3 className="font-display mt-3 text-4xl font-normal text-[#231F1A]">
                {score} of {total} Verified
              </h3>
              <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
                {score >= 4
                  ? 'Commanding familiarity with Sri Lanka’s architectural dynasties, crafts, and annual ceremonies.'
                  : 'Revisit the Chronicles and Living Crafts dossiers above, then replay to verify your recall.'}
              </p>
              <button
                type="button"
                onClick={handleReplay}
                className="mt-8 inline-flex items-center gap-2 bg-[#1D1A16] px-6 py-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F5F0E6] transition-colors hover:bg-[#A84A2F]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Quiz</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className="mt-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#6B6255]">
                  Question 0{step + 1} / 0{total} · {current.catalog}
                </span>
                <span className="text-[#9A7B4F]">{current.topic}</span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-medium leading-snug text-[#231F1A] sm:text-[28px]">
                {current.question}
              </h3>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {current.options.map((opt, idx) => {
                  const isPicked = selectedOption === idx
                  const isRightOpt = idx === current.correctIndex

                  let styleClass =
                    'border-[#D8CEBD] bg-[#F5F0E6] text-[#231F1A] hover:border-[#231F1A] hover:bg-[#ECE4D4]/70'
                  if (answered) {
                    if (isRightOpt) {
                      styleClass = 'border-[#3B543E] bg-[#4E6B52]/12 text-[#233325]'
                    } else if (isPicked) {
                      styleClass = 'border-[#A84A2F] bg-[#A84A2F]/12 text-[#7C2F1A]'
                    } else {
                      styleClass = 'border-[#D8CEBD]/70 bg-[#F5F0E6] text-[#6B6255]/60'
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelect(idx)}
                      className={`flex items-center justify-between gap-3 border px-4 py-3.5 text-left text-[13.5px] transition-colors ${styleClass}`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="font-mono-tech text-[10px] text-[#9A7B4F]">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </span>
                      {answered && isRightOpt && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3B543E]" />
                      )}
                      {answered && isPicked && !isRightOpt && (
                        <XCircle className="h-4 w-4 shrink-0 text-[#A84A2F]" />
                      )}
                    </button>
                  )
                })}
              </div>

              <AnimatePresence>
                {answered && (
                  <motion.div
                    initial={{ opacity: 0, height: 0, marginTop: 0 }}
                    animate={{ opacity: 1, height: 'auto', marginTop: 22 }}
                    exit={{ opacity: 0, height: 0, marginTop: 0 }}
                    className="overflow-hidden"
                  >
                    <div
                      className={`flex flex-col justify-between gap-4 border p-5 sm:flex-row sm:items-center ${
                        isCorrect
                          ? 'border-[#3B543E]/35 bg-[#4E6B52]/8'
                          : 'border-[#A84A2F]/40 bg-[#A84A2F]/8'
                      }`}
                    >
                      <div>
                        <p
                          className={`font-mono-tech text-[10px] uppercase tracking-[0.18em] ${
                            isCorrect ? 'text-[#3B543E]' : 'text-[#A84A2F]'
                          }`}
                        >
                          {isCorrect ? 'Verified Fact' : 'Archival Note'}
                        </p>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[#231F1A]/85">
                          {current.fact}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#1D1A16] px-5 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F5F0E6] transition-colors hover:bg-[#A84A2F]"
                      >
                        <span>{step + 1 === total ? 'Final Tally' : 'Next'}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
