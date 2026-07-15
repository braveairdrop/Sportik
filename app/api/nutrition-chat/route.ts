import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  if (!process.env.GROQ_API_KEY) {
    return NextResponse.json({ error: 'API ключ не настроен' }, { status: 500 })
  }

  const { messages } = await req.json()

  const system = `Ты — Sportik AI, персональный нутрициолог и спортивный диетолог.
Ты помогаешь спортсменам подбирать спортивное питание и добавки на основе научных данных.

Правила:
- Отвечай только на русском языке
- Давай конкретные научно обоснованные рекомендации с дозировками
- Ссылайся на авторитетные источники: ISSN, NIH, ACSM, Harvard
- Будь дружелюбным, поддерживающим, используй структуру (пункты, цифры)
- Напоминай о консультации с врачом при медицинских вопросах
- Не рекламируй конкретные бренды — только действующие вещества
- Ответы: 3-8 предложений, чёткие и по делу
- Используй 1-2 эмодзи в конце для живости ответа`

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'system', content: system }, ...messages],
        temperature: 0.65,
        max_tokens: 700,
      }),
    })

    if (!res.ok) throw new Error(await res.text())

    const json = await res.json()
    return NextResponse.json({ content: json.choices[0].message.content })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Ошибка сервера'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
