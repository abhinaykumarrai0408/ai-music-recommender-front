/** @format */

import { Play, Pause } from "lucide-react";
import { useState } from "react";
import type { Song } from "../types";

interface SongCardProps {
  song: Song;
  isPlaying: boolean;
  onPlay: () => void;
}

export default function SongCard({ song, isPlaying, onPlay }: SongCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Safe image selection
  const imageUrl = song?.images?.[1]?.url ?? song?.images?.[0]?.url ?? "";

  return (
    <div
      className="group relative cursor-pointer transition-all duration-300"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        transform: isHovered ? "translateY(-8px)" : "translateY(0)",
      }}
    >
      <div
        onClick={onPlay}
        className="relative rounded-2xl overflow-hidden shadow-lg transition-all duration-300"
        style={{
          boxShadow: isPlaying
            ? "0 20px 40px rgba(var(--accent-color), 0.4)"
            : isHovered
            ? "0 20px 40px rgba(0, 0, 0, 0.5)"
            : "0 10px 20px rgba(0, 0, 0, 0.3)",
        }}
      >
        {/* Glow Border */}
        <div
          className={`absolute inset-0 ring-2 transition-all duration-300 rounded-2xl ${
            isPlaying ? "ring-white/50" : "ring-transparent"
          }`}
          style={{
            boxShadow: isPlaying
              ? "0 0 30px rgba(var(--accent-color), 0.6)"
              : "none",
          }}
        />

        {/* Thumbnail */}
        <img
          src={imageUrl}
          alt={song.name}
          className="w-full aspect-square object-cover bg-black/20"
        />

        {/* Hover/Play Overlay */}
        <div
          className={`absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center transition-opacity duration-300 ${
            isHovered || isPlaying ? "opacity-100" : "opacity-0"
          }`}
        >
          <button
            onClick={onPlay}
            className="w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            style={{
              backgroundColor: `rgb(var(--accent-color))`,
              boxShadow: "0 8px 20px rgba(0, 0, 0, 0.4)",
            }}
          >
            {isPlaying ? (
              <Pause className="w-8 h-8 text-white fill-white" />
            ) : (
              <Play className="w-8 h-8 text-white fill-white ml-1" />
            )}
          </button>
        </div>

        {/* Shimmer Progress Bar */}
        {isPlaying && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
            <div
              className="h-full"
              style={{
                backgroundColor: `rgb(var(--accent-color))`,
                animation: "shimmer 2s linear infinite",
                backgroundImage:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
                backgroundSize: "1000px 100%",
              }}
            />
          </div>
        )}
      </div>

      {/* Song Info */}
      <div className="mt-3 px-1">
        <h3 className="font-mono font-semibold text-white truncate">
          {song.name}
        </h3>

        <p className="text-sm text-medium-gray truncate">
          {(song.artists ?? []).map((a) => a.name).join(", ")}
        </p>
      </div>
    </div>
  );
}
