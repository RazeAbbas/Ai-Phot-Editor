
export const dataUrlToBlob = (dataUrl: string): { base64: string; mimeType: string } => {
  const parts = dataUrl.split(',');
  if (parts.length !== 2) {
    throw new Error("Invalid data URL format.");
  }
  
  const mimeTypeMatch = parts[0].match(/:(.*?);/);
  if (!mimeTypeMatch || !mimeTypeMatch[1]) {
    throw new Error("Could not extract MIME type from data URL.");
  }
  
  const mimeType = mimeTypeMatch[1];
  const base64 = parts[1];

  return { base64, mimeType };
};
