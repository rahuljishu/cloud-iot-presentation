import React from 'react';

function FeatureCard({ icon, title, description, subPoints }) {
  const IconComponent = icon;

  return (
    <div className="feature-card-container">
      <div className="feature-icon-wrapper">
        <IconComponent size={40} />
      </div>
      <h3 className="feature-title">{title}</h3>
      <p className="feature-description">{description}</p>
      
      {/* Conditionally render the list only if subPoints exist */}
      {subPoints && subPoints.length > 0 && (
        <ul className="feature-sub-list">
          {subPoints.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default FeatureCard;