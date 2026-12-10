import { useState, useEffect } from "react";
import { resolveAssetUrl } from "../../utils/assets.js";

export default function ProxyImg({ src, className, style, alt = "" }) {
  const [gaveUp, setGaveUp] = useState(false);

  useEffect(() => { setGaveUp(false); }, [src]);

  if (!src || gaveUp) return null;
  return (
    <img
      src={resolveAssetUrl(src)}
      alt={alt}
      loading="lazy"
      decoding="async"
      className={className}
      style={style}
      onError={() => setGaveUp(true)}
    />
  );
}
