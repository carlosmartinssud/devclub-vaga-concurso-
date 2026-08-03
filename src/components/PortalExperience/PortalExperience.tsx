import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX, X } from 'lucide-react'
import { useReducedMotion } from '../motion/reducedMotionContext'
import styles from './PortalExperience.module.css'
import { useExperienceAudio } from './useExperienceAudio'

const INTRO_VIDEO_URL = '/media/devclub-intro-corredor.mp4'
const PORTAL_VIDEO_URL = '/media/rodolfo-portal-fixed.mp4'
const PORTAL_END_BEFORE_EXTERIOR = 7.45
const CORRIDOR_START_TIME = 41
const CORRIDOR_END_TIME = 81
const FINGER_TRIGGER_TIME = 62.8
const FINGER_FREEZE_DURATION = 200
const LOGO_START = 36.5
const LOGO_END = 40.5
const PORTAL_SEQUENCE = ['video-corredor', 'portal-exato', 'logo-devclub', 'rodolfo-na-mesa'] as const
type PortalStage = typeof PORTAL_SEQUENCE[number]
type ExperienceMode = 'default' | 'history'

const aguardarEvento = (video: HTMLVideoElement, eventName: 'loadedmetadata' | 'seeked') => new Promise<void>((resolve) => {
  if (eventName === 'loadedmetadata' && video.readyState >= 1) { resolve(); return }
  video.addEventListener(eventName, () => resolve(), { once: true })
})

const posicionarVideo = (video: HTMLVideoElement, time: number) => new Promise<void>((resolve) => {
  video.addEventListener('seeked', () => resolve(), { once: true })
  video.currentTime = time
})

