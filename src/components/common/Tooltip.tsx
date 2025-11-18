import React, { useState, useRef } from 'react';
import './styles/Tooltip.css';

interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactElement;
}

const Tooltip: React.FC<TooltipProps> = ({ content, children }) => {
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const showTooltip = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
    setIsVisible(true);
  };

  const hideTooltip = () => {
    timeoutRef.current = window.setTimeout(() => {
      setIsVisible(false);
    }, 100); // Small delay to allow moving between trigger and tooltip
  };

  const handleFocus = () => showTooltip();
  const handleBlur = () => hideTooltip();
  const handleMouseEnter = () => showTooltip();
  const handleMouseLeave = () => hideTooltip();

  return (
    <div className="tooltip-container"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
    >
      {children}
      {isVisible && (
        <div className="tooltip-content" role="tooltip">
          {content}
        </div>
      )}
    </div>
  );
};

export default Tooltip;
