// src/App.js
import React from 'react';
import AboutMeWidget from './components/AboutMeWidget';
import GalleryWidget from './components/GalleryWidget';

function App() {
  return (
    <div className="flex h-screen w-full bg-[#1E1E20] overflow-hidden">
      {/* LEFT HALF - EMPTY */}
      <div className="hidden lg:block w-1/2"></div>

      {/* RIGHT HALF - FULL HEIGHT, 50% WIDTH */}
      <div className="w-full lg:w-1/2 flex flex-col h-full p-6 box-border">
        {/* TOP PADDING (space before first widget) */}
        <div className="mt-4"></div>

        
        <div className="flex-1 overflow-y-auto mb-4">
          <AboutMeWidget />
        </div>

        {/* DIVIDER LINE BETWEEN WIDGETS */}
        <div className="h-px bg-[#333335] my-4"></div>

        {/* GALLERY WIDGET */}
        <div className="flex-1 overflow-y-auto mb-4">
          <GalleryWidget />
        </div>

        {/* BOTTOM PADDING (space after gallery) */}
        <div className="mb-4"></div>

        {/* FINAL SEPARATOR LINE AT BOTTOM */}
        <div className="h-px bg-[#333335] mt-auto"></div>
      </div>
    </div>
  );
}

export default App;