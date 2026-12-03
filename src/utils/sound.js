export const SOUND_STORAGE_KEY = 'reflex_sound_enabled_v1'

let sharedAudioContext = null

function getStorage(storageOverride) {
  if (storageOverride) {
    return storageOverride
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      return window.localStorage
    }
  } catch {
    return null
  }
  return null
}

export function loadSoundPreference(storageOverride) {
  const storage = getStorage(storageOverride)
  if (!storage) {
    return true
  }
  try {
    const raw = storage.getItem(SOUND_STORAGE_KEY)
    if (raw === null) {
      return true
    }
    if (raw === 'false' || raw === '0') {
      return false
    }
    if (raw === 'true' || raw === '1') {
      return true
    }
    const parsed = JSON.parse(raw)
    return typeof parsed === 'boolean' ? parsed : true
  } catch {
    return true
  }
}

export function saveSoundPreference(enabled, storageOverride) {
  const storage = getStorage(storageOverride)
  if (!storage) {
    return false
  }
  try {
    storage.setItem(SOUND_STORAGE_KEY, JSON.stringify(Boolean(enabled)))
    return true
  } catch {
    return false
  }
}

function getAudioContext() {
  if (typeof window === 'undefined') {
    return null
  }
  const AudioCtx = window.AudioContext || window.webkitAudioContext
  if (!AudioCtx) {
    return null
  }
  if (!sharedAudioContext) {
    try {
      sharedAudioContext = new AudioCtx()
    } catch {
      return null
    }
  }
  return sharedAudioContext
}

export function unlockAudio() {
  const ctx = getAudioContext()
  if (!ctx) {
    return
  }
  if (ctx.state === 'suspended') {
    try {
      const maybePromise = ctx.resume()
      if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch(() => {})
      }
    } catch {
      // Ignore autoplay restriction errors.
    }
  }
}

function scheduleTone({
  frequency,
  endFrequency,
  duration = 0.08,
  type = 'sine',
  gain = 0.06,
  delay = 0,
}) {
  const ctx = getAudioContext()
  if (!ctx) {
    return
  }

  try {
    if (ctx.state === 'suspended') {
      const maybePromise = ctx.resume()
      if (maybePromise && typeof maybePromise.catch === 'function') {
        maybePromise.catch(() => {})
      }
    }

    const startTime = ctx.currentTime + delay
    const stopTime = startTime + duration

    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.type = type
    oscillator.frequency.setValueAtTime(frequency, startTime)
    if (typeof endFrequency === 'number' && endFrequency !== frequency) {
      oscillator.frequency.exponentialRampToValueAtTime(
        Math.max(20, endFrequency),
        stopTime,
      )
    }

    gainNode.gain.setValueAtTime(0.0001, startTime)
    gainNode.gain.linearRampToValueAtTime(gain, startTime + 0.01)
    gainNode.gain.exponentialRampToValueAtTime(0.0001, stopTime)

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    oscillator.start(startTime)
    oscillator.stop(stopTime + 0.01)
  } catch {
    // Fail silently if audio playback is blocked or unsupported.
  }
}

export function playStartSound(enabled) {
  if (!enabled) {
    return
  }
  unlockAudio()
  scheduleTone({
    frequency: 420,
    endFrequency: 520,
    duration: 0.065,
    type: 'triangle',
    gain: 0.05,
  })
}

export function playSignalSound(enabled) {
  if (!enabled) {
    return
  }
  scheduleTone({
    frequency: 880,
    endFrequency: 1046.5,
    duration: 0.095,
    type: 'sine',
    gain: 0.075,
  })
}

export function playSuccessSound(enabled) {
  if (!enabled) {
    return
  }
  scheduleTone({
    frequency: 587.33,
    duration: 0.07,
    type: 'sine',
    gain: 0.06,
    delay: 0,
  })
  scheduleTone({
    frequency: 880,
    duration: 0.1,
    type: 'sine',
    gain: 0.065,
    delay: 0.06,
  })
}

export function playFalseStartSound(enabled) {
  if (!enabled) {
    return
  }
  scheduleTone({
    frequency: 220,
    endFrequency: 150,
    duration: 0.15,
    type: 'triangle',
    gain: 0.075,
  })
}
