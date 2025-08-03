import React from 'react';

function TwoColumnSlide({ title, children }) {
  const [leftColumn, rightColumn] = React.Children.toArray(children);

  return (
    <div className="two-column-layout">
      <h2 className="slide-title">{title}</h2>
      <div className="columns-container">
        <div className="column column-left">
          {leftColumn}
        </div>
        <div className="column column-right">
          {rightColumn}
        </div>
      </div>
    </div>
  );
}

export default TwoColumnSlide;