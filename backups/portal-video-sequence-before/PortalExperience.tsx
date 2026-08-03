import { useCallback, useEffect, useRef, useState } from 'react'
import { Pause, Play, X } from 'lucide-react'
import { useReducedMotion } from '../motion/reducedMotionContext'
import styles from './PortalExperience.module.css'

const VIDEO_URL = '/rodolfo-portal-walk.mp4'

export function PortalExperience() {
  const reduced = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [ready, setReady] = useState(false)
  const [paused, setPaused] = useState(false)
  const triggerRef = useRef<HTMLButtonElement | null>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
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
      setOpen(true)
    }
    document.addEventListener('click', intercept, true)
    return () => document.removeEventListener('click', intercept, true)
  }, [reduced])

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const video = videoRef.current
    if (video && !reduced) void video.play().catch(() => setPaused(true))
    return () => { document.body.style.overflow = previousOverflow }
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
    const video = videoRef.current
    if (!video) return
    if (video.paused) { void video.play(); setPaused(false) } else { video.pause(); setPaused(true) }
  }

  if (!open) return null
  return <div className={`${styles.overlay} ${ready ? styles.ready : ''}`} role="dialog" aria-modal="true" aria-label="Experiência do portal DevClub">
    <div className={styles.ambient} aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /><i /></div>
    <div className={styles.portal} aria-hidden="true"><i /><i /><i /><b /></div>
    {!reduced && <video ref={videoRef} className={styles.video} src={VIDEO_URL} muted playsInline preload="metadata" onEnded={() => setReady(true)} onTimeUpdate={event => { if (event.currentTarget.currentTime >= Math.max(1, event.currentTarget.duration - 3)) setReady(true) }} />}
    <img className={styles.desk} src="/media/rodolfo-desk-v2.png" alt="Rodolfo Mori sentado em uma mesa tecnológica usando roupa de astronauta" decoding="async" />
    <div className={styles.vignette} aria-hidden="true" />
    <div className={styles.welcome}>
      <p>DEVCLUB / SISTEMA ONLINE</p>
      <h2>Bem-vindo ao DevClub.</h2>
      <strong>O próximo passo da sua carreira começa aqui.</strong>
      <button type="button" onClick={() => restoreSite(true)}>Conhecer as formações <span aria-hidden="true">→</span></button>
    </div>
    <div className={styles.controls}>
      {!reduced && <button type="button" onClick={togglePlayback} aria-label={paused ? 'Reproduzir experiência' : 'Pausar experiência'}>{paused ? <Play /> : <Pause />}</button>}
      <button type="button" onClick={() => restoreSite(false)} aria-label="Fechar experiência"><X /></button>
    </div>
  </div>
}
