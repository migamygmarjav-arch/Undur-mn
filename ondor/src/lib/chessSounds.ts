let ctx: AudioContext | null = null

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null
  if (!ctx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AudioCtx()
  }
  return ctx
}

function beep(freq: number, duration: number, delay = 0, type: OscillatorType = 'sine', volume = 0.15) {
  const audioCtx = getCtx()
  if (!audioCtx) return
  const osc = audioCtx.createOscillator()
  const gain = audioCtx.createGain()
  osc.type = type
  osc.frequency.value = freq
  gain.gain.value = volume
  osc.connect(gain)
  gain.connect(audioCtx.destination)
  const startAt = audioCtx.currentTime + delay
  gain.gain.setValueAtTime(volume, startAt)
  gain.gain.exponentialRampToValueAtTime(0.001, startAt + duration)
  osc.start(startAt)
  osc.stop(startAt + duration)
}

export const chessSounds = {
  move: () => beep(320, 0.08, 0, 'triangle', 0.1),
  capture: () => beep(180, 0.12, 0, 'square', 0.12),
  win: () => {
    beep(523, 0.15, 0, 'triangle', 0.15)
    beep(659, 0.15, 0.12, 'triangle', 0.15)
    beep(784, 0.25, 0.24, 'triangle', 0.18)
  },
  lose: () => {
    beep(300, 0.2, 0, 'sawtooth', 0.1)
    beep(220, 0.3, 0.15, 'sawtooth', 0.1)
  },
  draw: () => beep(260, 0.25, 0, 'sine', 0.12),
}
