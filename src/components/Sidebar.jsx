import React from 'react';

function Sidebar({ slides, currentSlide, onSlideClick }) {
  return (
    <div className="sidebar">
      <h2 className="sidebar-title">Slides</h2>
      <ul className="sidebar-list">
        {slides.map((slide, index) => (
          <li
            key={index}
            className={`sidebar-item ${currentSlide === index ? 'active' : ''}`}
            onClick={() => onSlideClick(index)}
          >
            {slide.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Sidebar;