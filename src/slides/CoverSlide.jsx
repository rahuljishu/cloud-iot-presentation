import React from 'react';

function CoverSlide({ title, subtitle }) {
  return (
    <div className="cover-slide">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </div>
  );
}

export default CoverSlide;