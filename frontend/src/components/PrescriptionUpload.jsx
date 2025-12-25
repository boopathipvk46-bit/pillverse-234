import React, { useState } from 'react';
import * as Icons from 'lucide-react';

const PrescriptionUpload = () => {
  const [dragActive, setDragActive] = useState(false);
  const UploadIcon = Icons?.Upload || Icons.HelpCircle;
  const FileTextIcon = Icons?.FileText || Icons.HelpCircle;

  const handleDrag = e => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') setDragActive(true);
    else if (e.type === 'dragleave') setDragActive(false);
  };

  const handleDrop = e => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    // TODO: Connect upload API
    console.log('Files dropped:', e.dataTransfer.files);
  };

  const handleFile = e => {
    // TODO: Connect upload API
    console.log('File selected:', e.target.files);
  };

  return (
    <div className="bg-white/60 backdrop-blur rounded-2xl shadow p-6 mb-8">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Upload New Prescription</h2>
      <div
        className={`border-2 border-dashed rounded-xl p-6 text-center transition ${
          dragActive ? 'border-indigo-500 bg-indigo-50' : 'border-gray-300'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <UploadIcon size={40} className="mx-auto text-indigo-500 mb-3" />
        <p className="text-gray-700 mb-2">Drag & drop prescription here</p>
        <p className="text-sm text-gray-500 mb-3">or</p>
        <label className="inline-block px-4 py-2 rounded-full bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition cursor-pointer">
          Browse Files
          <input type="file" accept="image/*,.pdf" onChange={handleFile} className="hidden" />
        </label>
        <p className="text-xs text-gray-500 mt-3">Supports JPG, PNG, PDF (max 5MB)</p>
      </div>
    </div>
  );
};

export default PrescriptionUpload;