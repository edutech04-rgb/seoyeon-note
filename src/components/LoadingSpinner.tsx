'use client';

interface LoadingSpinnerProps {
  message?: string;
}

/**
 * 로딩 스피너 컴포넌트 (살구색 테마)
 */
export default function LoadingSpinner({ message = '처리 중...' }: LoadingSpinnerProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-12">
      <div className="relative">
        <div className="w-12 h-12 border-4 border-[#ffd0b0] border-t-[#e8734a] rounded-full animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center text-lg">🦅</div>
      </div>
      <p className="text-sm font-medium text-[#c85a35]">{message}</p>
    </div>
  );
}
