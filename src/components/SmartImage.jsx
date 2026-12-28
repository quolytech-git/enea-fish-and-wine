import { useEffect, useRef, useState } from 'react';

export default function SmartImage({
  src,
  alt,
  className = '',
  style = {},
  priority = false,
  objectFit = 'cover',
}) {
  const imgRef = useRef(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(Boolean(imgRef.current?.complete && imgRef.current?.naturalWidth > 0));
  }, [src]);

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        height: '100%',
        backgroundColor: '#121510',
        overflow: 'hidden',
      }}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(110deg, #121510 25%, rgba(143, 168, 118, 0.09) 50%, #121510 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmerPulse 1.4s ease-in-out infinite',
          }}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchPriority={priority ? 'high' : 'auto'}
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(true)}
        style={{
          width: '100%',
          height: '100%',
          objectFit,
          opacity: loaded ? 1 : 0,
          transition: 'opacity 0.36s cubic-bezier(0.22, 1, 0.36, 1)',
          ...style,
        }}
      />
    </div>
  );
}
