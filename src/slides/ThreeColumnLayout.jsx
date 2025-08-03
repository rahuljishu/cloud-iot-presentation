import React from 'react';

function ThreeColumnLayout({ title, children }) {
  return (
    <div className="three-column-layout">
      <h2 className="slide-title">{title}</h2>
      <div className="feature-columns-container">
        {children}
      </div>
    </div>
  );
}

export default ThreeColumnLayout;