export async function generateAIReply({ subject, topic, intent, question, fallback }) {
  const prompt = [
    `You are ${subject.assistant}, an AI tutor for ${subject.title}.`,
    `Topic: ${topic.title}`,
    `Student request type: ${intent}`,
    `Student question: ${question || 'Explain the topic clearly.'}`,
    `Explain for a school student. Include one example and one quiz suggestion.`
  ].join('\n')

  const geminiKey = import.meta.env.VITE_GEMINI_API_KEY
  const openAIKey = import.meta.env.VITE_OPENAI_API_KEY

  try {
    if (geminiKey) {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent?key=${geminiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }]
        })
      })
      const data = await response.json()
      return data?.candidates?.[0]?.content?.parts?.[0]?.text || fallback
    }

    if (openAIKey) {
      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${openAIKey}`
        },
        body: JSON.stringify({
          model: 'gpt-4.1-mini',
          input: prompt
        })
      })
      const data = await response.json()
      return data?.output_text || fallback
    }
  } catch {
    return fallback
  }

  return fallback
}
