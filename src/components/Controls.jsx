import React from 'react';
import { ChevronLeft, ChevronRight, Highlighter, Fullscreen } from 'lucide-react';

function Controls({ onPrev, onNext, onFullscreen, onHighlight, isFirstSlide, isLastSlide, currentSlide, totalSlides, isHighlightActive }) {
  return (
    <div className="controls-container">
      <button className="control-button" onClick={onPrev} disabled={isFirstSlide}>
        <ChevronLeft size={20} />
      </button>

      {/* NEW: Slide Counter */}
      <div className="slide-counter">
        {currentSlide + 1} / {totalSlides}
      </div>

      <button className="control-button" onClick={onNext} disabled={isLastSlide}>
        <ChevronRight size={20} />
      </button>

      {/* The 'active' class will now be applied when highlight is on */}
      <button className={`control-button ${isHighlightActive ? 'active' : ''}`} onClick={onHighlight}>
        <Highlighter size={20} />
      </button>

      <button className="control-button" onClick={onFullscreen}>
        <Fullscreen size={20} />
      </button>
    </div>
  );
}

export default Controls;