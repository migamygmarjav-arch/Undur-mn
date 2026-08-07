import type { VercelRequest, VercelResponse } from '@vercel/node'

// Энэ файл Vercel дээр АВТОМАТААР "серверийн функц" болж ажилладаг (frontend
// bundle-д ОРОХГҮЙ). API key-г энд ЗӨВХӨН серверийн орчинд унших боломжтой —
// browser-т хэзээ ч ил гардаггүй. Key-г Vercel Dashboard → Settings →
// Environment Variables → "ANTHROPIC_API_KEY" (VITE_ угтваргүйгээр!) гэж тавина.

interface AnalyzeRequestBody {
  questionnaire: Record<string, unknown>
  scores: {
    sleepScore: number
    nutritionScore: number
    activityScore: number
    habitScore: number
  }
}

function buildPrompt(body: AnalyzeRequestBody): string {
  const q = body.questionnaire as Record<string, unknown>
  const s = body.scores
  return `Чи бол хүүхэд, өсвөр насныханд зориулсан эрүүл өсөлтийн платформын AI дасгалжуулагч. Доорх асуулгын хариулт, тооцоолсон оноог үзээд, хэрэглэгчид зориулсан хувийн зөвлөмж гарга.

Нас: ${q.age}, Хүйс: ${q.gender}
Унтах цаг: ${q.sleepTime}, Унтах үргэлжлэх хугацаа: ${q.sleepDuration} цаг
Дасгал хийх давтамж: ${q.exerciseFrequency}
Хоолны төрөл: ${Array.isArray(q.nutrition) ? q.nutrition.join(', ') : ''}
Усны хэрэглээ: ${q.waterIntake} литр
Нарны гэрэлтэй харьцах: ${q.sunlightExposure}
Дэлгэцийн цаг: ${q.screenTime} цаг
Зорилго: ${q.goal}

Тооцоолсон оноо (0-100): Унтах ${s.sleepScore}, Хоол ${s.nutritionScore}, Идэвх ${s.activityScore}, Дадал зуршил ${s.habitScore}

Дараах JSON бүтэцтэй, ЗӨВХӨН JSON (өөр текстгүй) хариул:
{
  "strengths": ["2-3 давуу тал, Монгол хэлээр, тус бүр 1 өгүүлбэр"],
  "weaknesses": ["2-3 сайжруулах шаардлагатай тал, Монгол хэлээр"],
  "advice": ["3-4 тодорхой, хэрэгжүүлэхэд хялбар зөвлөмж, Монгол хэлээр"]
}

ЧУХАЛ: Өндөр нэмэгдэхийг хэзээ ч бүү амлаарай, баталгаажуулж болохгүй. Зөвхөн эрүүл дадал зуршлыг дэмжих зөвлөмж өг. Эмнэлгийн онош бүү тавь.`
}

function extractJson(text: string): unknown {
  const cleaned = text.replace(/```json|```/g, '').trim()
  return JSON.parse(cleaned)
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' })
    return
  }

  const apiKey = process.env.ANTHROPIC_API_KEY
  if (!apiKey) {
    res.status(200).json({ available: false })
    return
  }

  try {
    const body = req.body as AnalyzeRequestBody
    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-5',
        max_tokens: 700,
        messages: [{ role: 'user', content: buildPrompt(body) }],
      }),
    })

    if (!anthropicRes.ok) {
      res.status(200).json({ available: false })
      return
    }

    const data = await anthropicRes.json()
    const text = (data.content ?? []).map((c: { text?: string }) => c.text ?? '').join('\n')
    const parsed = extractJson(text) as {
      strengths?: string[]
      weaknesses?: string[]
      advice?: string[]
    }

    if (!Array.isArray(parsed.strengths) || !Array.isArray(parsed.weaknesses) || !Array.isArray(parsed.advice)) {
      res.status(200).json({ available: false })
      return
    }

    res.status(200).json({
      available: true,
      strengths: parsed.strengths.slice(0, 4),
      weaknesses: parsed.weaknesses.slice(0, 4),
      advice: parsed.advice.slice(0, 4),
    })
  } catch (err) {
    console.error('AI analyze function error', err)
    res.status(200).json({ available: false })
  }
}
