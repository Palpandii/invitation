import { useState } from "react";

// Shows the image; if the file is missing, shows an elegant gold placeholder.
export default function Photo({ src, alt, className = "", label = "Photo" }) {
  const [failed, setFailed] = useState(false);
  if (failed || !src) {
    return (
      <div
        className={"photo-ph flex flex-col items-center justify-center text-center " + className}
        role="img"
        aria-label={alt}
      >
        <span className="text-3xl opacity-70">❀</span>
        <span className="cinzel text-[10px] tracking-widest mt-1 opacity-80">{label}</span>
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={"object-cover " + className}
    />
  );
}
