import React from 'react';

function CodeSlide({ code }) {
  return (
    <div className="code-slide">
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}

export default CodeSlide;