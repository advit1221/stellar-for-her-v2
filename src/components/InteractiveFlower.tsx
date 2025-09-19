import { useState, useEffect, useRef } from "react";

interface FlowerProps {
  x: number;
  y: number;
  message: string;
  delay?: number;
}

const InteractiveFlower = ({ x, y, message, delay = 0 }: FlowerProps) => {
  const [open, setOpen] = useState(false);
  const popupRef = useRef<HTMLDivElement | null>(null);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popupRef.current && !popupRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open]);

  return (
    <div
      className="absolute cursor-pointer"
      style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }}
      onClick={(e) => {
        e.stopPropagation();
        setOpen(!open);
      }}
    >
      {/* Flower Dot */}
      <div className="w-4 h-4 bg-pink-400 rounded-full shadow-lg border-2 border-white hover:scale-125 transition-transform" />

      {/* Popup Box */}
      {open && (
        <div
          ref={popupRef}
          className="absolute left-1/2 top-8 -translate-x-1/2 bg-black/80 text-white rounded-xl shadow-xl border border-pink-500 p-4 z-50 transition-all duration-300"
          style={{
            width: "250px",
            maxHeight: "250px",
            overflowY: "auto",
            backdropFilter: "blur(8px)",
          }}
        >
          <p className="text-sm leading-relaxed whitespace-pre-line text-center">
            {message}
          </p>
        </div>
      )}
    </div>
  );
};

export default InteractiveFlower;
