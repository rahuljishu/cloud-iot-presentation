import React from 'react';

function CursorHighlighter({ position }) {
  // We add a small offset to center the highlighter on the actual cursor tip
  const style = {
    left: `${position.x - 16}px`,
    top: `${position.y - 16}px`,
  };

  return <div className="cursor-highlighter" style={style}></div>;
}

export default CursorHighlighter;