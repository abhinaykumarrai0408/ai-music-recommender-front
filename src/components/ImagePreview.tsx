
import MoodTag from "./MoodTag";
import type { MoodAnalysis } from "../types";

interface ImagePreviewProps {
  imageUrl: string;
  moodAnalysis: MoodAnalysis | null;
}

export default function ImagePreview({
  imageUrl,
  moodAnalysis,
}: ImagePreviewProps) {
  console.log("Rendering ImagePreview with moodAnalysis:", moodAnalysis);
  console.log("Rendering ImagePreview with imageUrl:", imageUrl);

  if (!moodAnalysis) {
    return (
      <div className="text-center text-white">Loading mood analysis...</div>
    );
  }

  return (
    <div className="sticky top-24 space-y-6">
      {/* IMAGE */}
      <div
        className="relative rounded-3xl overflow-hidden shadow-2xl"
        style={{
          boxShadow: `0 20px 60px rgba(var(--accent-color), 0.3)`,
        }}
      >
        <img
          src={imageUrl}
          alt="Uploaded image"
          className="w-full h-auto max-h-[500px] object-cover"
        />
      </div>

      {/* MOOD TAGS */}
      <div className="space-y-4">
        <h3 className="text-lg font-display font-semibold">Detected Mood</h3>

        <div className="flex flex-wrap gap-2">
          {(moodAnalysis?.mood_tags || []).map((mood, index) => (
            <MoodTag key={mood} mood={mood} index={index} />
          ))}
        </div>

        {/* MOOD SUMMARY */}
        <div
          className="p-4 rounded-2xl backdrop-blur-sm border"
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.03)",
            borderColor: "rgba(255, 255, 255, 0.1)",
          }}
        >
          <p className="text-sm text-medium-gray leading-relaxed">
            {moodAnalysis?.mood_summary || "No summary available"}
          </p>
        </div>
      </div>
    </div>
  );
}
