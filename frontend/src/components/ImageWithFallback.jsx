import React, { useState, useEffect } from 'react';

const ImageWithFallback = ({ src, alt, className, ...props }) => {
  const [error, setError] = useState(false);
  
  const fallbackSrc = "https://images.unsplash.com/photo-1542152632-45e0f52f3609?auto=format&fit=crop&w=1200&q=80";

  useEffect(() => {
    console.log(`[ImageDebug] Rendering ${alt} | URL: ${src}`);
    setError(false);
  }, [src, alt]);

  const handleError = () => {
    console.error(`[ImageDebug] ❌ FAILED TO LOAD: ${alt} | URL: ${src}`);
    setError(true);
  };

  const handleLoad = () => {
    console.log(`[ImageDebug] ✅ LOADED: ${alt} | URL: ${src}`);
  };

  return (
    <div className={`relative bg-gray-200 ${className}`} style={{ minHeight: '150px' }}>
      <img
        src={error ? fallbackSrc : src}
        alt={alt}
        className="w-full h-full object-cover block"
        onLoad={handleLoad}
        onError={handleError}
        {...props}
      />
      {/* If error occurred, show a small indicator overlay (optional debug info) */}
      {error && (
        <div className="absolute top-2 right-2 bg-black/50 text-white text-[10px] px-2 py-1 rounded">
          Fallback active
        </div>
      )}
    </div>
  );
};

export default ImageWithFallback;
