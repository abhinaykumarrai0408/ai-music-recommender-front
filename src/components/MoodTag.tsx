interface MoodTagProps {
  mood: string;
  index: number;
}

export default function MoodTag({ mood, index }: MoodTagProps) {
  return (
    <span
      className="px-4 py-2 rounded-full text-sm font-medium backdrop-blur-sm border"
      style={{
        backgroundColor: 'rgba(var(--accent-color), 0.1)',
        borderColor: 'rgba(var(--accent-color), 0.3)',
        color: `rgb(var(--accent-color))`,
        animation: `fadeIn 0.5s ease-out ${index * 0.1}s both`,
      }}
    >
      #{mood}
    </span>
  );
}
