import { useEffect, useRef, useState } from 'react'

/** Дуу асаах/унтраах товч + Web Audio API-аар синтезжүүлсэн сансрын чимээ.
 *  Автомат тоглодоггүй (browser autoplay policy-г хүндэтгэсэн) — хэрэглэгч
 *  товчоо дарж эхлүүлнэ. */
export default function SpaceAmbience() {
  const [on, setOn] = useState(false)
  const ctxRef = useRef<AudioContext | null>(null)
  const nodesRef = useRef<{ osc: OscillatorNode; gain: GainNode }[]>([])
  const masterGainRef = useRef<GainNode | null>(null)

  useEffect(() => {
    return () => {
      stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function start() {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    const ctx = new AudioCtx()
    ctxRef.current = ctx

    const master = ctx.createGain()
    master.gain.value = 0
    master.connect(ctx.destination)
    masterGainRef.current = master
    master.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 1.5)

    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 500
    filter.connect(master)

    const freqs = [55, 82.5, 110, 138]
    nodesRef.current = freqs.map((f, i) => {
      const osc = ctx.createOscillator()
      osc.type = i % 2 === 0 ? 'sine' : 'triangle'
      osc.frequency.value = f

      const lfo = ctx.createOscillator()
      lfo.frequency.value = 0.05 + i * 0.02
      const lfoGain = ctx.createGain()
      lfoGain.gain.value = 3
      lfo.connect(lfoGain)
      lfoGain.connect(osc.frequency)
      lfo.start()

      const gain = ctx.createGain()
      gain.gain.value = 0.5 / freqs.length
      osc.connect(gain)
      gain.connect(filter)
      osc.start()
      return { osc, gain }
    })
  }

  function stop() {
    const ctx = ctxRef.current
    const master = masterGainRef.current
    if (ctx && master) {
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8)
      setTimeout(() => {
        nodesRef.current.forEach((n) => n.osc.stop())
        ctx.close()
      }, 900)
    }
    ctxRef.current = null
    masterGainRef.current = null
    nodesRef.current = []
  }

  function toggle() {
    if (on) {
      stop()
      setOn(false)
    } else {
      start()
      setOn(true)
    }
  }

  return (
    <button
      onClick={toggle}
      className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white text-sm transition-colors"
      aria-label="Сансрын чимээ асаах/унтраах"
      title="Сансрын чимээ"
    >
      {on ? '🔊' : '🔈'}
    </button>
  )
}
