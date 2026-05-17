import { useState } from "react";
import { FaTruck } from "react-icons/fa";

export default function LogisticsImage({ src, alt, className }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-brand/10 ${className}`}
        role="img"
        aria-label={alt}
      >
        <FaTruck className="text-4xl text-brand/40" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
