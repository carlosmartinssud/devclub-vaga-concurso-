import { useCallback, useEffect, useState } from 'react'
import { ExperienceAudioManager } from './ExperienceAudioManager'

const SOUND_PREFERENCE = 'devclub-experience-sound'

export function useExperienceAudio() {
  const [audio] = useState(() => new ExperienceAudioManager())
  const [muted, setMutedState] = useState(() => sessionStorage.getItem(SOUND_PREFERENCE) === 'muted')

  useEffect(() => {
    audio.setMuted(muted)
    sessionStorage.setItem(SOUND_PREFERENCE, muted ? 'muted' : 'enabled')
  }, [audio, muted])

  useEffect(() => () => audio.stopAll(), [audio])

  const toggleMuted = useCallback(() => setMutedState(value => !value), [])

  return { audio, muted, toggleMuted }
}
