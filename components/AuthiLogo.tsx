import React from 'react';

interface AuthiLogoProps {
  className?: string;
}

export const AuthiLogo: React.FC<AuthiLogoProps> = ({ className = '' }) => {
  return (
    <div className={`flex items-center space-x-4 ${className}`}>
      {/* Authi Logo SVG */}
      <div className="relative">
        <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-white to-primary-100 rounded-xl flex items-center justify-center">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-primary-400 to-primary-500 rounded-full opacity-60"></div>
        <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-gradient-to-br from-primary-300 to-primary-400 rounded-full opacity-40"></div>
      </div>
      
      {/* Authi Text */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800 font-display">
          Authi 1.0
        </h1>
        <p className="text-sm text-gray-600">
          Intelligent Medical Coding & Treatment Protocol System
        </p>
      </div>
    </div>
  );
};
