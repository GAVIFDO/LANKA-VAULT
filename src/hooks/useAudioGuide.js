import { useCallback, useEffect, useRef, useState } from 'react'

function pickVoice(synth) {
  const voices = synth.getVoices?.() || []
  return (
    voices.find((v) => v.lang?.toLowerCase().startsWith('en-gb')) ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('en-us')) ||
    voices.find((v) => v.lang?.toLowerCase().startsWith('en')) ||
    null
  )
}

export function useAudioGuide() {
  const supported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined'

  const [activeId, setActiveId] = useState(null)
  const [paused, setPaused] = useState(false)
  const tokenRef = useRef(0)

  const stop = useCallback(() => {
    tokenRef.current += 1
    if (supported) window.speechSynthesis.cancel()
    setActiveId(null)
    setPaused(false)
  }, [supported])

  const play = useCallback(
    (text, id) => {
      if (!supported || !text) return
      const synth = window.speechSynthesis
      const token = tokenRef.current + 1
      tokenRef.current = token

      synth.cancel()

      const utterance = new window.SpeechSynthesisUtterance(text)
      const voice = pickVoice(synth)
      if (voice) utterance.voice = voice
      utterance.rate = 0.94
      utterance.pitch = 1

      const finish = () => {
        if (tokenRef.current !== token) return
        setActiveId(null)
        setPaused(false)
      }

      utterance.onend = finish
      utterance.onerror = finish

      setActiveId(id)
      setPaused(false)
      synth.speak(utterance)
    },
    [supported],
  )

  const pause = useCallback(() => {
    if (!supported) return
    const synth = window.speechSynthesis
    if (synth.speaking && !synth.paused) {
      synth.pause()
      setPaused(true)
    }
  }, [supported])

  const resume = useCallback(() => {
    if (!supported) return
    const synth = window.speechSynthesis
    if (synth.paused) {
      synth.resume()
      setPaused(false)
    }
  }, [supported])

  const togglePause = useCallback(() => {
    if (paused) resume()
    else pause()
  }, [paused, pause, resume])

  useEffect(() => {
    if (!supported) return undefined
    return () => {
      tokenRef.current += 1
      window.speechSynthesis.cancel()
    }
  }, [supported])

  return { supported, activeId, paused, play, pause, resume, togglePause, stop }
}
