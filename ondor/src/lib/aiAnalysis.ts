import type { QuestionnaireData } from '../types'

export interface AIInsights {
  strengths: string[]
  weaknesses: string[]
  advice: string[]
}

interface AnalyzeApiResponse {
  available: boolean
  strengths?: string[]
  weaknesses?: string[]
  advice?: string[]
}

/** /api/analyze (Vercel serverless function) руу хүсэлт илгээнэ — Anthropic
 *  API key нь зөвхөн серверийн орчинд (Vercel Environment Variables) байрлаж,
 *  browser-т хэзээ ч ил гардаггүй. Локал `npm run dev` (зөвхөн Vite) дээр энэ
 *  endpoint байхгүй тул автоматаар дүрэмд суурилсан текст рүү шилждэг —
 *  жинхэнэ AI-г турших бол `vercel dev` ашиглах эсвэл Vercel дээр deploy
 *  хийгээд `ANTHROPIC_API_KEY`-г Environment Variables-д тавина уу. */
export async function generateAIInsights(
  q: QuestionnaireData,
  scores: { sleepScore: number; nutritionScore: number; activityScore: number; habitScore: number }
): Promise<AIInsights | null> {
  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ questionnaire: q, scores }),
    })
    if (!response.ok) return null

    const data = (await response.json()) as AnalyzeApiResponse
    if (!data.available || !data.strengths || !data.weaknesses || !data.advice) return null

    return { strengths: data.strengths, weaknesses: data.weaknesses, advice: data.advice }
  } catch (err) {
    console.error('AI analysis request failed, falling back to rule-based text', err)
    return null
  }
}
