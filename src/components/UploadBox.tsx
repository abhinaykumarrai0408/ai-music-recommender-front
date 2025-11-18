import { Upload, Image as ImageIcon } from 'lucide-react';
import { useState, useRef, DragEvent, ChangeEvent } from 'react';

interface UploadBoxProps {
  onUpload: (file: File) => void;
}

export default function UploadBox({ onUpload }: UploadBoxProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      onUpload(files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onUpload(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative w-full max-w-md h-64 mx-auto
        rounded-3xl border-2 border-dashed
        ${isDragging ? 'border-white bg-white/5' : 'border-medium-gray/30'}
        cursor-pointer transition-all duration-300
        hover:border-white/50 hover:bg-white/5
        ${isDragging ? 'scale-105' : 'hover:scale-102'}
        flex flex-col items-center justify-center gap-4
        backdrop-blur-sm
      `}
      style={{
        boxShadow: isDragging ? '0 0 40px rgba(var(--accent-color), 0.3)' : '0 0 20px rgba(255, 255, 255, 0.05)',
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="relative">
        <div
          className="absolute inset-0 blur-2xl opacity-30"
          style={{ backgroundColor: `rgb(var(--accent-color))` }}
        />
        {isDragging ? (
          <ImageIcon className="w-16 h-16 relative z-10" style={{ color: `rgb(var(--accent-color))` }} />
        ) : (
          <Upload className="w-16 h-16 relative z-10 text-white/70" />
        )}
      </div>

      <div className="text-center">
        <p className="text-lg font-medium text-white mb-1">
          {isDragging ? 'Drop your image here' : 'Drop an image or click to upload'}
        </p>
        <p className="text-sm text-medium-gray">
          Let AI discover the music that fits its soul
        </p>
      </div>
    </div>
  );
}
