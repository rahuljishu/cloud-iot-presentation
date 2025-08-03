import React from 'react';

function SimpleSlide({ heading, text }) {
  return (
    <div className="simple-slide">
      <h2>{heading}</h2>
      <p>{text}</p>
    </div>
  );
}

export default SimpleSlide;