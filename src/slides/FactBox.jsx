import React from 'react';

function FactBox({ icon, statistic, description }) {
  // The 'icon' prop will be a Lucide React icon component
  const IconComponent = icon;

  return (
    <div className="fact-box-container">
      <div className="fact-icon">
        <IconComponent size={32} />
      </div>
      <div className="fact-text">
        <p className="fact-statistic">{statistic}</p>
        <p className="fact-description">{description}</p>
      </div>
    </div>
  );
}

export default FactBox;