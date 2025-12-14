import React from 'react';

interface HexagonProps {
  label: string;
  className?: string;
}

const Hexagon: React.FC<HexagonProps> = ({ label, className = '' }) => {
  return (
    <div className={`hexagon-container ${className}`}>
      <div className="hexagon-shape">
        <span className="hexagon-label">{label}</span>
      </div>
    </div>
  );
};

export default Hexagon;