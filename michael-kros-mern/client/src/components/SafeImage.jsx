import { useEffect, useState } from "react";

const PLACEHOLDER = "/images/placeholder.svg";

export default function SafeImage({ src, alt, className = "" }) {
  const [current, setCurrent] = useState(src || PLACEHOLDER);

  useEffect(() => {
    setCurrent(src || PLACEHOLDER);
  }, [src]);

  return (
    <img
      src={current}
      alt={alt || ""}
      className={className}
      loading="lazy"
      decoding="async"
      onError={() => {
        if (current !== PLACEHOLDER) setCurrent(PLACEHOLDER);
      }}
    />
  );
}
