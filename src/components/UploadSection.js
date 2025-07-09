// components/UploadSection.js

import React, { useState } from 'react';

const UploadSection = () => {
  const [imageType, setImageType] = useState('MRI');
  const [uploadedFiles, setUploadedFiles] = useState([]);

  const handleUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newFile = {
        name: file.name,
        type: imageType,
        url: URL.createObjectURL(file),
      };
      setUploadedFiles([...uploadedFiles, newFile]);
    }
  };

  return (
    <div className="bg-gray-800 p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4">Upload Medical Images</h2>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Select Image Type:</label>
        <div className="flex gap-4">
          {['MRI', 'CT', 'PET'].map((type) => (
            <label key={type} className="flex items-center gap-1">
              <input
                type="radio"
                name="imageType"
                value={type}
                checked={imageType === type}
                onChange={() => setImageType(type)}
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      <div className="mb-4">
        <label className="block mb-1 font-medium">Upload File:</label>
        <input
          type="file"
          onChange={handleUpload}
          className="w-full bg-gray-700 text-white border border-gray-600 rounded px-3 py-2"
        />
      </div>

      {uploadedFiles.length > 0 && (
        <div className="mt-4 text-sm bg-gray-700 rounded p-3">
          <p className="font-medium mb-2">Uploaded Files:</p>
          <ul className="list-disc ml-5">
            {uploadedFiles.map((file, index) => (
              <li key={index}>
                {file.type} — {file.name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default UploadSection;
