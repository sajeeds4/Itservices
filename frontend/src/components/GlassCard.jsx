import React from 'react';

const GlassCard = ({ 
  children, 
  className = "", 
  hover = true, 
  glow = false,
  tilt = false,
  variant = "default"
}) => {
  const baseClasses = "relative overflow-hidden backdrop-blur-xl border border-white/20 shadow-2xl transition-all duration-500";
  
  const variants = {
    default: "bg-white/10",
    primary: "bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-cyan-500/20",
    dark: "bg-black/20",
    light: "bg-white/20",
    gradient: "bg-gradient-to-br from-white/10 via-white/5 to-transparent"
  };

  const hoverEffects = hover ? "hover:bg-white/15 hover:border-white/30 hover:shadow-3xl hover:scale-[1.02] hover:-translate-y-1" : "";
  const glowEffect = glow ? "shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:shadow-[0_0_50px_rgba(59,130,246,0.5)]" : "";
  const tiltEffect = tilt ? "animate-tilt" : "";

  return (
    <div className={`
      ${baseClasses} 
      ${variants[variant]} 
      ${hoverEffects} 
      ${glowEffect} 
      ${tiltEffect} 
      ${className}
    `}>
      {/* Shimmer overlay */}
      <div className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 translate-x-[-100%] hover:translate-x-[200%] transition-transform duration-1000"></div>
      </div>
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
};

export default GlassCard;
