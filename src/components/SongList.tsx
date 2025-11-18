import SongCard from './SongCard';
import type { Song } from '../types';
import { useState } from 'react';

interface SongListProps {
  songs: Song[];

}

export default function SongList({songs}: SongListProps) {
    const [currentSongId, setCurrentSongId] = useState<string | null>(null);

    const handlePlay = (song: Song) => {
      setCurrentSongId(song.id); // mark this song as playing
      window.open(song.song_url.spotify, "_blank"); // open Spotify
    };

  return (
    <div className="w-full">
      <h2 className="text-2xl font-display mb-6 text-center md:text-left">
        Songs that match your vibe
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {songs.map((song, index) => (
          <div
            key={song.id}
            style={{
              animation: `fadeIn 0.5s ease-out ${index * 0.05}s both`,
            }}
          >
            <SongCard
              key={song.id}
              song={song}
              isPlaying={currentSongId === song.id}
              onPlay={() => handlePlay(song)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
