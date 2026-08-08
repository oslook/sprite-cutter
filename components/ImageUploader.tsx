import React, { useRef, useState } from 'react';
import { Upload, Image as ImageIcon, ShieldCheck } from 'lucide-react';
import { Translations } from '../types';

interface ImageUploaderProps {
  onImageSelected: (file: File) => void;
  texts: Translations;
}

const ACCEPTED = 'image/png,image/jpeg,image/webp,image/gif';

const ImageUploader: React.FC<ImageUploaderProps> = ({
  onImageSelected,
  texts,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFile = (file: File) => {
    if (file && file.type.startsWith('image/')) {
      onImageSelected(file);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
    // Allow re-picking the same file after a reset.
    e.target.value = '';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const open = () => inputRef.current?.click();

  return (
    <div className="space-y-3">
      <button
        type="button"
        onClick={open}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={`
          relative group flex flex-col items-center justify-center w-full
          h-56 sm:h-64 rounded-2xl border-2 border-dashed transition-colors
          focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500
          focus-visible:ring-offset-2
          ${
            isDragging
              ? 'border-indigo-500 bg-indigo-50'
              : 'border-gray-300 bg-white hover:bg-gray-50 hover:border-indigo-400'
          }
        `}
      >
        <div className="flex flex-col items-center gap-4 text-center p-6">
          <span
            className={`
              p-4 rounded-full transition-colors
              ${
                isDragging
                  ? 'bg-indigo-100 text-indigo-600'
                  : 'bg-gray-100 text-gray-500 group-hover:bg-indigo-50 group-hover:text-indigo-600'
              }
            `}
          >
            {isDragging ? <Upload size={32} /> : <ImageIcon size={32} />}
          </span>
          <span className="block">
            <span className="block text-lg sm:text-xl font-semibold text-gray-800 mb-1">
              {texts.uploadTitle}
            </span>
            <span className="block text-sm text-gray-500">{texts.uploadDesc}</span>
          </span>
        </div>
      </button>

      <p className="flex items-center justify-center gap-1.5 text-xs text-gray-500">
        <ShieldCheck size={14} className="text-green-600 shrink-0" />
        {texts.uploadHint}
      </p>

      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED}
        className="hidden"
        onChange={handleChange}
        tabIndex={-1}
      />
    </div>
  );
};

export default ImageUploader;