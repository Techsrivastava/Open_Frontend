import { useState, useEffect } from 'react';

const OptimizedImage = ({ src, alt, className, placeholder }) => {
  const [currentSrc, setCurrentSrc] = useState(placeholder);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Start loading the main image
    const img = new Image();
    img.src = src;
    img.onload = () => {
      setCurrentSrc(src);
      setIsLoaded(true);
    };
  }, [src]);

  return (
    <div className={`relative ${className}`}>
      <img
        src={currentSrc}
        alt={alt}
        className={`${className} transition-all duration-700 ${
          isLoaded ? 'blur-0 scale-100' : 'blur-sm scale-105'
        }`}
      />
    </div>
  );
};

export default OptimizedImage; 