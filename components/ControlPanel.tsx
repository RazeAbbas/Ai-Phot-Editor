
import React, { useRef } from 'react';
import { UploadIcon } from './icons/UploadIcon';
import { SparklesIcon } from './icons/SparklesIcon';
import { ArrowPathIcon } from './icons/ArrowPathIcon';

interface ControlPanelProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onImageUpload: (file: File) => void;
  onSubmit: () => void;
  isLoading: boolean;
  error: string | null;
  reset: () => void;
}

const EXAMPLE_PROMPTS = [
  "Remove the background",
  "Place on a white marble surface",
  "Add a soft, realistic shadow",
  "Make the lighting more dramatic",
  "Give it a clean, studio look",
];

export const ControlPanel: React.FC<ControlPanelProps> = ({
  prompt,
  setPrompt,
  onImageUpload,
  onSubmit,
  isLoading,
  error,
  reset
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onImageUpload(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      onSubmit();
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md border border-gray-200 flex flex-col gap-6">
      <div>
        <label htmlFor="upload" className="block text-sm font-medium text-gray-700 mb-2">1. Upload Image</label>
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden"
          accept="image/png, image/jpeg, image/webp"
        />
        <button
          onClick={handleUploadClick}
          className="w-full flex items-center justify-center px-4 py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-600 hover:border-indigo-500 hover:text-indigo-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <UploadIcon className="w-5 h-5 mr-2" />
          <span>Click to upload a new image</span>
        </button>
      </div>

      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-700 mb-2">2. Describe Your Edit</label>
        <textarea
          id="prompt"
          rows={4}
          className="w-full p-3 border border-gray-300 rounded-lg focus:ring-indigo-500 focus:border-indigo-500 transition duration-150 ease-in-out shadow-sm"
          placeholder="e.g., Remove the background, add a soft shadow..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          onKeyDown={handleKeyDown}
        />
         <p className="text-xs text-gray-500 mt-1">Tip: Press Cmd/Ctrl + Enter to submit.</p>
      </div>

      <div>
        <p className="text-xs text-gray-600 font-medium mb-2">Or try an example:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLE_PROMPTS.map((p) => (
            <button
              key={p}
              onClick={() => setPrompt(p)}
              className="px-3 py-1 bg-gray-100 text-sm text-gray-700 rounded-full hover:bg-gray-200 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-offset-1 focus:ring-indigo-500"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      
      <div className="space-y-4 pt-4 border-t border-gray-200">
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-md">
            <p className="text-sm text-red-700">{error}</p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-4">
          <button
              onClick={onSubmit}
              disabled={isLoading}
              className="w-full flex-1 inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors duration-200"
          >
              <SparklesIcon className="w-5 h-5 mr-2" />
              {isLoading ? 'Generating...' : 'Apply Edit'}
          </button>
          <button
              onClick={reset}
              disabled={isLoading}
              className="w-full sm:w-auto flex items-center justify-center px-4 py-3 border border-gray-300 text-base font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50"
            >
              <ArrowPathIcon className="w-5 h-5 mr-2" />
              <span>Reset</span>
          </button>
        </div>
      </div>
    </div>
  );
};
