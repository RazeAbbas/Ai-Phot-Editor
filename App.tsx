
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { ImageCanvas } from './components/ImageCanvas';
import { ControlPanel } from './components/ControlPanel';
import { editImage } from './services/geminiService';
import { dataUrlToBlob } from './utils/fileUtils';

const DEFAULT_IMAGE = "https://picsum.photos/id/1062/1024/1024"; // A nice product-like photo (perfume bottle)
const DEFAULT_PROMPT = "Remove the background and place the product on a clean, white studio surface with a soft shadow.";

const DownloadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
  </svg>
);

export default function App() {
  const [originalImage, setOriginalImage] = useState<string>(DEFAULT_IMAGE);
  const [editedImage, setEditedImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState<string>(DEFAULT_PROMPT);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setOriginalImage(reader.result as string);
      setEditedImage(null); // Reset edited image on new upload
      setError(null);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = useCallback(async () => {
    if (!prompt || !originalImage) {
      setError("Please provide an image and a prompt.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const { base64, mimeType } = dataUrlToBlob(originalImage);
      const resultBase64 = await editImage(base64, mimeType, prompt);
      
      if (resultBase64) {
        setEditedImage(`data:image/png;base64,${resultBase64}`);
      } else {
        throw new Error("The AI model did not return an image. Please try a different prompt.");
      }
    } catch (e) {
      console.error(e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
      setError(`Failed to edit image. ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, [prompt, originalImage]);
  
  const resetAll = () => {
    setOriginalImage(DEFAULT_IMAGE);
    setEditedImage(null);
    setPrompt(DEFAULT_PROMPT);
    setError(null);
    setIsLoading(false);
  };

  const handleDownload = () => {
    if (!editedImage) return;
    const link = document.createElement('a');
    link.href = editedImage;
    link.download = 'edited-product-photo.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          <div className="flex flex-col space-y-6">
            <h2 className="text-2xl font-bold text-gray-700">Controls</h2>
            <ControlPanel
              prompt={prompt}
              setPrompt={setPrompt}
              onImageUpload={handleImageUpload}
              onSubmit={handleSubmit}
              isLoading={isLoading}
              error={error}
              reset={resetAll}
            />
          </div>
          <div className="flex flex-col space-y-6">
             <h2 className="text-2xl font-bold text-gray-700">Result</h2>
             <ImageCanvas
                displayImage={editedImage || originalImage}
                isLoading={isLoading}
             />
             {editedImage && (
              <button
                onClick={handleDownload}
                disabled={isLoading}
                className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-indigo-300 disabled:cursor-not-allowed transition-colors duration-200"
              >
                <DownloadIcon className="w-5 h-5 mr-2" />
                Download Image
              </button>
            )}
          </div>
        </div>
      </main>
      <footer className="text-center p-4 text-gray-500 text-sm">
        Powered by Gemini API.
      </footer>
    </div>
  );
}
