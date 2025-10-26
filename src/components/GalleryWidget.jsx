// src/components/GalleryWidget.jsx
import React, { useState } from 'react';

const GalleryWidget = () => {
  const [images, setImages] = useState([
    'https://picsum.photos/seed/lunacal1/600/400',
    'https://picsum.photos/seed/lunacal2/600/400',
    'https://picsum.photos/seed/lunacal3/600/400',
  ]);

  const handleAddImage = () => {
    setImages([...images, `https://picsum.photos/seed/${Date.now()}/600/400`]);
  };

  const [scrollIndex, setScrollIndex] = useState(0);
  const visible = images.slice(scrollIndex, scrollIndex + 3);
  const canLeft = scrollIndex > 0;
  const canRight = scrollIndex + 3 < images.length;

  return (
    <div className="bg-[#2A2A2C] rounded-xl p-6 shadow-lg h-full flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg">
          Gallery</h3>
        <div className="flex items-center space-x-2">
          <button
            onClick={handleAddImage}
            className="bg-[#3A3A3C] hover:bg-blue-600 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
          >
            + ADD IMAGE
          </button>
          <button
            onClick={() => canLeft && setScrollIndex(scrollIndex - 1)}
            disabled={!canLeft}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
              canLeft ? 'bg-[#3A3A3C] hover:bg-blue-600 text-white' : 'bg-[#2F2F31] text-gray-600 cursor-not-allowed'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
              <path d="M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z"/>
            </svg>
          </button>
          <button
            onClick={() => canRight && setScrollIndex(scrollIndex + 1)}
            disabled={!canRight}
            className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
              canRight ? 'bg-[#3A3A3C] hover:bg-blue-600 text-white' : 'bg-[#2F2F31] text-gray-600 cursor-not-allowed'
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
              <path d="M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z"/>
            </svg>
          </button>
        </div>
      </div>

      {/* Image Grid - 3 images, fully filled, no gaps, centered */}
      <div className="flex space-x-2 overflow-x-auto pb-2 scrollbar-hide">
        {visible.map((img, i) => (
          <div
            key={i}
            className="w-1/3 h-32 flex-shrink-0 rounded-lg overflow-hidden shadow-md transition-transform duration-200 hover:scale-[1.03] hover:shadow-lg"
          >
            <img
              src={img}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryWidget;