import { useEffect, useRef, useState } from 'react'
import promo from '../assets/peartap/promo.mp4'
import mutedIcon from '../assets/peartap/video-muted.svg'
import pauseIcon from '../assets/peartap/video-pause.svg'
import MaskIcon from '../components/MaskIcon'
import PhoneFrame from '../components/PhoneFrame'

const control = 'grid size-11 cursor-pointer place-items-center rounded-full bg-ink/60 text-inverse backdrop-blur-sm hover:bg-ink/85 focus-visible:outline-inverse'

export default function PromoVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return
      observer.disconnect()
      void video.play().catch(() => setPlaying(false))
    }, { threshold: 0.35 })
    observer.observe(video)

    return () => observer.disconnect()
  }, [])

  function togglePlayback() {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      void video.play().catch(() => setPlaying(false))
    } else {
      video.pause()
    }
  }

  return (
    <PhoneFrame video>
      <video
        id="promo-video"
        ref={videoRef}
        src={promo}
        className="size-full object-cover"
        aria-label="PearTap promo video"
        aria-describedby="video-summary"
        preload="none"
        muted={muted}
        playsInline
        loop
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {failed ? (
        <div className="absolute inset-0 grid place-content-center px-6 text-center text-sm text-inverse">
          <p>Video playback is unavailable.</p>
          <a href={promo} className="mt-2 font-semibold underline focus-visible:outline-inverse">Open the promo video</a>
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-5 flex justify-center gap-2">
          <button type="button" className={control} aria-controls="promo-video" aria-label={playing ? 'Pause video' : 'Play video'} onClick={togglePlayback}>
            {playing ? <img src={pauseIcon} alt="" width="16" height="16" /> : <MaskIcon className="size-4 mask-[url(./assets/peartap/video-play.svg)]" />}
          </button>
          <button type="button" className={control} aria-controls="promo-video" aria-label={muted ? 'Turn sound on' : 'Mute'} onClick={() => setMuted(!muted)}>
            {muted ? <img src={mutedIcon} alt="" width="16" height="16" /> : <MaskIcon className="size-4 mask-[url(./assets/peartap/video-sound.svg)]" />}
          </button>
        </div>
      )}
    </PhoneFrame>
  )
}
