import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play, X } from 'lucide-react'
import { useReducedMotion } from '../motion/reducedMotionContext'
import styles from './PortalExperience.module.css'

const YOUTUBE_VIDEO_ID = 'iT3QW1LqvQw'

type YouTubePlayer = { playVideo: () => void; pauseVideo: () => void; mute: () => void; getPlayerState: () => number; destroy: () => void }
type YouTubeEvent = { target: YouTubePlayer; data: number }
declare global { interface Window { YT?: { Player: new (element: HTMLElement, options: Record<string, unknown>) => YouTubePlayer }; onYouTubeIframeAPIReady?: () => void } }

const loadYouTube = () => new Promise<void>((resolve) => {
  if (window.YT?.Player) { resolve(); return }
  const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]')
  const previous = window.onYouTubeIframeAPIReady
  window.onYouTubeIframeAPIReady = () => { previous?.(); resolve() }
  if (!existing) { const script = document.createElement('script'); script.src = 'https://www.youtube.com/iframe_api'; script.async = true; document.head.appendChild(script) }
})

export function PortalExperience() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [paused, setPaused] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const youtubeHostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<YouTubePlayer | null>(null)
  const replayingRef = useRef(false)

  useEffect(() => {
    const intercept = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('.physical-button')
      if (!target || replayingRef.current) return
      event.preventDefault()
      event.stopPropagation()
      event.stopImmediatePropagation()
      triggerRef.current = target
      setReady(reduced)
      setPlaying(false)
      setPaused(false)
      setOpen(true)
    }
    document.addEventListener('click', intercept, true)
    return () => document.removeEventListener('click', intercept, true)
  }, [reduced])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const startTimer = window.setTimeout(() => {
      if (!youtubeHostRef.current || reduced) return
      setPlaying(true)
      void loadYouTube().then(() => {
        if (!youtubeHostRef.current || !window.YT?.Player) return
        playerRef.current = new window.YT.Player(youtubeHostRef.current, {
          videoId: YOUTUBE_VIDEO_ID,
          playerVars: { autoplay: 1, controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3, modestbranding: 1, playsinline: 1, rel: 0 },
          events: {
            onReady: (event: YouTubeEvent) => { event.target.mute(); event.target.playVideo(); setPaused(false) },
            onStateChange: (event: YouTubeEvent) => { if (event.data === 0) setReady(true) },
          },
        })
      }).catch(() => setPaused(true))
    }, reduced ? 0 : 1900)
    return () => { clearTimeout(startTimer); playerRef.current?.destroy(); playerRef.current = null; document.body.style.overflow = previousOverflow }
  }, [open, reduced])

  const restoreSite = useCallback((scrollToCourses: boolean) => {
    setOpen(false)
    setReady(false)
    replayingRef.current = true
    window.setTimeout(() => {
      triggerRef.current?.click()
      replayingRef.current = false
      if (scrollToCourses) window.setTimeout(() => document.querySelector('#formacoes')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }), reduced ? 250 : 1700)
    }, reduced ? 30 : 650)
  }, [reduced])

  const togglePlayback = () => {
    const player = playerRef.current
    if (!player) return
    if (player.getPlayerState() === 1) { player.pauseVideo(); setPaused(true) } else { player.playVideo(); setPaused(false) }
  }

  if (!open) return null
  return <div className={`${styles.overlay} ${playing ? styles.playing : ''} ${ready ? styles.ready : ''}`} role="dialog" aria-modal="true" aria-label="Experiência do portal DevClub">
    <div className={styles.ambient} aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
    <div className={styles.portal} aria-hidden="true"><i /><i /><i /><b /></div>
    {!reduced && <div ref={youtubeHostRef} className={styles.video} />}
    <img className={styles.desk} src="/media/rodolfo-desk-v2.png" alt="Rodolfo Mori sentado em uma mesa tecnológica usando roupa de astronauta" decoding="async" />
    <div className={styles.arrivalPortal} aria-hidden="true"><i /><i /><i /><b /></div>
    <div className={styles.vignette} aria-hidden="true" />
    <div className={styles.welcome}>
      <p>DEVCLUB / SISTEMA ONLINE</p>
      <h2>Agora é sua vez.</h2>
      <strong>Entre para o DevClub e construa o futuro da tecnologia.</strong>
      <button type="button" onClick={() => restoreSite(true)}>Começar agora <span aria-hidden="true">→</span></button>
    </div>
    <div className={styles.controls}>
      {!reduced && <button type="button" onClick={togglePlayback} aria-label={paused ? 'Reproduzir experiência' : 'Pausar experiência'}>{paused ? <Play /> : <Pause />}</button>}
      <button type="button" onClick={() => restoreSite(false)} aria-label="Fechar experiência"><X /></button>
    </div>
  </div>
}
