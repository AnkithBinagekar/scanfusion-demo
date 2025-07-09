// src/pages/FusionResult.jsx

import React, { useState } from 'react';

const FusionResult = () => {
  const [activeTab, setActiveTab] = useState('Images');

  const tabs = ['Images', 'Comparison', 'Quality Metrics'];

  const images = [
    {
      title: 'Image 1',
      label: 'MRI',
      src: 'https://ui-test-mev.s3.ap-south-1.amazonaws.com/mri_sample.jpg',
    },
    {
      title: 'Image 2',
      label: 'PET',
      src: 'https://ui-test-mev.s3.ap-south-1.amazonaws.com/mri_sample.jpg', // For demo
    },
    {
      title: 'Fused Result',
      label: 'MRI + PET',
      src: 'https://ui-test-mev.s3.ap-south-1.amazonaws.com/mri_sample.gif',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white p-6">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold"> Fusion Results</h1>
        <a href="/fusion" className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded">
          ← Back to Fusion
        </a>
      </div>

      {/* Tabs */}
      <div className="flex space-x-4 border-b border-gray-600 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 font-medium transition ${
              activeTab === tab
                ? 'border-b-2 border-white text-white'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content: Images */}
      {activeTab === 'Images' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {images.map(({ title, label, src }, index) => (
            <div
              key={index}
              className="bg-gray-800 p-4 rounded-lg border border-gray-700 shadow"
            >
              <div className="flex justify-between items-center mb-2">
                <h2 className="font-semibold text-lg">{title}</h2>
                {title === 'Fused Result' && (
                  <a
                    href={src}
                    download
                    title="Download"
                    className="text-white hover:text-gray-300"
                  >
                    ⬇
                  </a>
                )}
              </div>
              <div className="bg-gray-900 h-48 flex items-center justify-center overflow-hidden rounded">
                <img src={src} alt={label} className="object-contain max-h-full max-w-full" />
              </div>
              <div className="flex justify-between items-center mt-3 text-sm text-gray-300">
                <span>{label}</span>
                <div className="space-x-2">
                  <button>🔍−</button>
                  <button>🔍+</button>
                  <button>⤢</button>
                </div>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                defaultValue="50"
                className="mt-2 w-full"
              />
            </div>
          ))}
        </div>
      )}

      {activeTab === 'Comparison' && (
        <div className="mt-8 text-gray-400 text-center">🧪 Comparison tools coming soon…</div>
      )}
      {activeTab === 'Quality Metrics' && (
        <div className="mt-8 text-gray-400 text-center">📊 Metrics will appear here soon…</div>
      )}
    </div>
  );
};

export default FusionResult;
