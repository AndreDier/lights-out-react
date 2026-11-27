import { useState } from 'react';
import { asset } from '../../lib/asset';

// Image that shows a spinner in its place until it has loaded. `size` (width and
// height in px) makes the spinner take up the same space, so the layout doesn't jump.
export default function LoadingImage({ src, alt, size }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <>
      {!loaded && (
        <span
          className="two-step-loading-spinner"
          aria-hidden="true"
          style={size ? { width: `${size.width}px`, height: `${size.height}px` } : undefined}
        />
      )}
      <img
        className="wide-img-window"
        src={asset(src)}
        alt={alt}
        onLoad={() => setLoaded(true)}
        style={loaded ? undefined : { display: 'none' }}
      />
    </>
  );
}
