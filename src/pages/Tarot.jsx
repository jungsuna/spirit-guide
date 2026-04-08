import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getTarotReading } from '../utils/mockData'

const TAROT_CARDS = [
  { name: '바보', emoji: '🃏' }, { name: '마법사', emoji: '🎩' },
  { name: '여사제', emoji: '📜' }, { name: '여황제', emoji: '👑' },
  { name: '황제', emoji: '⚔️' }, { name: '교황', emoji: '🙏' },
  { name: '연인', emoji: '💑' }, { name: '전차', emoji: '🏆' },
  { name: '힘', emoji: '🦁' }, { name: '은둔자', emoji: '🕯️' },
  { name: '운명의 수레바퀴', emoji: '🎡' }, { name: '정의', emoji: '⚖️' },
  { name: '매달린 남자', emoji: '🙃' }, { name: '죽음', emoji: '🌹' },
  { name: '절제', emoji: '🌊' }, { name: '악마', emoji: '😈' },
  { name: '탑', emoji: '⚡' }, { name: '별', emoji: '⭐' },
  { name: '달', emoji: '🌙' }, { name: '태양', emoji: '☀️' },
  { name: '심판', emoji: '📯' }, { name: '세계', emoji: '🌍' },
]

const CONCERNS = [
  { value: '연애', label: '💕 연애', desc: '사랑과 관계' },
  { value: '직업/진로', label: '💼 직업/진로', desc: '미래와 커리어' },
  { value: '일상', label: '🌿 일상', desc: '오늘의 에너지' },
  { value: '돈/재물', label: '💰 돈/재물', desc: '재물과 기회' },
]

const cardLabels = ['과거 / 원인', '현재 / 상황', '미래 / 결과']

