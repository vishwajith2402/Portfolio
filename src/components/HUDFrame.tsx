import React from 'react';

interface HUDFrameProps {
  children: React.ReactNode;
  tag?: string;
  className?: string;
}

export default function HUDFrame({ children, tag, className = '' }: HUDFrameProps) {
  return (
    <div className={`relative rounded-xl border border-cyber-border/40 ${className}`}>
      {/* Corner Brackets */}
      <div className="hud-corner-tl" />
      <div className="hud-corner-tr" />
      <div className="hud-corner-bl" />
      <div className="hud-corner-br" />
      
      {/* HUD System Tag */}
      {tag && <div className="hud-tag font-mono">{tag}</div>}
      
      {children}
    </div>
  );
}
