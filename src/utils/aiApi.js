// Claude AI API를 호출하는 유틸리티 함수들
// Vite에서는 환경변수 앞에 VITE_ 를 붙여야 브라우저에서 사용 가능

const API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY

// 공통 API 호출 함수
const callClaude = async (prompt) => {
  if (!API_KEY) {
    throw new Error('API 키가 없습니다. .env 파일에 VITE_ANTHROPIC_API_KEY를 설정해주세요.')
  }

  // 브라우저에서 직접 Anthropic API 호출 (CORS 우회를 위해 프록시 사용)
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-haiku-4-5-20251001',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    }),
  })

  if (!response.ok) {
    throw new Error(`API 오류: ${response.status}`)
  }

  const data = await response.json()
  return data.content[0].text
}

// 연애 궁합 분석
export const getCompatibility = async (person1, person2) => {
  const prompt = `
당신은 신비로운 점술사입니다. 두 사람의 연애 궁합을 분석해주세요.

첫 번째 사람: 이름 "${person1.name}", 생년월일 ${person1.birthdate}
두 번째 사람: 이름 "${person2.name}", 생년월일 ${person2.birthdate}

아래 JSON 형식으로만 답변해주세요. 다른 텍스트 없이 JSON만 출력하세요:
{
  "score": (0~100 사이 숫자),
  "title": (궁합 제목, 예: "운명적인 소울메이트"),
  "summary": (2~3문장의 전체 궁합 요약),
  "strengths": ["장점1", "장점2", "장점3"],
  "caution": "주의할 점 한 문장",
  "advice": "연애 조언 한 문장"
}
`
  const text = await callClaude(prompt)
  // JSON 파싱
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('AI 응답 파싱 실패')
  return JSON.parse(jsonMatch[0])
}

// 타로카드 해석
export const getTarotReading = async (concern, cards) => {
  const prompt = `
당신은 신비로운 타로 마스터입니다. 세 장의 타로카드를 해석해주세요.

고민 유형: ${concern}
카드 1 (과거/원인): ${cards[0]}
카드 2 (현재/상황): ${cards[1]}
카드 3 (미래/결과): ${cards[2]}

아래 JSON 형식으로만 답변해주세요. 다른 텍스트 없이 JSON만 출력하세요:
{
  "overall": "전체적인 타로 메시지 2~3문장",
  "card1": { "meaning": "카드1 의미 한 문장", "message": "카드1이 전하는 메시지" },
  "card2": { "meaning": "카드2 의미 한 문장", "message": "카드2가 전하는 메시지" },
  "card3": { "meaning": "카드3 의미 한 문장", "message": "카드3이 전하는 메시지" },
  "advice": "타로가 전하는 최종 조언"
}
`
  const text = await callClaude(prompt)
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('AI 응답 파싱 실패')
  return JSON.parse(jsonMatch[0])
}

// MBTI 분석
export const getMBTIAnalysis = async (mbtiType) => {
  const prompt = `
당신은 MBTI 전문 심리 분석가입니다. ${mbtiType} 유형을 분석해주세요.

아래 JSON 형식으로만 답변해주세요. 다른 텍스트 없이 JSON만 출력하세요:
{
  "nickname": "${mbtiType}의 별명 (예: '열정적인 활동가')",
  "summary": "이 유형의 핵심 특징 2~3문장",
  "strengths": ["강점1", "강점2", "강점3"],
  "weaknesses": ["약점1", "약점2"],
  "love": "연애 스타일 한 문장",
  "career": "직업 적성 한 문장",
  "bestMatch": "가장 잘 맞는 MBTI 유형과 이유",
  "advice": "이 유형에게 전하는 인생 조언"
}
`
  const text = await callClaude(prompt)
  const jsonMatch = text.match(/\{[\s\S]*\}/)
  if (!jsonMatch) throw new Error('AI 응답 파싱 실패')
  return JSON.parse(jsonMatch[0])
}
