import { useState } from 'react'
import Card from './Card'
import { quoteOfTheDay } from '../data/motivation'

export default function MotivationCard() {
  const [speaking, setSpeaking] = useState(false)
  const quote = quoteOfTheDay()

  function speak() {
    if (typeof window === 'undefined' || !window.speechSynthesis) return
    window.speechSynthesis.cancel()
    const utter = new SpeechSynthesisUtterance(quote)
    utter.lang = 'mn-MN'
    utter.rate = 0.95
    utter.onstart = () => setSpeaking(true)
    utter.onend = () => setSpeaking(false)
    utter.onerror = () => setSpeaking(false)
    window.speechSynthesis.speak(utter)
  }

  return (
    <Card className="bg-grad-primary !border-0 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{ backgroundImage: 'radial-gradient(circle at 90% 0%, white 0%, transparent 45%)' }}
      />
      <div className="relative flex items-start gap-3">
        <span className="text-2xl shrink-0">💬</span>
        <div className="flex-1 min-w-0">
          <p className="text-[11px] font-semibold text-white/70 uppercase tracking-wide">Өнөөдрийн урам зориг</p>
          <p className="text-white font-display font-semibold text-sm mt-1 leading-relaxed">{quote}</p>
        </div>
        <button
          onClick={speak}
          aria-label="Дуугаар унших"
          title="Дуугаар унших"
          className={`w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white shrink-0 transition-colors ${
            speaking ? 'animate-pulse' : ''
          }`}
        >
          {speaking ? '🔊' : '🔈'}
        </button>
      </div>
    </Card>
  )
}
