import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getMBTIAnalysis } from '../utils/mockData'

const QUESTIONS = [
  { id: 'EI', question: '주말에 에너지를 충전하는 방법은?',
    options: [{ label: '친구들과 활발하게 놀기', value: 'E' }, { label: '집에서 혼자 조용히 쉬기', value: 'I' }] },
  { id: 'EI2', question: '처음 만난 사람과의 대화에서 나는?',
    options: [{ label: '먼저 적극적으로 말을 건다', value: 'E' }, { label: '상대가 먼저 말하길 기다린다', value: 'I' }] },
  { id: 'SN', question: '새로운 아이디어를 떠올릴 때 나는?',
    options: [{ label: '실용적이고 현실적인 방법을 생각한다', value: 'S' }, { label: '가능성과 잠재력에 집중한다', value: 'N' }] },
  { id: 'SN2', question: '정보를 받아들일 때 나는?',
    options: [{ label: '사실과 세부 사항을 잘 기억한다', value: 'S' }, { label: '전체적인 패턴과 맥락을 파악한다', value: 'N' }] },
  { id: 'TF', question: '친구가 고민을 털어놓을 때 나는?',
    options: [{ label: '논리적인 해결책을 제시한다', value: 'T' }, { label: '감정에 공감하고 위로한다', value: 'F' }] },
  { id: 'TF2', question: '결정을 내릴 때 나는?',
    options: [{ label: '객관적인 분석을 우선시한다', value: 'T' }, { label: '감정과 가치관을 더 중요시한다', value: 'F' }] },
  { id: 'JP', question: '여행 계획을 세울 때 나는?',
    options: [{ label: '일정을 꼼꼼하게 미리 짜둔다', value: 'J' }, { label: '즉흥적으로 그때그때 정한다', value: 'P' }] },
  { id: 'JP2', question: '마감 기한이 다가올 때 나는?',
    options: [{ label: '미리미리 준비해서 여유 있게 마친다', value: 'J' }, { label: '마감 직전에 몰아서 하는 편이다', value: 'P' }] },
]