const Tarot = () => {
  const [concern, setConcern] = useState('')
  const [drawnCards, setDrawnCards] = useState([])
  const [flipped, setFlipped] = useState([false, false, false])
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState('select')

  const drawCards = () => {
    if (!concern) return
    const shuffled = [...TAROT_CARDS].sort(() => Math.random() - 0.5)
    setDrawnCards(shuffled.slice(0, 3))
    setFlipped([false, false, false])
    setResult(null)
    setStep('cards')
  }

  const flipCard = async (index) => {
    const newFlipped = [...flipped]
    newFlipped[index] = true
    setFlipped(newFlipped)

    if (newFlipped.every(Boolean)) {
      setLoading(true)
      try {
        const cardNames = drawnCards.map((c) => c.name)
        const data = await getTarotReading(concern, cardNames)
        setResult(data)
        setStep('result')
      } catch (err) {
        alert('해석 중 오류: ' + err.message)
      } finally {
        setLoading(false)
      }
    }
  }

  const reset = () => {
    setConcern('')
    setDrawnCards([])
    setFlipped([false, false, false])
    setResult(null)
    setStep('select')
  }

  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-14">
      {/* 헤더 */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <div className="text-6xl mb-4 float">🔮</div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-3">타로카드</h1>
        <p className="text-purple-300 text-lg">카드가 전하는 신비로운 메시지를 받아보세요</p>
      </motion.div>

      {/* STEP 1: 고민 선택 */}
      {step === 'select' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <h2 className="text-center text-purple-200 text-xl mb-7 font-medium">어떤 분야의 운세가 궁금하신가요?</h2>
          <div className="grid grid-cols-2 gap-4 mb-8">
            {CONCERNS.map((c) => (
              <button
                key={c.value}
                onClick={() => setConcern(c.value)}
                className={`p-6 rounded-3xl border text-left transition-all duration-300 ${
                  concern === c.value
                    ? 'bg-violet-600/30 border-violet-400 shadow-lg shadow-violet-500/20'
                    : 'bg-white/5 border-purple-700/30 hover:border-purple-500/50 hover:bg-white/10'
                }`}
              >
                <div className="text-2xl mb-2 font-bold">{c.label}</div>
                <div className="text-purple-300 text-base">{c.desc}</div>
              </button>
            ))}
          </div>

          <motion.button
            onClick={drawCards}
            disabled={!concern}
            whileTap={{ scale: 0.97 }}
            className="w-full py-5 rounded-3xl font-black text-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-xl shadow-violet-500/20 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            🔮 카드 뽑기
          </motion.button>
        </motion.div>
      )}

      {/* STEP 2: 카드 뒤집기 */}
      {step === 'cards' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <p className="text-center text-purple-300 text-lg mb-10 font-medium">
            카드를 하나씩 클릭해서 운명을 확인하세요 ✨
          </p>

          <div className="grid grid-cols-3 gap-5 mb-10">
            {drawnCards.map((card, index) => (
              <div key={index} className="flex flex-col items-center gap-3">
                <p className="text-purple-400 text-sm font-medium">{cardLabels[index]}</p>

                {/* 카드 뒤집기 */}
                <motion.div
                  onClick={() => !flipped[index] && flipCard(index)}
                  style={{ perspective: 1000, width: '100%', aspectRatio: '2/3' }}
                  className={`relative cursor-pointer ${flipped[index] ? 'cursor-default' : 'hover:scale-105'} transition-transform`}
                >
                  <motion.div
                    animate={{ rotateY: flipped[index] ? 180 : 0 }}
                    transition={{ duration: 0.7 }}
                    style={{ transformStyle: 'preserve-3d', position: 'relative', width: '100%', height: '100%' }}
                  >
                    {/* 뒷면 */}
                    <div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-900 to-purple-950 border-2 border-violet-500/50 flex flex-col items-center justify-center gap-2 shadow-lg"
                      style={{ backfaceVisibility: 'hidden' }}
                    >
                      <span className="text-4xl">✨</span>
                      <span className="text-purple-400 text-sm">클릭</span>
                    </div>

                    {/* 앞면 */}
                    <div
                      className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-800/60 to-violet-950 border-2 border-violet-400/70 flex flex-col items-center justify-center gap-3 p-4 shadow-lg shadow-violet-500/20"
                      style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                    >
                      <span className="text-5xl">{card.emoji}</span>
                      <span className="text-white text-sm font-bold text-center leading-tight">{card.name}</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            ))}
          </div>

          {/* 로딩 */}
          {loading && (
            <div className="text-center mt-6">
              <div className="flex justify-center gap-3 mb-4">
                {['🔮', '✨', '🌟'].map((s, i) => (
                  <motion.span key={i} animate={{ y: [0, -18, 0] }}
                    transition={{ duration: 0.9, delay: i * 0.2, repeat: Infinity }} className="text-3xl">
                    {s}
                  </motion.span>
                ))}
              </div>
              <p className="text-purple-300 text-lg">타로 마스터가 해석 중이에요...</p>
            </div>
          )}
        </motion.div>
      )}

      {/* STEP 3: 결과 */}
      {step === 'result' && result && (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
          {/* 전체 메시지 */}
          <div className="bg-gradient-to-br from-violet-950/60 to-purple-950/60 border border-violet-500/30 rounded-3xl p-8 text-center">
            <div className="text-4xl mb-4">🔮</div>
            <p className="text-purple-100 text-lg leading-loose">{result.overall}</p>
          </div>

          {/* 카드별 해석 */}
          <div className="space-y-4">
            {['card1', 'card2', 'card3'].map((key, index) => (
              <div key={key} className="bg-white/5 border border-purple-700/20 rounded-3xl p-6">
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-4xl">{drawnCards[index]?.emoji}</span>
                  <div>
                    <p className="text-white font-bold text-lg">{drawnCards[index]?.name}</p>
                    <p className="text-violet-400 text-sm">{cardLabels[index]}</p>
                  </div>
                </div>
                <p className="text-purple-300 text-base mb-2 font-medium">{result[key]?.meaning}</p>
                <p className="text-purple-100 text-base leading-relaxed">{result[key]?.message}</p>
              </div>
            ))}
          </div>

          {/* 최종 조언 */}
          <div className="bg-violet-950/30 border border-violet-500/30 rounded-3xl p-6">
            <h3 className="text-violet-300 font-bold text-lg mb-3">✨ 타로의 조언</h3>
            <p className="text-purple-100 text-base leading-loose">{result.advice}</p>
          </div>

          {/* 공유 & 다시하기 버튼 */}
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => {
                const cardInfo = drawnCards.map((c, i) => `${['과거','현재','미래'][i]}: ${c.name}`).join(' / ')
                const text = `🔮 타로카드 운세 결과\n\n고민: ${concern}\n${cardInfo}\n\n${result.overall}\n\n✨ 타로의 조언: ${result.advice}\n\nSpirit Guide에서 확인해보세요!`
                navigator.clipboard.writeText(text)
                alert('결과가 복사됐어요! 친구에게 공유해보세요 🔮')
              }}
              className="py-4 rounded-3xl border border-violet-500/40 text-violet-300 font-bold text-lg hover:bg-violet-950/30 transition-all duration-300"
            >
              📤 공유하기
            </button>
            <button
              onClick={reset}
              className="py-4 rounded-3xl border border-purple-500/40 text-purple-300 font-bold text-lg hover:bg-purple-950/30 transition-all duration-300"
            >
              🔄 다시 뽑기
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}

export default Tarot
