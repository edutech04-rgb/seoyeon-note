'use client';

import { useState } from 'react';
import type { GenerationResult } from '@/types';

interface ResultDisplayProps {
  result: GenerationResult;
}

/**
 * 생성된 문제 및 빈칸 문제 결과 표시 컴포넌트 (살구색 테마)
 */
export default function ResultDisplay({ result }: ResultDisplayProps) {
  const [showAnswers, setShowAnswers] = useState<Record<number, boolean>>({});
  const [showFillAnswers, setShowFillAnswers] = useState<Record<number, boolean>>({});
  const [activeTab, setActiveTab] = useState<'problems' | 'fill' | 'concept'>('problems');

  function toggleAnswer(id: number) {
    setShowAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  function toggleFillAnswer(id: number) {
    setShowFillAnswers((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const tabs = [
    { key: 'problems', label: `유사 문제 (${result.problems.length}개)`, icon: '📝' },
    { key: 'fill', label: '빈칸 뚫기 (10개)', icon: '✏️' },
    { key: 'concept', label: '핵심 개념 요약', icon: '💡' },
  ];

  return (
    <div className="mt-6">
      {/* 탭 */}
      <div className="flex gap-2 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as typeof activeTab)}
            className={`flex-1 py-2.5 px-3 rounded-xl text-xs font-bold transition-all duration-150 border-2
              ${activeTab === tab.key
                ? 'bg-[#e8734a] text-white border-[#e8734a] shadow-md'
                : 'bg-white text-[#c85a35] border-[#ffb088] hover:bg-[#fff0e8]'
              }`}
          >
            <span className="mr-1">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* 유사 문제 탭 */}
      {activeTab === 'problems' && (
        <div className="space-y-5">
          {result.problems.map((problem) => (
            <div key={problem.id} className="border-2 border-[#ffd0b0] rounded-2xl p-5 bg-white shadow-sm">
              <div className="flex items-start gap-3 mb-3">
                <span className="min-w-[28px] h-7 rounded-full bg-[#e8734a] text-white text-xs flex items-center justify-center font-bold shadow-sm">
                  {problem.id}
                </span>
                <p className="text-sm text-gray-800 leading-relaxed font-medium whitespace-pre-wrap">
                  {problem.question}
                </p>
              </div>

              {problem.imagePrompt && (
                <div className="mb-3 p-3 bg-[#fff8f4] border border-[#ffe8d6] rounded-xl text-xs text-[#ffb088] italic">
                  [그림 영역: {problem.imagePrompt}]
                </div>
              )}

              {problem.options && problem.options.length > 0 && (
                <ul className="space-y-1.5 mb-4 ml-2">
                  {problem.options.map((opt, i) => (
                    <li key={i} className="text-sm text-gray-700">{opt}</li>
                  ))}
                </ul>
              )}

              <button
                onClick={() => toggleAnswer(problem.id)}
                className="text-xs text-[#e8734a] hover:text-[#a44428] font-bold underline underline-offset-2 transition-colors"
              >
                {showAnswers[problem.id] ? '정답 숨기기 🙈' : '정답 확인 👀'}
              </button>

              {showAnswers[problem.id] && (
                <div className="mt-3 p-4 bg-[#fff8f4] rounded-xl border-2 border-[#ffd0b0]">
                  <p className="text-xs font-bold text-[#c85a35] mb-1">
                    정답: <span className="text-[#a44428]">{problem.answer}</span>
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed">{problem.explanation}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* 빈칸 뚫기 탭 */}
      {activeTab === 'fill' && (
        <div className="space-y-4">
          {result.fillInBlankProblems.map((problem) => (
            <div key={problem.id} className="border-2 border-[#ffd0b0] rounded-2xl p-4 bg-white shadow-sm">
              <div className="flex items-start gap-3">
                <span className="min-w-[24px] h-6 rounded-full bg-[#ffb088] text-white text-xs flex items-center justify-center font-bold">
                  {problem.id}
                </span>
                <div className="flex-1">
                  <p className="text-sm text-gray-800 leading-relaxed mb-1">{problem.sentence}</p>
                  {problem.blank && (
                    <p className="text-xs text-[#ffb088] mb-2 font-medium">힌트: {problem.blank}</p>
                  )}
                  <button
                    onClick={() => toggleFillAnswer(problem.id)}
                    className="text-xs text-[#e8734a] hover:text-[#a44428] font-bold underline underline-offset-2 transition-colors"
                  >
                    {showFillAnswers[problem.id] ? '정답 숨기기 🙈' : '정답 확인 👀'}
                  </button>
                  {showFillAnswers[problem.id] && (
                    <span className="ml-3 text-xs font-bold text-white bg-[#e8734a] px-3 py-0.5 rounded-full">
                      {problem.answer}
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* 핵심 개념 탭 */}
      {activeTab === 'concept' && (
        <div className="border-2 border-[#ffd0b0] rounded-2xl p-6 bg-white shadow-sm">
          <h3 className="text-sm font-bold text-[#a44428] mb-3 flex items-center gap-2">
            <span>💡</span> 핵심 개념 요약
          </h3>
          <p className="text-sm text-gray-700 leading-7 whitespace-pre-wrap">{result.conceptSummary}</p>
        </div>
      )}
    </div>
  );
}
