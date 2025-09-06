import React, { useState, useEffect, useCallback } from 'react';
import { heroSlides } from '../constants';

const HeroSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = () => {
    const isFirstSlide = currentIndex === 0;
    const newIndex = isFirstSlide ? heroSlides.length - 1 : currentIndex - 1;
    setCurrentIndex(newIndex);
  };

  const goToNext = useCallback(() => {
    const isLastSlide = currentIndex === heroSlides.length - 1;
    const newIndex = isLastSlide ? 0 : currentIndex + 1;
    setCurrentIndex(newIndex);
  }, [currentIndex]);

  useEffect(() => {
    const timer = setTimeout(() => {
      goToNext();
    }, 5000);
    return () => clearTimeout(timer);
  }, [currentIndex, goToNext]);

  return (
    <div className="h-[80vh] w-full relative group">
      <div
        style={{ backgroundImage: `url(${heroSlides[currentIndex].image})` }}
        className="w-full h-full bg-center bg-cover duration-1000"
      ></div>
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white text-center">
        <h2 className="text-3xl md:text-5xl font-serif mb-4 drop-shadow-lg">
          {heroSlides[currentIndex].subtitle}
        </h2>
        <h1 className="text-5xl md:text-7xl font-serif mb-8 drop-shadow-lg">
          {heroSlides[currentIndex].title}
        </h1>
        <button className="bg-white text-text-primary font-semibold py-3 px-10 hover:bg-accent hover:text-white transition-colors duration-300 text-sm uppercase tracking-wider">
          {heroSlides[currentIndex].buttonText}
        </button>
      </div>

      {/* Left Arrow */}
      <div className="hidden group-hover:block absolute top-1/2 -translate-y-1/2 left-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer hover:bg-black/40 transition-colors">
        <button onClick={goToPrevious} aria-label="Previous slide">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
          </svg>
        </button>
      </div>
      {/* Right Arrow */}
      <div className="hidden group-hover:block absolute top-1/2 -translate-y-1/2 right-5 text-2xl rounded-full p-2 bg-black/20 text-white cursor-pointer hover:bg-black/40 transition-colors">
        <button onClick={goToNext} aria-label="Next slide">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
            <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>
      
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex justify-center py-2 space-x-2">
        {heroSlides.map((slide, slideIndex) => (
          <button 
            key={slide.id}
            onClick={() => setCurrentIndex(slideIndex)}
            className={`h-2 w-2 rounded-full transition-all duration-300 ${currentIndex === slideIndex ? 'bg-white w-6' : 'bg-white/50'}`}
            aria-label={`Go to slide ${slideIndex + 1}`}
          ></button>
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;