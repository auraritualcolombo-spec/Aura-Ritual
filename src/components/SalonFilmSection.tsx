import { useEffect, useRef, useState } from 'react';
import { Maximize2, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { MEDIA } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

interface SalonFilmSectionProps {
  onOpenCinema: () => void;
}

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, '0')}`;
}

export function SalonFilmSection({ onOpenCinema }: SalonFilmSectionProps) {
  const { ref, visible } = useReveal();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const onTimeUpdate = () => {
      setCurrentTime(video.currentTime);
      if (video.duration > 0) {
        setProgress((video.currentTime / video.duration) * 100);
      }
    };
    const onLoadedMetadata = () => setDuration(video.duration);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => setPlaying(false);

    video.addEventListener('timeupdate', onTimeUpdate);
    video.addEventListener('loadedmetadata', onLoadedMetadata);
    video.addEventListener('play', onPlay);
    video.addEventListener('pause', onPause);
    video.addEventListener('ended', onEnded);

    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      video.removeEventListener('loadedmetadata', onLoadedMetadata);
      video.removeEventListener('play', onPlay);
      video.removeEventListener('pause', onPause);
      video.removeEventListener('ended', onEnded);
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setMuted(video.muted);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const video = videoRef.current;
    if (!video || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    video.currentTime = ratio * duration;
  };

  return (
    <section
      id="film"
      ref={ref}
      className={`border-y border-border/60 bg-card/40 py-20 md:py-28 reveal ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.45em] text-primary">
              The Sanctuary Film
            </p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-6xl">
              Step inside <span className="italic text-gold">Aura Ritual</span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            An unhurried glimpse into our space — warm wood, quiet attention,
            and rituals designed to linger long after you leave.
          </p>
        </div>

        <div className="group relative mt-10 overflow-hidden border border-border bg-black">
          <video
            ref={videoRef}
            src={MEDIA.mainFilm}
            poster={MEDIA.stylingStations}
            muted={muted}
            playsInline
            preload="metadata"
            onClick={togglePlay}
            className="aspect-video w-full cursor-pointer object-cover"
          />

          {/* Subtle vignette when paused */}
          {!playing && (
            <div
              onClick={togglePlay}
              className="absolute inset-0 flex cursor-pointer items-center justify-center bg-background/35 transition-colors hover:bg-background/25"
            >
              <button
                type="button"
                aria-label="Play salon film"
                className="flex h-20 w-20 items-center justify-center rounded-full border border-primary/70 bg-background/75 text-primary backdrop-blur-sm transition-transform duration-300 hover:scale-105 cursor-pointer"
              >
                <Play className="ml-1 h-7 w-7 fill-primary" />
              </button>
            </div>
          )}

          {/* Minimalist bottom control bar */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-4 pt-8 pb-3.5 md:px-6">
            <div
              onClick={handleSeek}
              className="group/bar relative h-1.5 w-full cursor-pointer bg-foreground/20"
              role="slider"
              aria-label="Seek video"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              tabIndex={0}
            >
              <div
                className="h-full bg-primary transition-[width] duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-foreground/90">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="inline-flex items-center gap-1.5 uppercase tracking-[0.2em] hover:text-primary cursor-pointer"
                  aria-label={playing ? 'Pause' : 'Play'}
                >
                  {playing ? (
                    <Pause className="h-4 w-4" />
                  ) : (
                    <Play className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">
                    {playing ? 'Pause' : 'Play'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  className="inline-flex items-center gap-1.5 uppercase tracking-[0.2em] hover:text-primary cursor-pointer"
                  aria-label={muted ? 'Unmute' : 'Mute'}
                >
                  {muted ? (
                    <VolumeX className="h-4 w-4" />
                  ) : (
                    <Volume2 className="h-4 w-4" />
                  )}
                  <span className="hidden sm:inline">
                    {muted ? 'Unmute' : 'Sound On'}
                  </span>
                </button>

                <span className="font-mono text-[11px] text-foreground/70">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  videoRef.current?.pause();
                  onOpenCinema();
                }}
                className="inline-flex items-center gap-1.5 uppercase tracking-[0.2em] hover:text-primary cursor-pointer"
                aria-label="Open cinema view"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Cinema View</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
