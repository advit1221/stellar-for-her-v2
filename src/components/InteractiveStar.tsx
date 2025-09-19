import { useState, useEffect } from "react";

const InteractiveStar = ({ x, y, size, image, delay }: any) => {
  const [open, setOpen] = useState(false);

  // Close modal when clicking anywhere outside
  useEffect(() => {
    if (!open) return;
    const handleClick = () => setOpen(false);
    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, [open]);

  return (
    <>
      {/* White glowing heartbeat star */}
      <div
        className="absolute cursor-pointer"
        style={{
          left: `${x}%`,
          top: `${y}%`,
          width: `${size}px`,
          height: `${size}px`,
          animationDelay: `${delay}s`,
        }}
        onClick={(e) => {
          e.stopPropagation();
          setOpen(true);
        }}
      >
        <div className="w-full h-full rounded-full bg-white shadow-[0_0_10px_3px_rgba(255,255,255,0.8)] animate-pulse" />
      </div>

      {/* Image modal */}
      {open && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
          <div
            className="bg-white p-4 rounded-xl max-w-[90%] max-h-[80%] shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={image}
              alt="Memory"
              className="max-w-full max-h-[70vh] object-cover rounded-lg"
            />
          </div>
        </div>
      )}
    </>
  );
};

export default InteractiveStar;
