import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react'
import { useState } from 'react'
import { QUIZ, getRank } from '../data/quiz'

function QuizCard({ onCompleteQuiz }) {
  const [step, setStep] = useState(0)
  const [picked, setPicked] = useState(null)
  const [score, setScore] = useState(0)
  const [done, setDone] = useState(false)

  const q = QUIZ[step]
  const total = QUIZ.length
  const answered = picked !== null
  const correct = picked === q.correctIndex

  const choose = (idx) => {
    if (answered) return
    setPicked(idx)
    if (idx === q.correctIndex) setScore((n) => n + 1)
  }

  const next = () => {
    if (step + 1 >= total) {
      setDone(true)
      onCompleteQuiz?.(score)
    } else {
      setStep((n) => n + 1)
      setPicked(null)
    }
  }

  const replay = () => {
    setStep(0)
    setPicked(null)
    setScore(0)
    setDone(false)
  }

  return (
    <section
      id="quiz"
      className="vault-rule scroll-mt-20 border-t bg-[#F5F0E6] px-5 py-20 text-[#231F1A] sm:px-8 sm:py-24 lg:px-12 lg:py-28"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="vault-rule mx-auto max-w-3xl border bg-[#ECE4D4] p-6 sm:p-10"
      >
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#C9BBA4] pb-5">
          <div>
            <p className="vault-label">Heritage Knowledge Check · 05 Questions</p>
            <h2 className="font-display mt-1.5 text-3xl font-normal text-[#231F1A]">
              Archive Reading Card
            </h2>
          </div>

          <div className="font-mono-tech border border-[#C9BBA4] bg-[#F5F0E6] px-4 py-1.5 text-[11px] uppercase tracking-[0.16em] text-[#231F1A]">
            Score {score} / {total}
          </div>
        </div>

        <div className="mt-5 h-[2px] w-full bg-[#D8CEBD]">
          <motion.div
            className="h-full origin-left bg-[#9A7B4F]"
            animate={{ width: `${((done ? total : step + (answered ? 1 : 0)) / total) * 100}%` }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />
        </div>

        <AnimatePresence mode="wait">
          {done ? (
            <motion.div
              key="summary"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="py-10 text-center"
            >
              <p className="vault-label text-[10.5px]">Classification · {getRank(score, total)}</p>
              <h3 className="font-display mt-3 text-4xl font-normal text-[#231F1A]">
                {score} of {total} Verified
              </h3>
              <p className="mx-auto mt-3 max-w-md text-[14.5px] leading-relaxed text-[#6B6255]">
                {score >= 4
                  ? 'Strong recall of Sri Lankan monuments, craft materials, and festival history.'
                  : 'Read through the Chronicles and Crafts notes above, then try again.'}
              </p>
              <button type="button" onClick={replay} className="vault-btn mt-8 py-3">
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Replay Quiz</span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key={q.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.24 }}
              className="mt-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[10px] uppercase tracking-[0.18em]">
                <span className="text-[#6B6255]">
                  Question 0{step + 1} / 0{total} · {q.catalog}
                </span>
                <span className="text-[#7C6037]">{q.topic}</span>
              </div>

              <h3 className="font-display mt-4 text-2xl font-medium leading-snug text-[#231F1A] sm:text-[30px]">
                {q.question}
              </h3>

              <div className="mt-6 flex flex-col gap-2.5">
                {q.options.map((opt, idx) => {
                  const active = picked === idx
                  const right = idx === q.correctIndex

                  let cls =
                    'border-[#C9BBA4] bg-[#F5F0E6] text-[#231F1A] hover:border-[#A84A2F] hover:bg-[#A84A2F]/[0.06]'
                  if (answered) {
                    if (right) cls = 'border-[#3B543E] bg-[#4E6B52]/12 text-[#233325]'
                    else if (active) cls = 'border-[#A84A2F] bg-[#A84A2F]/14 text-[#7C2F1A]'
                    else cls = 'border-[#D8CEBD] bg-[#F5F0E6]/65 text-[#6B6255]/65'
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={answered}
                      onClick={() => choose(idx)}
                      className={`flex w-full items-center justify-between gap-3 border px-4 py-3.5 text-left text-[14px] transition-colors ${cls}`}
                    >
                      <span className="flex items-center gap-4">
                        <span className="font-mono-tech text-[10.5px] text-[#7C6037]">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </span>
                      {answered && right && <CheckCircle2 className="h-4 w-4 shrink-0 text-[#3B543E]" />}
                      {answered && active && !right && (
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
                    <div className="flex flex-col justify-between gap-4 border border-[#C9BBA4] bg-[#F5F0E6] p-5 sm:flex-row sm:items-center">
                      <div>
                        <p
                          className={`font-mono-tech text-[10px] uppercase tracking-[0.18em] ${
                            correct ? 'text-[#3B543E]' : 'text-[#A84A2F]'
                          }`}
                        >
                          {correct ? 'Historical Note · Correct' : 'Historical Note'}
                        </p>
                        <p className="mt-1 text-[13.5px] leading-relaxed text-[#231F1A]/85">
                          {q.fact}
                        </p>
                      </div>
                      <button type="button" onClick={next} className="vault-btn shrink-0 px-5">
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
      </motion.div>
    </section>
  )
}

export default QuizCard
