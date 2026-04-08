import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getCompatibility } from '../utils/mockData'

const Compatibility = () => {
  const [person1, setPerson1] = useState({ name: '', birthdate: '' })
  const [person2, setPerson2] = useState({ name: '', birthdate: '' })
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  // 점수에 따라 색상, 이모지, 등급 결정
  const getScoreStyle = (score) => {
    if (score >= 85) return { color: 'text-pink-400', bg: 'from-pink-500 to-rose-500', label: '천생연분', emoji: '💕' }
    if (score >= 70) return { color: 'text-purple-400', bg: 'from-purple-500 to-violet-500', label: '좋은 인연', emoji: '💜' }
    if (score >= 55) return { color: 'text-blue-400', bg: 'from-blue-500 to-cyan-500', label: '가능성 있음', emoji: '💙' }
    return { color: 'text-gray-400', bg: 'from-gray-500 to-slate-500', label: '도전적인 인연', emoji: '🤝' }
  }

  const handleAnalyze = async () => {
    if (!person1.name || !person1.birthdate || !person2.name || !person2.birthdate) {
      setError('두 사람의 이름과 생년월일을 모두 입력해주세요.')
      return
    }
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const data = await getCompatibility(person1, person2)
      setResult(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleShare = () => {
    const text = `💕 ${person1.name} & ${person2.name} 궁합 결과\n\n점수: ${result.score}점 — ${result.title}\n\n${result.summary}\n\n✨ Spirit Guide에서 확인해보세요!`
    navigator.clipboard.writeText(text)
    alert('결과가 복사됐어요! 친구에게 공유해보세요 💕')
  }

  const style = result ? getScoreStyle(result.score) : null

  return (
    <div className="w-full max-w-3xl mx-auto px-6 py-14">
      {/* 헤더 */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
        <div className="text-6xl mb-4 float">💕</div>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-3">연애 궁합</h1>
        <p className="text-purple-300 text-lg">두 사람의 운명적인 궁합을 분석해드려요</p>
      </motion.div>

      {/* 입력 폼 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8"
      >
        {/* 첫 번째 사람 */}
        <div className="bg-pink-950/30 border border-pink-500/30 rounded-3xl p-6">
          <h3 className="text-pink-300 font-bold text-lg mb-5">💗 첫 번째 사람</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="이름을 입력하세요"
              value={person1.name}
              onChange={(e) => setPerson1({ ...person1, name: e.target.value })}
              className="w-full bg-white/5 border border-pink-700/40 rounded-2xl px-5 py-4 text-white text-lg placeholder-purple-400/40 focus:outline-none focus:border-pink-400 transition-colors"
            />
            <input
              type="date"
              value={person1.birthdate}
              onChange={(e) => setPerson1({ ...person1, birthdate: e.target.value })}
              className="w-full bg-white/5 border border-pink-700/40 rounded-2xl px-5 py-4 text-white text-lg focus:outline-none focus:border-pink-400 transition-colors"
            />
          </div>
        </div>

        {/* 두 번째 사람 */}
        <div className="bg-purple-950/30 border border-purple-500/30 rounded-3xl p-6">
          <h3 className="text-purple-300 font-bold text-lg mb-5">💜 두 번째 사람</h3>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="이름을 입력하세요"
              value={person2.name}
              onChange={(e) => setPerson2({ ...person2, name: e.target.value })}
              className="w-full bg-white/5 border border-purple-700/40 rounded-2xl px-5 py-4 text-white text-lg placeholder-purple-400/40 focus:outline-none focus:border-purple-400 transition-colors"
            />
            <input
              type="date"
              value={person2.birthdate}
              onChange={(e) => setPerson2({ ...person2, birthdate: e.target.value })}
              className="w-full bg-white/5 border border-purple-700/40 rounded-2xl px-5 py-4 text-white text-lg focus:outline-none focus:border-purple-400 transition-colors"
            />
          </div>
        </div>
      </motion.div>

      {/* 에러 */}
      {error && (
        <div className="mb-5 text-red-400 text-base text-center bg-red-950/30 border border-red-700/30 rounded-2xl p-4">
          {error}
        </div>
      )}

      {/* 분석 버튼 */}
      <motion.button
        onClick={handleAnalyze}
        disabled={loading}
        whileTap={{ scale: 0.97 }}
        className="w-full py-5 rounded-3xl font-black text-xl bg-gradient-to-r from-pink-600 to-purple-600 text-white shadow-xl shadow-pink-500/20 hover:shadow-pink-500/40 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? '🔍 분석 중...' : '💕 궁합 분석하기'}
      </motion.button>

      {/* 로딩 */}
      {loading && (
        <div className="flex flex-col items-center gap-4 mt-10">
          <div className="flex gap-3">
            {['💫', '✨', '🌟', '💫'].map((s, i) => (
              <motion.span key={i} animate={{ y: [0, -18, 0] }}
                transition={{ duration: 0.9, delay: i * 0.2, repeat: Infinity }} className="text-3xl">
                {s}
              </motion.span>
            ))}
          </div>
          <p className="text-purple-300 text-base">두 사람의 인연을 분석하는 중이에요...</p>
        </div>
      )}

      {/* 결과 */}
      <AnimatePresence>
        {result && style && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            className="mt-12 space-y-5"
          >
            {/* 점수 카드 */}
            <div className="rounded-3xl border border-pink-500/30 bg-gradient-to-br from-pink-950/50 to-purple-950/60 p-10 text-center">
              <p className="text-purple-300 text-base mb-3">{person1.name} & {person2.name}</p>

              {/* 점수 원형 */}
              <div className="relative inline-flex items-center justify-center mb-4">
                <svg className="w-36 h-36" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="#3b0764" strokeWidth="8" />
                  <motion.circle
                    cx="50" cy="50" r="44" fill="none"
                    stroke="url(#scoreGrad)" strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray={`${2 * Math.PI * 44}`}
                    initial={{ strokeDashoffset: 2 * Math.PI * 44 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 44 * (1 - result.score / 100) }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                    transform="rotate(-90 50 50)"
                  />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%">
                      <stop offset="0%" stopColor="#ec4899" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute text-center">
                  <div className={`text-4xl font-black ${style.color}`}>{result.score}</div>
                  <div className="text-white text-xs">점</div>
                </div>
              </div>

              <div className="text-3xl font-bold text-white mb-1">{result.title}</div>
              <div className={`text-lg font-semibold ${style.color}`}>{style.label} {style.emoji}</div>
            </div>

            {/* 요약 */}
            <div className="bg-white/5 border border-purple-500/20 rounded-3xl p-6">
              <p className="text-purple-100 text-base leading-loose">{result.summary}</p>
            </div>

            {/* 장점 */}
            <div className="bg-pink-950/20 border border-pink-500/20 rounded-3xl p-6">
              <h3 className="text-pink-300 font-bold text-lg mb-4">💗 두 사람의 장점</h3>
              <ul className="space-y-3">
                {result.strengths?.map((s, i) => (
                  <li key={i} className="flex items-start gap-3 text-purple-100 text-base">
                    <span className="text-pink-400 mt-0.5 text-lg">✦</span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            {/* 주의 & 조언 */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-yellow-950/20 border border-yellow-700/20 rounded-3xl p-5">
                <h3 className="text-yellow-400 font-bold mb-3">⚠️ 주의할 점</h3>
                <p className="text-purple-200 text-base leading-relaxed">{result.caution}</p>
              </div>
              <div className="bg-blue-950/20 border border-blue-700/20 rounded-3xl p-5">
                <h3 className="text-blue-400 font-bold mb-3">💡 연애 조언</h3>
                <p className="text-purple-200 text-base leading-relaxed">{result.advice}</p>
              </div>
            </div>

            {/* 공유 버튼 */}
            <button
              onClick={handleShare}
              className="w-full py-4 rounded-3xl border border-pink-500/40 text-pink-300 font-bold text-lg hover:bg-pink-950/30 transition-all duration-300"
            >
              📤 친구에게 공유하기
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default Compatibility
