import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

function Carousel({
  children,
  autoPlay = true,
  interval = 3000,
  visibleSlides = 1,
  showControls = true,
  showIndicators = true,
  infiniteLoop = true,
  indicatorPosition = 'bottom-4',
  indicatorColor = 'white',
  controlColor = 'white',
  controlBgColor = 'white/80',
}) {
  const [currentIndex, setCurrentIndex] = useState(infiniteLoop ? visibleSlides : 0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const carouselRef = useRef(null);
  const autoPlayRef = useRef(null);

  const slides = Array.isArray(children) ? children : [children];
  const totalSlides = slides.length;

  // Create extended slides array for infinite loop
  const extendedSlides = infiniteLoop
    ? [...slides.slice(-visibleSlides), ...slides, ...slides.slice(0, visibleSlides)]
    : slides;

  const actualTotalSlides = extendedSlides.length;

  // Auto-play effect
  useEffect(() => {
    if (!autoPlay) {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
      return;
    }

    autoPlayRef.current = setInterval(() => {
      handleNext();
    }, interval);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [autoPlay, interval]);

  // Handle infinite loop transition end
  useEffect(() => {
    if (!isTransitioning) return;

    const timer = setTimeout(() => {
      if (!infiniteLoop) {
        setIsTransitioning(false);
        return;
      }

      // Handle wrap around for infinite loop
      if (currentIndex <= 0) {
        setCurrentIndex(totalSlides);
        setIsTransitioning(false);
      } else if (currentIndex >= actualTotalSlides - visibleSlides) {
        setCurrentIndex(visibleSlides);
        setIsTransitioning(false);
      } else {
        setIsTransitioning(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [currentIndex, isTransitioning, infiniteLoop, totalSlides, actualTotalSlides, visibleSlides]);

  const handleNext = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => {
      if (infiniteLoop) {
        return prev + 1;
      }
      return prev >= totalSlides - visibleSlides ? 0 : prev + 1;
    });
  };

  const handlePrev = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prev) => {
      if (infiniteLoop) {
        return prev - 1;
      }
      return prev <= 0 ? totalSlides - visibleSlides : prev - 1;
    });
  };

  const goToSlide = (index) => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex(infiniteLoop ? index + visibleSlides : index);
  };

  // Touch handlers
  const handleTouchStart = (e) => {
    setTouchStart(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.touches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const swipeDistance = touchStart - touchEnd;
    const minSwipeDistance = 50;

    if (swipeDistance > minSwipeDistance) {
      handleNext();
    } else if (swipeDistance < -minSwipeDistance) {
      handlePrev();
    }
  };

  // Mouse drag handlers
  const handleMouseDown = (e) => {
    setTouchStart(e.clientX);
    setIsDragging(true);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    setTouchEnd(e.clientX);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;
    setIsDragging(false);

    const swipeDistance = touchStart - touchEnd;
    const minSwipeDistance = 50;

    if (swipeDistance > minSwipeDistance) {
      handleNext();
    } else if (swipeDistance < -minSwipeDistance) {
      handlePrev();
    }
  };

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false);
    }
  };

  // Calculate the actual current slide index for indicators
  const getActualIndex = () => {
    if (!infiniteLoop) return currentIndex;
    let index = currentIndex - visibleSlides;
    if (index < 0) index = totalSlides + index;
    if (index >= totalSlides) index = index - totalSlides;
    return index;
  };

  return (
    <div className="relative w-full group">
      {/* Carousel container */}
      <div
        ref={carouselRef}
        className="overflow-hidden cursor-grab active:cursor-grabbing py-3"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseLeave}
      >
        <div
          className={`flex ${isTransitioning ? 'transition-transform duration-300 ease-in-out' : ''}`}
          style={{
            transform: `translateX(-${(currentIndex * 100) / visibleSlides}%)`,
          }}
        >
          {extendedSlides.map((slide, index) => (
            <div
              key={index}
              className="flex-shrink-0 px-2"
              style={{
                width: `${100 / visibleSlides}%`,
              }}
            >
              {slide}
            </div>
          ))}
        </div>
      </div>

      {/* Previous button */}
      {showControls && (
        <button
          onClick={handlePrev}
          className={`absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`}
          style={{ backgroundColor: controlBgColor.includes('/') ? `rgb(255 255 255 / ${controlBgColor.split('/')[1]})` : controlBgColor }}
          aria-label="Previous slide"
        >
          <ChevronLeft className="w-6 h-6" style={{ color: controlColor }} />
        </button>
      )}

      {/* Next button */}
      {showControls && (
        <button
          onClick={handleNext}
          className={`absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10`}
          style={{ backgroundColor: controlBgColor.includes('/') ? `rgb(255 255 255 / ${controlBgColor.split('/')[1]})` : controlBgColor }}
          aria-label="Next slide"
        >
          <ChevronRight className="w-6 h-6" style={{ color: controlColor }} />
        </button>
      )}

      {/* Indicators */}
      {showIndicators && (
        <div className={`absolute ${indicatorPosition} left-1/2 -translate-x-1/2 flex gap-2 z-10`}>
          {Array.from({ length: Math.ceil(totalSlides / visibleSlides) }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-all duration-300`}
              style={{
                backgroundColor: Math.floor(getActualIndex() / visibleSlides) === index 
                  ? indicatorColor 
                  : `${indicatorColor}80`,
                width: Math.floor(getActualIndex() / visibleSlides) === index ? '2rem' : '0.5rem',
                opacity: Math.floor(getActualIndex() / visibleSlides) === index ? 1 : 0.5,
              }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default Carousel;
