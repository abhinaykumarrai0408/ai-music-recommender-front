/** @format */

export interface Song {
  id: string;
  name: string;
  artists: { name: string }[];
  images: { url: string }[];
  song_url: {
    spotify: string;
  };
}

export interface MoodAnalysis {
  mood_tags: string[];
  mood_summary: string;
}
