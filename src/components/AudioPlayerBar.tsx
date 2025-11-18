import { Play, Pause, SkipBack, SkipForward } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Song } from '../types';

interface AudioPlayerBarProps {
  currentSong: Song | null;
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrevious: () => void;
}

export default function AudioPlayerBar({
  currentSong,
  isPlaying,
  onPlayPause,
  onNext,
  onPrevious,
}: AudioPlayerBarProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    if (audioRef.current && currentSong) {
      audioRef.current.src = currentSong.previewUrl;
      if (isPlaying) {
        audioRef.current.play();
      }
    }
  }, [currentSong]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play();
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (audioRef.current && duration) {
      const bounds = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - bounds.left;
      const percentage = x / bounds.width;
      const newTime = percentage * duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!currentSong) return null;

  return (
    <>
      <audio
        ref={audioRef}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={onNext}
      />
      <div
        className="fixed bottom-0 left-0 right-0 z-40 backdrop-blur-xl border-t border-white/10"
        style={{
          backgroundColor: 'rgba(14, 14, 14, 0.9)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center gap-6">
            <img
              src={currentSong.albumArt}
              alt={currentSong.name}
              className="w-14 h-14 rounded-lg shadow-lg"
            />

            <div className="flex-1 min-w-0">
              <h4 className="font-mono font-semibold text-white truncate">
                {currentSong.name}
              </h4>
              <p className="text-sm text-medium-gray truncate">{currentSong.artist}</p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={onPrevious}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <SkipBack className="w-5 h-5 text-white" />
              </button>

              <button
                onClick={onPlayPause}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{
                  backgroundColor: `rgb(var(--accent-color))`,
                }}
              >
                {isPlaying ? (
                  <Pause className="w-6 h-6 text-white fill-white" />
                ) : (
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                )}
              </button>

              <button
                onClick={onNext}
                className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <SkipForward className="w-5 h-5 text-white" />
              </button>
            </div>

            <div className="hidden md:flex items-center gap-3 min-w-[200px]">
              <span className="text-xs text-medium-gray">{formatTime(currentTime)}</span>
              <div
                className="flex-1 h-1 bg-white/20 rounded-full cursor-pointer relative group"
                onClick={handleSeek}
              >
                <div
                  className="h-full rounded-full relative"
                  style={{
                    width: `${(currentTime / duration) * 100}%`,
                    backgroundColor: `rgb(var(--accent-color))`,
                  }}
                >
                  <div
                    className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      boxShadow: '0 0 10px rgba(var(--accent-color), 0.8)',
                    }}
                  />
                </div>
              </div>
              <span className="text-xs text-medium-gray">{formatTime(duration)}</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
