'use client';

import type { AnalysisResult } from '@/types';

interface AnalysisCardProps {
  analysis: AnalysisResult;
}

/**
 * 문제 분석 결과 카드 컴포넌트 (살구색 테마)
 */
export default function AnalysisCard({ analysis }: AnalysisCardProps) {
  return (
    <div className="border-2 border-[#ffd0b0] rounded-2xl p-6 bg-[#fff8f4] shadow-sm">
      <h2 className="text-lg font-bold text-[#a44428] mb-4 flex items-center gap-2">
        <span>📊</span> 문제 분석 결과
      </h2>
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-white rounded-xl p-3 border border-[#ffe8d6]">
          <p className="text-xs text-[#ffb088] mb-1 font-semibold">과목</p>
          <p className="text-sm font-bold text-[#c85a35]">{analysis.subject}</p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-[#ffe8d6]">
          <p className="text-xs text-[#ffb088] mb-1 font-semibold">핵심 주제</p>
          <p className="text-sm font-bold text-[#c85a35]">{analysis.topic}</p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-[#ffe8d6]">
          <p className="text-xs text-[#ffb088] mb-1 font-semibold">문제 유형</p>
          <p className="text-sm font-bold text-[#c85a35]">{analysis.problemType}</p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-[#ffe8d6]">
          <p className="text-xs text-[#ffb088] mb-1 font-semibold">그림 유형</p>
          <p className="text-sm font-bold text-[#c85a35]">
            {analysis.imageDimension === 'none' ? '없음' : analysis.imageDimension}
          </p>
        </div>
      </div>
      <div className="mb-4">
        <p className="text-xs text-[#ffb088] mb-2 font-semibold">관련 개념</p>
        <div className="flex flex-wrap gap-2">
          {analysis.concepts.map((c, i) => (
            <span key={i} className="px-3 py-1 bg-[#ffe8d6] text-[#c85a35] text-xs font-bold rounded-full border border-[#ffb088]">
              {c}
            </span>
          ))}
        </div>
      </div>
      <div>
        <p className="text-xs text-[#ffb088] mb-1 font-semibold">문제 설명</p>
        <p className="text-sm text-[#a44428] leading-relaxed">{analysis.description}</p>
      </div>
    </div>
  );
}
