import { useCallback, useState } from 'react'
import {
  loadSoundPreference,
  saveSoundPreference,
  unlockAudio,
} from '../utils/sound.js'

export function useSoundPreference(storageOverride) {
  const [soundEnabled, setSoundEnabled] = useState(() =>
    loadSoundPreference(storageOverride),
  )

  const toggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev
      saveSoundPreference(next, storageOverride)
      if (next) {
        unlockAudio()
      }
      return next
    })
  }, [storageOverride])

  return {
    soundEnabled,
    toggleSound,
  }
}
