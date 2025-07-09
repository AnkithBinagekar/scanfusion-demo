// src/pages/FusionPage.jsx

import React from 'react';
import UploadSection from '../components/UploadSection';
import FusionOptions from '../components/FusionOptions';
import S3ImageViewer from '../components/S3ImageViewer';

const FusionPage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0f2027] via-[#203a43] to-[#2c5364] text-white p-6">
      <h1 className="text-4xl font-bold text-center mb-2">Medical Image Fusion</h1>
      <p className="text-center text-gray-300 mb-8">
        Upload your medical images and select fusion options to generate enhanced visualizations.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
        <UploadSection />
        <FusionOptions />
      </div>

      <div className="mt-16 max-w-6xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">S3 Image Viewer Demo</h2>
        <S3ImageViewer />
      </div>
    </div>
  );
};

export default FusionPage;
