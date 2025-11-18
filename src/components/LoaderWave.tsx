import { useEffect, useState } from 'react';

interface LoaderWaveProps {
  accentColor?: string;
}

export default function LoaderWave({ accentColor }: LoaderWaveProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const bars = Array.from({ length: 50 }, (_, i) => i);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-deep-black">
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background: `radial-gradient(circle at 50% 50%, rgb(var(--accent-color)), transparent 70%)`,
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8">
        <div className="flex items-center justify-center gap-1 h-32">
          {bars.map((i) => (
            <div
              key={i}
              className="w-2 bg-gradient-to-t rounded-full"
              style={{
                height: `${20 + Math.random() * 80}%`,
                backgroundImage: `linear-gradient(to top, rgb(var(--accent-color)), rgba(var(--accent-color), 0.3))`,
                animation: `wave ${0.5 + Math.random() * 0.5}s ease-in-out infinite`,
                animationDelay: `${i * 0.02}s`,
              }}
            />
          ))}
        </div>

        <div className="text-center">
          <h2 className="text-3xl font-display mb-2">Analyzing image mood</h2>
          <p className="text-medium-gray">Discovering the perfect soundscape...</p>
        </div>

        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progress}%`,
              backgroundColor: `rgb(var(--accent-color))`,
              boxShadow: `0 0 20px rgba(var(--accent-color), 0.6)`,
            }}
          />
        </div>

        <p className="text-sm text-medium-gray">{progress}%</p>
      </div>
    </div>
  );
}
