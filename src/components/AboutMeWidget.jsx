// src/components/AboutMeWidget.jsx
import React, { useState } from 'react';

const AboutMeWidget = () => {
  const [activeTab, setActiveTab] = useState('about');

  const tabs = [
    { id: 'about', label: 'About Me' },
    { id: 'experiences', label: 'Experiences' },
    { id: 'recommended', label: 'Recommended' },
  ];

  const content = {
    about: "Hello! I’m Dave, your sales rep here from Salesforce. I’ve been working at this awesome company for 3 years now. I was born and raised in Albany, NY & have been living in Santa Carla for the past 10 years. My wife Tiffany and my 4 year old twin daughters - Emma and Ella. Both of them are just starting school, so my calendar is usually blocked between 9–10 AM. This is a...",
    experiences: "Worked at Salesforce for 3 years. Led 5 major client migrations. Increased team efficiency by 40%. Managed cross-functional teams across 3 time zones.",
    recommended: "Highly recommend our new CRM dashboard. Also check out our AI scheduling assistant — it saves 5+ hours per week!"
  };

  return (
    <div className="bg-[#2A2A2C] rounded-xl p-6 shadow-lg h-full flex flex-col">
      {/* TABS */}
      <div className="flex space-x-2 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === tab.id
                ? 'bg-black text-white'
                : 'bg-[#3A3A3C] text-gray-300 hover:bg-blue-600 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* CONTENT - FILLS HEIGHT, CENTERED VERTICALLY */}
      <div className="flex-1 flex items-center justify-center overflow-y-auto pr-2">
        <div className="text-sm leading-relaxed text-gray-200 max-w-full">
          {content[activeTab]}
        </div>
      </div>
    </div>
  );
};

export default AboutMeWidget;