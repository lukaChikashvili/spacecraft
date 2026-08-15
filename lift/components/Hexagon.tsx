import React from 'react';

interface HexagonProps {
  label: string;
  className?: string;
  isHome?: boolean;
}

const Hexagon: React.FC<HexagonProps> = ({ label, className = '', isHome = false }) => {
  return (
    <div className={`hexagon-container ${isHome ? 'hexagon-home' : 'hexagon-outer'} ${className}`}>
      <div className="hexagon-shape">
        {/* corner bracket accents — viewfinder-style marks at 3 alternating vertices */}
        <svg
          className="hexagon-brackets"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          {/* top vertex */}
          <polyline points="42.5,3.75 50,0 57.5,3.75" />
          {/* bottom-right vertex */}
          <polyline points="100,67.5 100,75 92.5,78.75" />
          {/* bottom-left vertex */}
          <polyline points="0,67.5 0,75 7.5,78.75" />
        </svg>

        <span className="hexagon-label">{label}</span>
      </div>
    </div>
  );
};

export default Hexagon;