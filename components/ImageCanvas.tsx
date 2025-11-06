
import React from 'react';

interface ImageCanvasProps {
  displayImage: string | null;
  isLoading: boolean;
}

const Spinner: React.FC = () => (
  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center rounded-xl z-10 transition-opacity duration-300">
    <div className="flex flex-col items-center">
        <svg className="animate-spin h-10 w-10 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        <p className="text-white mt-4 text-lg font-medium">AI is thinking...</p>
    </div>
  </div>
);

export const ImageCanvas: React.FC<ImageCanvasProps> = ({ displayImage, isLoading }) => {
  return (
    <div className="aspect-square bg-gray-100 rounded-xl shadow-inner flex items-center justify-center relative overflow-hidden border border-gray-200">
      {isLoading && <Spinner />}
      {displayImage ? (
        <img
          src={displayImage}
          alt="Product"
          className={`object-contain h-full w-full transition-all duration-500 ${isLoading ? 'blur-sm scale-105' : 'blur-0 scale-100'}`}
        />
      ) : (
        <div className="text-center text-gray-500">
          <p>Upload an image to get started</p>
        </div>
      )}
    </div>
  );
};
