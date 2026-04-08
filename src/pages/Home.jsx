import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

// 홈 화면에 뜨는 별 장식 (랜덤 위치)
const STARS = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  top: `${Math.random() * 100}%`,
  left: `${Math.random() * 100}%`,
  delay: Math.random() * 3,
  size: Math.random() > 0.7 ? 'text-lg' : 'text-xs',
}))

const Home = () => {
  const cards = [
    {
      path: '/compatibility',
      emoji: '💕',
      title: '연애 궁합',
      desc: '두 사람의 이름과 생년월일로\n운명적인 궁합을 확인해보세요',
      gradient: 'from-pink-600/30 to-rose-700/20',
      border: 'border-pink-500/40',
      hover: 'hover:border-pink-400',
      shadow: 'hover:shadow-pink-500/30',
      tag: '💘 인기 1위',
    },
    {
      path: '/tarot',
      emoji: '🔮',
      title: '타로카드',
      desc: '카드가 전하는 신비로운 메시지로\n오늘의 운세를 알아보세요',
      gradient: 'from-violet-600/30 to-purple-700/20',
      border: 'border-violet-500/40',
      hover: 'hover:border-violet-400',
      shadow: 'hover:shadow-violet-500/30',
      tag: '🔮 신비로운',
    },
    {
      path: '/mbti',
      emoji: '🧠',
      title: 'MBTI 분석',
      desc: '나는 어떤 사람일까?\nAI가 분석하는 나의 성격 유형',
      gradient: 'from-blue-600/30 to-cyan-700/20',
      border: 'border-blue-500/40',
      hover: 'hover:border-blue-400',
      shadow: 'hover:shadow-blue-500/30',
      tag: '🧬 16가지 유형',
    },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* 배경 별들 */}
      {STARS.map((star) => (
        <motion.div
          key={star.id}
          className={`absolute pointer-events-none ${star.size} opacity-30`}
          style={{ top: star.top, left: star.left }}
          animate={{ opacity: [0.2, 0.8, 0.2] }}
          transition={{ duration: 2 + star.delay, repeat: Infinity, delay: star.delay }}
        >
          ✦
        </motion.div>
      ))}

      <div className="relative z-10 flex flex-col items-center px-6 py-20">
        {/* 히어로 섹션 */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-center mb-20"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="text-6xl mb-6"
          >
            ✨
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tight">
            <span className="shimmer-text">Spirit Guide</span>
          </h1>

          <p className="text-purple-300 text-xl md:text-2xl max-w-lg mx-auto leading-relaxed font-light">
            별자리와 운명이 알려주는<br />
            <span className="text-white font-medium">당신만을 위한 가이드</span>
          </p>

          {/* 구분선 장식 */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-px w-16 bg-gradient-to-r from-transparent to-purple-500"></div>
            <span className="text-purple-400 text-sm">✦ ✦ ✦</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent to-purple-500"></div>
          </div>
        </motion.div>

        {/* 카드 3개 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
          {cards.map((card, index) => (
            <motion.div
              key={card.path}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 + index * 0.15 }}
            >
              <Link to={card.path}>
                <div
                  className={`
                    group relative p-8 rounded-3xl border bg-gradient-to-br cursor-pointer
                    transition-all duration-400 shadow-xl
                    ${card.gradient} ${card.border} ${card.hover} ${card.shadow}
                    hover:scale-105 hover:shadow-2xl
                  `}
                >
                  {/* 태그 */}
                  <div className="text-xs text-purple-300/70 mb-5 font-medium">{card.tag}</div>

                  {/* 이모지 */}
                  <div className="text-6xl mb-5 float">{card.emoji}</div>

                  {/* 제목 */}
                  <h2 className="text-2xl font-bold text-white mb-3">{card.title}</h2>

                  {/* 설명 */}
                  <p className="text-purple-200/70 text-base leading-relaxed whitespace-pre-line">
                    {card.desc}
                  </p>

                  {/* 시작 버튼 */}
                  <div className="mt-8 flex items-center gap-2 text-sm font-semibold text-purple-300 group-hover:text-white transition-colors">
                    <span>지금 시작하기</span>
                    <motion.span
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >→</motion.span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* 하단 통계 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex gap-12 mt-20 text-center"
        >
          {[
            { num: '3가지', label: '운세 서비스' },
            { num: '무료', label: '완전 무료' },
            { num: '∞', label: '매번 다른 결과' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-2xl font-bold text-white">{stat.num}</div>
              <div className="text-purple-400/60 text-sm mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}

export default Home
