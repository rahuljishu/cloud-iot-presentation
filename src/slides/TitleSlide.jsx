import React from 'react';

import collegeLogo from '../assets/college-logo.png';

function TitleSlide({ title, presenter, role, department }) {
  return (
    <div className="title-slide-layout">
      
      {/* This section holds the logo and the college name */}
      <div className="title-slide-top-section">
        <img src={collegeLogo} alt="Dr. B.C. Roy Polytechnic Logo" />
        <h2 className="college-name">Dr. B.C. Roy Polytechnic</h2>
      </div>

      {/* This section holds the main presentation title and presenter details */}
      <div className="title-slide-main-content">
        
        {/* The introductory text added in the last step */}
        <p className="pre-title">Presentation on</p>
        
        {/* The main title of the presentation */}
        <h1>{title}</h1>

        {/* This block groups all the presenter's information together */}
        <div className="presenter-details-block">
          <p className="presenter-name">{presenter}</p>
          <p className="presenter-role">{role}</p>
          <p className="presenter-department">{department}</p>
        </div>
      </div>

    </div>
  );
}

export default TitleSlide;