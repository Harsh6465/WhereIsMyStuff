import React from 'react';

interface BorderGlowProps {
  children: React.ReactNode;
  className?: string;
  gradientFrom?: string;
  gradientTo?: string;
  animated?: boolean;
}

export function BorderGlow({
  children,
  className = '',
  gradientFrom = '#c084fc',
  gradientTo = '#f472b6',
  animated = true,
}: BorderGlowProps) {
  return (
    <div
      className={`relative group ${className}`}
      style={{
        borderImage: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo}) 1`,
      }}
    >
      {/* Glow background */}
      <div
        className={`absolute -inset-0.5 rounded-lg opacity-0 ${animated ? 'group-hover:opacity-100' : 'opacity-75'} transition-all duration-300 blur`}
        style={{
          background: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo})`,
        }}
      />

      {/* Glass background */}
      <div
        className={`relative rounded-lg backdrop-blur-md border border-transparent ${animated ? 'group-hover:border-opacity-100' : 'border-opacity-50'} transition-all duration-300 overflow-hidden`}
        style={{
          borderImage: `linear-gradient(135deg, ${gradientFrom}, ${gradientTo}) 1`,
          backgroundColor: 'rgba(15, 15, 19, 0.7)',
          boxShadow: animated ? `0 0 20px ${gradientFrom}33, inset 0 0 20px ${gradientFrom}11` : `0 0 10px ${gradientFrom}22, inset 0 0 10px ${gradientFrom}08`,
          transition: 'all 0.3s ease',
        }}
      >
        {/* Inner content */}
        <div className="relative z-10">{children}</div>
      </div>
    </div>
  );
}