const MBTI = () => {
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 })
  const [mbtiResult, setMbtiResult] = useState('')
  const [aiResult, setAiResult] = useState(null)
  const [step, setStep] = useState('quiz')

  const selectAnswer = async (value) => {
    const newAnswers = { ...answers, [value]: answers[value] + 1 }
    setAnswers(newAnswers)

    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1)
    } else {
      // 마지막 질문 → MBTI 계산
      const mbti =
        (newAnswers.E >= newAnswers.I ? 'E' : 'I') +
        (newAnswers.S >= newAnswers.N ? 'S' : 'N') +
        (newAnswers.T >= newAnswers.F ? 'T' : 'F') +
        (newAnswers.J >= newAnswers.P ? 'J' : 'P')
      setMbtiResult(mbti)
      setStep('loading')
      try {
        const data = await getMBTIAnalysis(mbti)
        setAiResult(data)
        setStep('result')
      } catch (err) {
        alert('분석 오류: ' + err.message)
        setStep('quiz')
      }
    }
  }

  const reset = () => {
    setCurrentQ(0)
    setAnswers({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 })
    setMbtiResult('')
    setAiResult(null)
    setStep('quiz')
  }

  const handleShare = () => {
    const text = `🧠 나의 MBTI 분석 결과\n\n유형: ${mbtiResult} — ${aiResult?.nickname}\n\n${aiResult?.summary}\n\n💪 강점: ${aiResult?.strengths?.join(', ')}\n💕 연애 스타일: ${aiResult?.love}\n\n✨ Spirit Guide에서 확인해보세요!`
    navigator.clipboard.writeText(text)
    alert('결과가 복사됐어요! 친구에게 공유해보세요 🧠')
  }

  const progress = (currentQ / QUESTIONS.length) * 100

  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-14">
      {/* 헤더 */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <div className="text-6xl mb-4 float">🧠</div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-3">MBTI 분석</h1>
        <p className="text-purple-300 text-lg">나는 어떤 사람일까? 8가지 질문으로 알아보세요</p>
      </motion.div>

      {/* STEP 1: 퀴즈 */}
      {step === 'quiz' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {/* 진행 바 */}
          <div className="mb-10">
            <div className="flex justify-between text-purple-400 text-base mb-3 font-medium">
              <span>질문 {currentQ + 1} / {QUESTIONS.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="h-3 bg-purple-950 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.4 }}
              />
            </div>
          </div>

          {/* 질문 카드 */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35 }}
            >
              <div className="bg-blue-950/30 border border-blue-500/20 rounded-3xl p-8 mb-7 text-center">
                <p className="text-white text-2xl font-semibold leading-relaxed">
                  {QUESTIONS[currentQ].question}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {QUESTIONS[currentQ].options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => selectAnswer(option.value)}
                    whileTap={{ scale: 0.98 }}
                    className="p-6 rounded-3xl border border-blue-700/30 bg-white/5 text-left text-purple-100 hover:border-blue-400/60 hover:bg-blue-950/30 transition-all duration-300 text-lg font-medium"
                  >
                    <span className="text-blue-400 font-bold mr-3">{index === 0 ? 'A' : 'B'}.</span>
                    {option.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}

      {/* STEP 2: 로딩 */}
      {step === 'loading' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-24">
          <div className="flex justify-center gap-3 mb-6">
            {['🧠', '✨', '🌟', '💫'].map((s, i) => (
              <motion.span key={i} animate={{ y: [0, -22, 0] }}
                transition={{ duration: 0.9, delay: i * 0.2, repeat: Infinity }} className="text-4xl">
                {s}
              </motion.span>
            ))}
          </div>
          <p className="text-white text-2xl font-bold mb-2">{mbtiResult} 유형 분석 중...</p>
          <p className="text-purple-400 text-base">당신의 성격을 깊이 분석하고 있어요</p>
        </motion.div>
      )}

      {/* STEP 3: 결과 */}
      {step === 'result' && aiResult && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          {/* MBTI 타입 카드 */}
          <div className="bg-gradient-to-br from-blue-950/60 to-purple-950/60 border border-blue-500/30 rounded-3xl p-10 text-center">
            <div className="text-8xl font-black text-white mb-3 tracking-widest">{mbtiResult}</div>
            <div className="text-blue-300 text-2xl font-bold">{aiResult.nickname}</div>
          </div>

          {/* 요약 */}
          <div className="bg-white/5 border border-purple-700/20 rounded-3xl p-6">
            <p className="text-purple-100 text-lg leading-loose">{aiResult.summary}</p>
          </div>

          {/* 강점/약점 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-green-950/20 border border-green-700/20 rounded-3xl p-6">
              <h3 className="text-green-400 font-bold text-lg mb-4">💪 강점</h3>
              <ul className="space-y-2">
                {aiResult.strengths?.map((s, i) => (
                  <li key={i} className="text-purple-100 text-base flex gap-3 items-start">
                    <span className="text-green-400 mt-0.5">✦</span>{s}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-orange-950/20 border border-orange-700/20 rounded-3xl p-6">
              <h3 className="text-orange-400 font-bold text-lg mb-4">⚡ 약점</h3>
              <ul className="space-y-2">
                {aiResult.weaknesses?.map((w, i) => (
                  <li key={i} className="text-purple-100 text-base flex gap-3 items-start">
                    <span className="text-orange-400 mt-0.5">✦</span>{w}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 연애/직업 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-pink-950/20 border border-pink-700/20 rounded-3xl p-6">
              <h3 className="text-pink-400 font-bold text-lg mb-3">💕 연애 스타일</h3>
              <p className="text-purple-100 text-base leading-relaxed">{aiResult.love}</p>
            </div>
            <div className="bg-blue-950/20 border border-blue-700/20 rounded-3xl p-6">
              <h3 className="text-blue-400 font-bold text-lg mb-3">💼 직업 적성</h3>
              <p className="text-purple-100 text-base leading-relaxed">{aiResult.career}</p>
            </div>
          </div>

          {/* 잘 맞는 유형 */}
          <div className="bg-violet-950/30 border border-violet-500/20 rounded-3xl p-6">
            <h3 className="text-violet-300 font-bold text-lg mb-3">🤝 가장 잘 맞는 유형</h3>
            <p className="text-purple-100 text-base leading-relaxed">{aiResult.bestMatch}</p>
          </div>

          {/* 조언 */}
          <div className="bg-white/5 border border-purple-500/20 rounded-3xl p-6">
            <h3 className="text-purple-300 font-bold text-lg mb-3">✨ 당신에게 전하는 조언</h3>
            <p className="text-purple-100 text-base leading-loose">{aiResult.advice}</p>
          </div>

          {/* 버튼 */}
          <div className="grid grid-cols-2 gap-4">
            <button onClick={handleShare}
              className="py-4 rounded-3xl border border-blue-500/40 text-blue-300 font-bold text-lg hover:bg-blue-950/30 transition-all duration-300">
              📤 공유하기
            </button>
            <button onClick={reset}
              className="py-4 rounded-3xl border border-purple-500/40 text-purple-300 font-bold text-lg hover:bg-purple-950/30 transition-all duration-300">
              🔄 다시하기
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default MBTI