export function PortalExperience() {
  const reduced = useReducedMotion()
  const { audio, muted, toggleMuted } = useExperienceAudio()
  const [open, setOpen] = useState(false)
  const [stage, setStage] = useState<PortalStage>(PORTAL_SEQUENCE[0])
  const [paused, setPaused] = useState(false)
  const [videoError, setVideoError] = useState(false)
  const [, setVideoReady] = useState(false)
  const [fingerPulse, setFingerPulse] = useState(false)
  const modeRef = useRef<ExperienceMode>('default')
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const portalVideoRef = useRef<HTMLVideoElement>(null)
  const replayingRef = useRef(false)
  const fingerTriggerActivated = useRef(false)

  const begin = useCallback((trigger: HTMLButtonElement | null, mode: ExperienceMode) => {
    triggerRef.current = trigger
    modeRef.current = mode
    setStage(PORTAL_SEQUENCE[0])
    setPaused(false)
    setVideoError(false)
    setVideoReady(false)
    setFingerPulse(false)
    fingerTriggerActivated.current = false
    if (muted) { audio.setMuted(false); toggleMuted() }
    setOpen(true)
  }, [audio, muted, toggleMuted])

  useEffect(() => {
    const intercept = (event: MouseEvent) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLButtonElement>('.physical-button')
      if (!target || replayingRef.current) return
      event.preventDefault()
      event.stopPropagation()
      event.stopImmediatePropagation()
      begin(target, 'default')
    }
    document.addEventListener('click', intercept, true)
    return () => document.removeEventListener('click', intercept, true)
  }, [begin])

  useEffect(() => {
    const openFromExternalCommand = (event: Event) => {
      const detail = (event as CustomEvent<{ mode?: ExperienceMode }>).detail
      begin(null, detail?.mode === 'history' ? 'history' : 'default')
    }
    window.addEventListener('devclub:portal-open', openFromExternalCommand)
    return () => window.removeEventListener('devclub:portal-open', openFromExternalCommand)
  }, [begin])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { audio.stopAll(); document.body.style.overflow = previousOverflow }
  }, [audio, open])

  useEffect(() => {
    if (!open || stage === 'rodolfo-na-mesa') return
    const video = portalVideoRef.current
    if (!video) return
    let cancelled = false
    const prepareAndPlay = async () => {
      video.pause()
      await aguardarEvento(video, 'loadedmetadata')
      const startTime = stage === 'video-corredor' ? CORRIDOR_START_TIME : stage === 'logo-devclub' ? LOGO_START : 0
      video.volume = 0
      video.muted = true
      if (startTime > 0) {
        await posicionarVideo(video, startTime)
      } else video.currentTime = 0
      if (cancelled) return
      setVideoReady(true)
      if (stage === 'portal-exato') audio.startSpiral()
      if (stage === 'logo-devclub') audio.playLogo()
      await video.play()
      if (!cancelled) setPaused(false)
    }
    void prepareAndPlay().catch(() => { if (!cancelled) { setPaused(true); setVideoError(true) } })
    return () => { cancelled = true }
  }, [audio, open, stage])

  const restoreSite = useCallback((scrollToCourses: boolean) => {
    setOpen(false)
    replayingRef.current = true
    window.setTimeout(() => {
      triggerRef.current?.click()
      replayingRef.current = false
      if (scrollToCourses) window.setTimeout(() => document.querySelector('#formacoes')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }), reduced ? 250 : 650)
    }, reduced ? 30 : 350)
  }, [reduced])

  const togglePlayback = () => {
    const video = portalVideoRef.current
    if (!video || stage === 'rodolfo-na-mesa') return
    if (video.paused) {
      if (videoError) { video.muted = true; video.volume = 0; video.currentTime = stage === 'video-corredor' ? CORRIDOR_START_TIME : stage === 'logo-devclub' ? LOGO_START : 0 }
      void video.play().then(() => { setVideoReady(true); setPaused(false); setVideoError(false) }).catch(() => setVideoError(true))
    } else { video.pause(); setPaused(true) }
  }

  const toggleSound = () => {
    toggleMuted()
    if (portalVideoRef.current) portalVideoRef.current.muted = true
  }

  if (!open) return null
  const final = stage === 'rodolfo-na-mesa'
  const activeVideoUrl = stage === 'portal-exato' ? PORTAL_VIDEO_URL : `${INTRO_VIDEO_URL}#t=${stage === 'video-corredor' ? CORRIDOR_START_TIME : LOGO_START}`
  return <div className={`${styles.overlay} ${styles[stage]} ${final ? styles.ready : ''}`} role="dialog" aria-modal="true" aria-label="Experiência do portal DevClub">
    {!final && <video key={`${stage}-${activeVideoUrl}`} ref={portalVideoRef} className={styles.portalVideo} src={activeVideoUrl} playsInline preload="auto" controls={false} onTimeUpdate={event => {
      const time = event.currentTarget.currentTime
      if (stage === 'portal-exato' && time >= PORTAL_END_BEFORE_EXTERIOR) { event.currentTarget.pause(); audio.stopTransition(); setVideoReady(false); setStage(PORTAL_SEQUENCE[2]); window.dispatchEvent(new CustomEvent('devclub:portal-traversed', { detail: { mode: modeRef.current } })) }
      if (stage === 'video-corredor') {
        event.currentTarget.volume = 0
        if (time >= FINGER_TRIGGER_TIME && !fingerTriggerActivated.current) {
          fingerTriggerActivated.current = true
          event.currentTarget.pause()
          setPaused(true)
          setFingerPulse(true)
          void audio.playOpening().catch(() => undefined)
          window.setTimeout(() => {
            setFingerPulse(false)
            setVideoReady(false)
            setStage(PORTAL_SEQUENCE[1])
          }, FINGER_FREEZE_DURATION)
          return
        }
        if (time >= CORRIDOR_END_TIME) { event.currentTarget.pause(); setVideoReady(false); setStage(PORTAL_SEQUENCE[1]) }
      }
      if (stage === 'logo-devclub' && time >= LOGO_END) { event.currentTarget.pause(); setVideoReady(false); audio.startFinalAmbience(); setStage(PORTAL_SEQUENCE[3]) }
    }} onEnded={() => {
      setVideoReady(false)
      if (stage === 'portal-exato') { audio.stopTransition(); setStage(PORTAL_SEQUENCE[2]); window.dispatchEvent(new CustomEvent('devclub:portal-traversed', { detail: { mode: modeRef.current } })) }
      else if (stage === 'video-corredor') setStage(PORTAL_SEQUENCE[1])
      else { audio.startFinalAmbience(); setStage(PORTAL_SEQUENCE[3]) }
    }} onError={() => { setPaused(true); setVideoError(true) }} />}
    {videoError && <div className={styles.mediaFallback} role="alert"><p>Não foi possível carregar o vídeo.</p><button type="button" onClick={togglePlayback}>Tentar novamente</button><button type="button" onClick={() => restoreSite(false)}>Pular experiência</button></div>}
    {final && <img className={styles.desk} src="/media/rodolfo-desk-v2.png" alt="Rodolfo Mori sentado em uma mesa tecnológica usando roupa de astronauta" decoding="async" />}
    {!final && <div className={styles.portalBrand} aria-label="DEVCLUB"><span aria-hidden="true">&lt;/&gt;</span><strong>DEVCLUB</strong></div>}
    {fingerPulse && <div className={styles.fingerPulse} aria-hidden="true"><i /><i /><i /><b /><b /><b /><span>DEVCLUB</span></div>}
    <div className={styles.vignette} aria-hidden="true" />
    {final && <div className={styles.welcome}>
      <p>DEVCLUB / SISTEMA ONLINE</p>
      <h2>Agora é sua vez.</h2>
      <strong>Conheça as formações e comece sua jornada no DevClub.</strong>
      <button type="button" onClick={() => restoreSite(true)}>Começar minha jornada <span aria-hidden="true">→</span></button>
    </div>}
    <div className={styles.controls}>
      <button type="button" onClick={toggleSound} aria-label={muted ? 'Ligar som da experiência' : 'Desligar som da experiência'}>{muted ? <VolumeX /> : <Volume2 />}</button>
      {!final && <button type="button" onClick={togglePlayback} aria-label={paused ? 'Reproduzir experiência' : 'Pausar experiência'}>{paused ? <Play /> : <Pause />}</button>}
      <button type="button" onClick={() => restoreSite(false)} aria-label="Fechar experiência"><X /></button>
    </div>
  </div>
}
