'use client';

import { useRef, useState } from 'react';

interface ImageUploadProps {
  onUpload: (file: File, base64: string) => void;
  preview: string | null;
}

/**
 * 문제 이미지 업로드 컴포넌트 (드래그앤드롭 + 클릭, 살구색 테마)
 */
export default function ImageUpload({ onUpload, preview }: ImageUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  function handleFile(file: File) {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      onUpload(file, reader.result as string);
    };
    reader.readAsDataURL(file);
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`relative w-full min-h-[220px] border-2 border-dashed rounded-2xl cursor-pointer flex items-center justify-center transition-all duration-150
        ${isDragging
          ? 'border-[#e8734a] bg-[#ffe8d6]'
          : 'border-[#ffb088] bg-[#fff8f4] hover:bg-[#fff0e8] hover:border-[#e8734a]'
        }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />
      {preview ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={preview} alt="업로드된 문제" className="max-h-[400px] max-w-full object-contain rounded-xl" />
      ) : (
        <div className="text-center select-none px-4">
          <div className="text-6xl mb-3">🦅</div>
          <p className="text-sm font-bold text-[#c85a35]">문제 사진을 여기에 끌어다 놓거나</p>
          <p className="text-sm text-[#e8734a]">클릭하여 업로드하세요</p>
          <p className="text-xs text-[#ffb088] mt-2">JPG, PNG, WEBP 지원</p>
        </div>
      )}
    </div>
  );
}
