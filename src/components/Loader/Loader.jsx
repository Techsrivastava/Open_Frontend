import React from 'react';

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-bounce mb-4">
          <img 
            src="https://res.cloudinary.com/dayjs5sjj/image/upload/v1740217402/Trippy/vxrpqbb2srhqu7cggkx9.png" 
            alt="Open Door Expeditions Logo" 
            className="h-24 w-auto"
          />
        </div>
        <div className="relative w-48 h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div className="absolute top-0 left-0 h-full bg-[#0E2D33] animate-loading-bar"></div>
        </div>
        <p className="mt-4 text-gray-600 animate-pulse">Loading amazing experiences...</p>
      </div>
    </div>
  );
};

export default Loader; 