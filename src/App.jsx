import React, { useState, useEffect } from 'react';
import { presentationSlides } from './presentationSlides.jsx';
import Sidebar from './components/Sidebar';
import Controls from './components/Controls';
import CursorHighlighter from './components/CursorHighlighter'; // Import the new component

function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isHighlightActive, setIsHighlightActive] = useState(false); // Renamed for clarity
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  // --- NEW: Effect for Keyboard Navigation ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        goToNextSlide();
      } else if (e.key === 'ArrowLeft') {
        goToPrevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]); // Re-bind when currentSlide changes to get the latest state

  // --- NEW: Effect for Mouse Position Tracking ---
  useEffect(() => {
    if (!isHighlightActive) return;

    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [isHighlightActive]);


  // Effect to handle fullscreen changes (e.g., pressing ESC)
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  const goToSlide = (slideIndex) => {
    if (slideIndex >= 0 && slideIndex < presentationSlides.length) {
      setCurrentSlide(slideIndex);
    }
  };

  const goToNextSlide = () => {
    goToSlide(currentSlide + 1);
  };

  const goToPrevSlide = () => {
    goToSlide(currentSlide - 1);
  };

  const toggleFullscreen = () => {
    if (!isFullscreen) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  const toggleHighlight = () => {
    setIsHighlightActive(prev => !prev);
  };

  const ActiveSlide = presentationSlides[currentSlide].component;
  const slideProps = presentationSlides[currentSlide].props;

  return (
    <div className={`app-container ${isHighlightActive ? 'hide-cursor' : ''}`}>
      {isHighlightActive && <CursorHighlighter position={mousePosition} />}

      {!isFullscreen && (
        <Sidebar
          slides={presentationSlides}
          currentSlide={currentSlide}
          onSlideClick={goToSlide}
        />
      )}
      <main className="main-content">
        <div className="slide-viewer">
          {/* We removed the 'highlighted' class from here */}
          <div className="slide">
            <ActiveSlide {...slideProps} />
          </div>
        </div>
        <Controls
          onPrev={goToPrevSlide}
          onNext={goToNextSlide}
          onFullscreen={toggleFullscreen}
          onHighlight={toggleHighlight}
          isFirstSlide={currentSlide === 0}
          isLastSlide={currentSlide === presentationSlides.length - 1}
          currentSlide={currentSlide}
          totalSlides={presentationSlides.length}
          isHighlightActive={isHighlightActive}
        />
      </main>
    </div>
  );
}

export default App;