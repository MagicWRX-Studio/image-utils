'use client';

import React, { useState, useRef } from 'react';
import { resizeImage, cropImage, optimizeImage, generateThumbnail } from '../lib/image-utils';

export default function ImageUtilsDemo() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [processedImage, setProcessedImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setOriginalImage(e.target?.result as string);
        setProcessedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleResize = async () => {
    if (!originalImage) return;
    setIsProcessing(true);
    try {
      const response = await fetch(originalImage);
      const blob = await response.blob();
      const resizedBlob = await resizeImage(blob, { width: 300, height: 200, maintainAspectRatio: true });
      const resizedUrl = URL.createObjectURL(resizedBlob);
      setProcessedImage(resizedUrl);
    } catch (error) {
      console.error('Resize failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleCrop = async () => {
    if (!originalImage) return;
    setIsProcessing(true);
    try {
      const response = await fetch(originalImage);
      const blob = await response.blob();
      const croppedBlob = await cropImage(blob, { x: 50, y: 50, width: 200, height: 150 });
      const croppedUrl = URL.createObjectURL(croppedBlob);
      setProcessedImage(croppedUrl);
    } catch (error) {
      console.error('Crop failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleOptimize = async () => {
    if (!originalImage) return;
    setIsProcessing(true);
    try {
      const response = await fetch(originalImage);
      const blob = await response.blob();
      const optimizedBlob = await optimizeImage(blob, { quality: 0.8, format: 'jpeg' });
      const optimizedUrl = URL.createObjectURL(optimizedBlob);
      setProcessedImage(optimizedUrl);
    } catch (error) {
      console.error('Optimize failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleThumbnail = async () => {
    if (!originalImage) return;
    setIsProcessing(true);
    try {
      const response = await fetch(originalImage);
      const blob = await response.blob();
      const thumbnailBlob = await generateThumbnail(blob, { width: 150, height: 150 });
      const thumbnailUrl = URL.createObjectURL(thumbnailBlob);
      setProcessedImage(thumbnailUrl);
    } catch (error) {
      console.error('Thumbnail failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold mb-4">Image Utils</h2>
        <p className="text-sm text-gray-600 mb-6">
          Client-side image processing utilities for resizing, cropping, optimization, and thumbnail generation.
        </p>
      </div>

      <div className="space-y-4">
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
          />
        </div>

        {originalImage && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h3 className="text-lg font-medium mb-2">Original</h3>
              <img src={originalImage} alt="Original" className="max-w-full h-auto border rounded" />
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2">Processed</h3>
              {processedImage ? (
                <img src={processedImage} alt="Processed" className="max-w-full h-auto border rounded" />
              ) : (
                <div className="w-full h-48 border-2 border-dashed border-gray-300 rounded flex items-center justify-center text-gray-500">
                  Select an operation
                </div>
              )}
            </div>
          </div>
        )}

        {originalImage && (
          <div className="flex flex-wrap gap-2">
            <button
              onClick={handleResize}
              disabled={isProcessing}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              Resize (300x200)
            </button>
            <button
              onClick={handleCrop}
              disabled={isProcessing}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 disabled:opacity-50"
            >
              Crop (200x150)
            </button>
            <button
              onClick={handleOptimize}
              disabled={isProcessing}
              className="px-4 py-2 bg-purple-600 text-white rounded hover:bg-purple-700 disabled:opacity-50"
            >
              Optimize
            </button>
            <button
              onClick={handleThumbnail}
              disabled={isProcessing}
              className="px-4 py-2 bg-orange-600 text-white rounded hover:bg-orange-700 disabled:opacity-50"
            >
              Thumbnail (150x150)
            </button>
          </div>
        )}
      </div>
    </div>
  );
}