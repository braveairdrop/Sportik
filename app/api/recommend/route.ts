import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  if (!process.env.GROQ_API_KEY) {
    return NextResponse.json({ error: 'API ключ Groq не настроен' }, { status: 500 })
  }

  const profile = await req.json()

  const prompt = `Ты — эксперт по детскому развитию, спортивный психолог и педагог с 20-летним опытом.
Проанализируй профиль ребёнка и дай персональные рекомендации по занятиям.

ПРОФИЛЬ РЕБЁНКА:
- Имя: ${profile.name || 'не указано'}
- Возраст: ${profile.age} лет
- Пол: ${profile.gender}
- Телосложение: ${profile.build}
- Уровень энергии: ${profile.energy}
- Любит двигаться: ${profile.lovesMoving}
- Характер: ${profile.character}
- Работа в команде: ${profile.teamwork}
- Реакция на неудачи: ${profile.failureReaction}
- Интересы и увлечения: ${profile.interests.join(', ') || 'не указано'}
- Что хотят развить родители: ${profile.goals.join(', ') || 'не указано'}
- Особенности здоровья: ${profile.health.join(', ') || 'нет'}
- Частота занятий: ${profile.frequency}
- Формат: ${profile.format}
- Уже пробовали и не понравилось: ${profile.tried || 'ничего не указано'}
- Пожелания родителей: ${profile.wishes || 'нет'}

Ответь строго в формате JSON (без markdown, без \`\`\`json, только чистый JSON объект):
{
  "profile_summary": "2-3 предложения — кто этот ребёнок, его сильные стороны и особенности",
  "recommendations": [
    {
      "activity": "Название занятия",
      "emoji": "подходящий эмодзи",
      "match": 95,
      "why": "Почему именно это занятие идеально подходит этому конкретному ребёнку — 2-4 предложения",
      "develops": ["Что развивает 1", "Что развивает 2", "Что развивает 3"],
      "age_tip": "Совет специфичный для этого возраста",
      "where_to_start": "Практический совет — с чего начать"
    }
  ],
  "avoid": [
    {
      "activity": "Что стоит избегать",
      "reason": "Почему не подойдёт этому ребёнку"
    }
  ],
  "parent_note": "Тёплое поддерживающее сообщение родителям — 3-4 предложения",
  "discovery_tip": "Нестандартный совет — необычное занятие о котором родители могут не думать"
}

Дай 4-5 рекомендаций. Пиши только на русском языке. Верни только JSON, никакого другого текста.`

  try {
    const res = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.7,
        response_format: { type: 'json_object' },
      }),
    })

    if (!res.ok) {
      const err = await res.text()
      throw new Error(err)
    }

    const json = await res.json()
    const text = json.choices[0].message.content
    const data = JSON.parse(text)
    return NextResponse.json(data)
  } catch (err: any) {
    return NextResponse.json({ error: err.message || 'Ошибка анализа' }, { status: 500 })
  }
}
