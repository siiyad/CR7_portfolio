import { useEffect, useRef, useState } from 'react'
import { Maximize, Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react'

interface VideoPlayerProps {
  mp4: string
  webm?: string
  poster: string
  title: string
  caption?: string
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const whole = Math.floor(seconds)
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`
}

/**
 * Mode A — a native HTML5 documentary player with real controls.
 * - pauses automatically when scrolled out of view
 * - full keyboard support on the player region
 * - never autoplays
 * - shows a spinner while buffering and a recoverable error state
 */
export function VideoPlayer({ mp4, webm, poster, title, caption }: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [duration, setDuration] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [buffered, setBuffered] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onTime = () => setCurrentTime(video.currentTime)
    const onDuration = () => setDuration(video.duration)
    const onWaiting = () => setLoading(true)
    const onPlaying = () => {
      setLoading(false)
      setPlaying(true)
    }
    const onPause = () => setPlaying(false)
    const onProgress = () => {
      if (video.buffered.length > 0) setBuffered(video.buffered.end(video.buffered.length - 1))
    }
    const onError = () => {
      setLoading(false)
      setError(true)
    }

    video.addEventListener('timeupdate', onTime)
    video.addEventListener('loadedmetadata', onDuration)
    video.addEventListener('waiting', onWaiting)
    video.addEventListener('playing', onPlaying)
    video.addEventListener('pause', onPause)
    video.addEventListener('progress', onProgress)
    video.addEventListener('error', onError)

    const shell = shellRef.current
    let observer: IntersectionObserver | undefined
    if (shell && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting && !video.paused) video.pause()
          }
        },
        { threshold: 0.25 },
      )
      observer.observe(shell)
    }

    return () => {
      video.removeEventListener('timeupdate', onTime)
      video.removeEventListener('loadedmetadata', onDuration)
      video.removeEventListener('waiting', onWaiting)
      video.removeEventListener('playing', onPlaying)
      video.removeEventListener('pause', onPause)
      video.removeEventListener('progress', onProgress)
      video.removeEventListener('error', onError)
      observer?.disconnect()
    }
  }, [])

  async function togglePlay() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      try {
        await video.play()
      } catch {
        setError(true)
      }
    } else {
      video.pause()
    }
  }

  function toggleMute() {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setMuted(video.muted)
  }

  async function toggleFullscreen() {
    const shell = shellRef.current
    if (!shell) return
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await shell.requestFullscreen()
    } catch {
      /* Fullscreen can be blocked by the embedding context; controls still work. */
    }
  }

  function seek(value: number) {
    const video = videoRef.current
    if (!video) return
    video.currentTime = value
    setCurrentTime(value)
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    const video = videoRef.current
    if (!video) return
    switch (event.key) {
      case ' ':
      case 'k':
        event.preventDefault()
        void togglePlay()
        break
      case 'm':
        event.preventDefault()
        toggleMute()
        break
      case 'f':
        event.preventDefault()
        void toggleFullscreen()
        break
      case 'ArrowRight':
        event.preventDefault()
        seek(Math.min(video.duration || 0, video.currentTime + 5))
        break
      case 'ArrowLeft':
        event.preventDefault()
        seek(Math.max(0, video.currentTime - 5))
        break
      default:
        break
    }
  }

  return (
    <div
      ref={shellRef}
      className="video-player"
      onKeyDown={onKeyDown}
      role="group"
      aria-label={`Video player: ${title}`}
      tabIndex={0}
    >
      <div className="video-player__screen">
        <video
          ref={videoRef}
          poster={poster}
          muted={muted}
          playsInline
          preload="metadata"
          aria-label={title}
          onClick={() => void togglePlay()}
        >
          {webm ? <source src={webm} type="video/webm" /> : null}
          <source src={mp4} type="video/mp4" />
        </video>

        {!playing && !error ? (
          <button type="button" className="video-player__big-play" onClick={() => void togglePlay()}>
            <Play size={26} aria-hidden="true" />
            <span>Play film</span>
          </button>
        ) : null}

        {loading ? <div className="video-player__spinner" aria-label="Buffering" /> : null}

        {error ? (
          <div className="video-player__error" role="status">
            <p>This film could not be loaded in your browser.</p>
            <a href={mp4} target="_blank" rel="noreferrer noopener external">
              <RotateCcw size={14} aria-hidden="true" /> Open the video file
            </a>
          </div>
        ) : null}
      </div>

      <div className="video-player__controls">
        <button
          type="button"
          className="video-player__control"
          onClick={() => void togglePlay()}
          aria-label={playing ? 'Pause' : 'Play'}
        >
          {playing ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        <button
          type="button"
          className="video-player__control"
          onClick={toggleMute}
          aria-label={muted ? 'Unmute' : 'Mute'}
        >
          {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
        </button>
        <span className="video-player__time">{formatTime(currentTime)}</span>
        <label className="video-player__seek">
          <span className="sr-only">Seek through the film</span>
          <input
            type="range"
            min={0}
            max={duration || 0}
            step={0.1}
            value={Math.min(currentTime, duration || 0)}
            onChange={(event) => seek(Number(event.target.value))}
            style={{
              '--seek-progress': `${duration ? (currentTime / duration) * 100 : 0}%`,
              '--seek-buffered': `${duration ? (buffered / duration) * 100 : 0}%`,
            } as React.CSSProperties}
          />
        </label>
        <span className="video-player__time">{formatTime(duration)}</span>
        <button
          type="button"
          className="video-player__control"
          onClick={() => void toggleFullscreen()}
          aria-label="Toggle fullscreen"
        >
          <Maximize size={18} aria-hidden="true" />
        </button>
      </div>

      {caption ? <p className="video-player__caption">{caption}</p> : null}
    </div>
  )
}
