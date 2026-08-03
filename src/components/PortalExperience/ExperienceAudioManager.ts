const PORTAL_AUDIO_SRC = "/media/portal-audio.mp3";

export class ExperienceAudioManager {
  private portalAudio: HTMLAudioElement | null = null
  private fadeTimer: number | null = null
  private fadeFrame: number | null = null
  private finalLoopHandler: (() => void) | null = null
  private muted = false

  setMuted(muted: boolean) {
    this.muted = muted
    if (this.portalAudio) this.portalAudio.muted = muted
  }

  async playOpening() {
    this.stopPortalAudio()
    const audio = new Audio(PORTAL_AUDIO_SRC)
    audio.volume = 0.42
    audio.currentTime = 0
    audio.loop = false
    audio.muted = this.muted
    this.portalAudio = audio
    await audio.play()
  }

  startSpiral() {
    if (!this.portalAudio?.paused) return
    if (this.portalAudio.ended) this.portalAudio.currentTime = 0
    void this.portalAudio.play().catch(() => undefined)
  }

  stopTransition() { /* music continues through the traversal */ }

  playLogo() { /* music continues through the logo */ }

  startFinalAmbience() {
    if (!this.portalAudio) return
    const audio = this.portalAudio
    this.finalLoopHandler = () => {
      if (!this.portalAudio || !Number.isFinite(audio.duration)) return
      audio.currentTime = Math.max(0, audio.duration - 6)
      void audio.play().catch(() => undefined)
    }
    audio.addEventListener('ended', this.finalLoopHandler)
    if (audio.ended && Number.isFinite(audio.duration)) {
      audio.currentTime = Math.max(0, audio.duration - 6)
      void audio.play().catch(() => undefined)
    }
    this.fadeTimer = window.setTimeout(() => {
      const audio = this.portalAudio
      if (!audio) return
      if (this.finalLoopHandler) {
        audio.removeEventListener('ended', this.finalLoopHandler)
        this.finalLoopHandler = null
      }
      const initialVolume = audio.volume
      const startedAt = performance.now()
      const fade = (now: number) => {
        const progress = Math.min(1, (now - startedAt) / 1000)
        audio.volume = initialVolume * (1 - progress)
        if (progress < 1) this.fadeFrame = requestAnimationFrame(fade)
        else this.stopPortalAudio()
      }
      this.fadeFrame = requestAnimationFrame(fade)
    }, 5000)
  }

  stopAll() {
    this.stopPortalAudio()
    this.portalAudio = null
  }

  private stopPortalAudio() {
    if (this.fadeTimer !== null) window.clearTimeout(this.fadeTimer)
    if (this.fadeFrame !== null) cancelAnimationFrame(this.fadeFrame)
    this.fadeTimer = null
    this.fadeFrame = null
    if (this.portalAudio && this.finalLoopHandler) this.portalAudio.removeEventListener('ended', this.finalLoopHandler)
    this.finalLoopHandler = null
    if (!this.portalAudio) return
    this.portalAudio.pause()
    this.portalAudio.currentTime = 0
  }
}
