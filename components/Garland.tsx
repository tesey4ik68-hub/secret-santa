
import React from 'react';

const LIGHT_COLORS = [
  'bg-red-500',
  'bg-yellow-400',
  'bg-green-500',
  'bg-blue-500',
  'bg-purple-500',
  'bg-red-500',
  'bg-yellow-400',
  'bg-green-500',
  'bg-blue-500',
];

const Garland: React.FC = () => {
  return (
    <div className="flex justify-center items-center space-x-2 sm:space-x-4 h-6">
      {LIGHT_COLORS.map((color, index) => (
        <div
          key={index}
          className={`w-3 h-3 sm:w-4 sm:h-4 rounded-full shadow-lg animate-pulse ${color}`}
          style={{ animationDelay: `${index * 150}ms` }}
        />
      ))}
    </div>
  );
};

export default Garland;
