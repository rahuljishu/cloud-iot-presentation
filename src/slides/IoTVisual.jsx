import React from 'react';
import { Cloud, Car, Home, Lightbulb, Bot } from 'lucide-react';

function IoTVisual() {
  return (
    <div className="iot-visual-container">
      <svg className="iot-visual-svg" viewBox="0 0 400 300">
        {/* Connection Lines */}
        <line className="connection-line" x1="200" y1="90" x2="80" y2="50" />
        <line className="connection-line" x1="200" y1="90" x2="320" y2="50" />
        <line className="connection-line" x1="200" y1="130" x2="80" y2="230" />
        <line className="connection-line" x1="200" y1="130" x2="320" y2="230" />

        {/* Central Cloud Icon */}
        <g transform="translate(165, 70) scale(1.5)">
          <Cloud className="cloud-icon" size={48} />
        </g>
        
        {/* Device Icons */}
        <g transform="translate(60, 20) scale(1)">
          <Home className="device-icon" size={40} />
        </g>
        <g transform="translate(300, 20) scale(1)">
          <Car className="device-icon" size={40} />
        </g>
        <g transform="translate(60, 200) scale(1)">
          <Lightbulb className="device-icon" size={40} />
        </g>
        <g transform="translate(300, 200) scale(1)">
          <Bot className="device-icon" size={40} />
        </g>
      </svg>
    </div>
  );
}

export default IoTVisual;