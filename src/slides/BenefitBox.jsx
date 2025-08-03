import React from 'react';

function BenefitBox({ icon, title, description }) {
  // The 'icon' prop will be a Lucide React icon component
  const IconComponent = icon;

  return (
    <div className="benefit-box-container">
      <div className="benefit-header">
        <div className="benefit-icon">
          <IconComponent size={24} />
        </div>
        <h4 className="benefit-title">{title}</h4>
      </div>
      <p className="benefit-description">{description}</p>
    </div>
  );
}

export default BenefitBox;