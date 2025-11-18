import { Music, Upload } from "lucide-react";
import { useRef } from "react";

interface NavbarProps {
  onUpload: (file: File) => void;
}

export default function Navbar({ onUpload }: NavbarProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const redirect = () => {
    window.location.reload();
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onUpload(file);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-8 py-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Left: Brand */}
        <div className="flex items-center gap-3">
          <Music
            className="w-6 h-6"
            style={{ color: `rgb(var(--accent-color))` }}
          />
          <span
            onClick={redirect}
            className="text-xl font-display font-semibold"
            style={{ cursor: "pointer" }}
          >
            Sync It
          </span>
        </div>

        {/* Right: Upload Button */}
        <div>
          {/* Hidden input */}
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />

          {/* Button */}
          <button
            onClick={handleUploadClick}
            className="
              flex items-center gap-2 px-4 py-2
              rounded-xl font-medium text-white
              bg-white/5 border border-white/10
              hover:bg-white/10 transition-all
              backdrop-blur-md
            "
          >
            <Upload className="w-5 h-5" />
            Upload
          </button>
        </div>
      </div>
    </nav>
  );
}
