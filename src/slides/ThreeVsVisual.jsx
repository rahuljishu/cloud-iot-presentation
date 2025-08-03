import React from 'react';
import { Database, Gauge, FileText } from 'lucide-react';

function ThreeVsVisual() {
  return (
    <div className="three-vs-visual-container">
      <div className="v-box">
        <div className="v-icon-wrapper">
          <Database size={40} />
        </div>
        <div className="v-text-wrapper">
          <h4 className="v-title">Volume</h4>
          <p className="v-description">The immense scale of data.</p>
        </div>
      </div>
      <div className="v-box">
        <div className="v-icon-wrapper">
          <Gauge size={40} />
        </div>
        <div className="v-text-wrapper">
          <h4 className="v-title">Velocity</h4>
          <p className="v-description">The high speed of incoming data.</p>
        </div>
      </div>
      <div className="v-box">
        <div className="v-icon-wrapper">
          <FileText size={40} />
        </div>
        <div className="v-text-wrapper">
          <h4 className="v-title">Variety</h4>
          <p className="v-description">The multiple types of data formats.</p>
        </div>
      </div>
    </div>
  );
}

export default ThreeVsVisual;