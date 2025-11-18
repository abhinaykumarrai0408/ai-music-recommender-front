import { useState } from 'react';
import Navbar from './components/Navbar';
import UploadBox from './components/UploadBox';
import LoaderWave from './components/LoaderWave';
import axios from 'axios';
import ImagePreview from './components/ImagePreview';
import SongList from './components/SongList';
import AudioPlayerBar from './components/AudioPlayerBar';
import type { Song, MoodAnalysis } from './types';

type AppState = 'upload' | 'loading' | 'results';



function App() {
  const [appState, setAppState] = useState<AppState>('upload');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [moodAnalysis, setMoodAnalysis] = useState<MoodAnalysis | null>(null);
  const [songs, setSongs] = useState<Song[]>([]);


const handleUpload = async (file: File) => {
  if (!file) return;

  // 1. Local preview
  const imageUrl = URL.createObjectURL(file);
  setUploadedImage(imageUrl);
  setAppState("loading");

  try {
    const formData = new FormData();
    formData.append("file", file);

    const { data } = await axios.post(
      "https://backend-1-etxd.onrender.com/image/analyze",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
        timeout: 25000,
        validateStatus: (status) => status < 500,
      }
    );

    if (!data) throw new Error("Empty API response");

    // 2. Accent color — optional (fallback to purple)


    // 3. Mood details
    setMoodAnalysis({
      mood_tags: data?.mood_tags,
      mood_summary: data?.mood_summary,
    });

    // 4. Songs
    // setSongs(data.result || []);
    setSongs(
      (data.result || []).map((song: any) => ({
        ...song,
        id: song.song_url.spotify.split("/track/")[1], // extract track ID
      }))
    );


    setAppState("results");
  } catch (err) {
    console.error("Upload failed:", err);
    setAppState("upload");
  }
};


  

  return (
    <div className="min-h-screen bg-deep-black relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-deep-black via-deep-black to-black opacity-50" />

      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full opacity-5"
            style={{
              width: `${Math.random() * 300 + 50}px`,
              height: `${Math.random() * 300 + 50}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgb(var(--accent-color)), transparent)`,
              animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 5}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        <Navbar onUpload={handleUpload}/>

        {appState === 'upload' && (
          <div className="min-h-screen flex flex-col items-center justify-center px-6">
            <div className="text-center mb-12 max-w-3xl">
              <h1 className="text-5xl md:text-7xl font-display font-bold mb-4 leading-tight">
                Turn your images
                <br />
                into sound
              </h1>
              <p className="text-lg md:text-xl text-medium-gray">
                Upload an image and let AI discover the music that fits its soul
              </p>
            </div>

            <UploadBox onUpload={handleUpload} />
          </div>
        )}

        {appState === 'loading' && <LoaderWave />}

        {appState === 'results' && uploadedImage && moodAnalysis && (
          <div className="max-w-7xl mx-auto px-6 py-24">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              <div className="lg:col-span-1">
                <ImagePreview imageUrl={uploadedImage} moodAnalysis={moodAnalysis} />
              </div>

              <div className="lg:col-span-2">
                <SongList
                  songs={songs}
                />
              </div>
            </div>
          </div>
        )}

        
      </div>
    </div>
  );
}

export default App;
