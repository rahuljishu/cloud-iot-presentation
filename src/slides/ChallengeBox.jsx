import React from 'react';

function ChallengeBox({ icon, title, description }) {
  // The 'icon' prop will be a Lucide React icon component
  const IconComponent = icon;

  return (
    <div className="challenge-box-container">
      <div className="challenge-header">
        <div className="challenge-icon">
          <IconComponent size={24} />
        </div>
        <h4 className="challenge-title">{title}</h4>
      </div>
      <p className="challenge-description">{description}</p>
    </div>
  );
}

export default ChallengeBox;