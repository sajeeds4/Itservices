import React from 'react';

const Logo = ({ className = "h-8 w-auto", variant = "full" }) => {
  if (variant === "icon") {
    return (
      <div className={`${className} flex items-center justify-center`}>
        <div className="relative">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-400 via-purple-500 to-cyan-400 rounded-xl rotate-12 shadow-lg"></div>
          <div className="absolute inset-0 w-10 h-10 bg-gradient-to-tr from-transparent via-white/20 to-white/30 rounded-xl rotate-12 backdrop-blur-sm"></div>
          <div className="absolute inset-2 flex items-center justify-center">
            <span className="text-white font-bold text-lg transform -rotate-12">G</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${className} flex items-center space-x-3`}>
      {/* Logo Icon */}
      <div className="relative group cursor-pointer">
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 via-purple-500 to-cyan-400 rounded-xl transform rotate-12 transition-all duration-300 group-hover:rotate-6 group-hover:scale-110 shadow-lg shadow-blue-500/25"></div>
        <div className="absolute inset-0 w-12 h-12 bg-gradient-to-tr from-transparent via-white/30 to-white/40 rounded-xl transform rotate-12 transition-all duration-300 group-hover:rotate-6 backdrop-blur-sm"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-white font-bold text-xl transform -rotate-12 transition-transform duration-300 group-hover:-rotate-6">G</span>
        </div>
        {/* Glow effect */}
        <div className="absolute inset-0 w-12 h-12 bg-gradient-to-br from-blue-400 via-purple-500 to-cyan-400 rounded-xl transform rotate-12 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl"></div>
      </div>
      
      {/* Company Name */}
      <div className="flex flex-col">
        <div className="flex items-center space-x-1">
          <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 bg-clip-text text-transparent">
            GMS
          </span>
          <span className="text-xl font-semibold text-gray-700 dark:text-gray-200">
            IT
          </span>
        </div>
        <span className="text-xs font-medium text-gray-500 dark:text-gray-400 tracking-wider uppercase">
          Services & Consultancy
        </span>
      </div>
    </div>
  );
};

export default Logo;
