'use client';

import { useState } from 'react';
import SubjectSelector from '@/components/SubjectSelector';
import ImageUpload from '@/components/ImageUpload';
import ProblemCountSelector from '@/components/ProblemCountSelector';
import LoadingSpinner from '@/components/LoadingSpinner';
import AnalysisCard from '@/components/AnalysisCard';
import ResultDisplay from '@/components/ResultDisplay';
import type { AppState, Subject } from '@/types';

const INITIAL_STATE: AppState = {
  selectedSubject: null,
  uploadedImage: null,
  imageFile: null,
  problemCount: 5,
  analysis: null,
  generationResult: null,
  isAnalyzing: false,
  isGenerating: false,
  error: null,
  step: 'upload',
};

/**
 * 김서연의 오답노트 메인 페이지
 */
export default function Home() {
  const [state, setState] = useState<AppState>(INITIAL_STATE);

  function updateState(partial: Partial<AppState>) {
    setState((prev) => ({ ...prev, ...partial }));
  }

  function handleImageUpload(file: File, base64: string) {
    updateState({
      imageFile: file,
      uploadedImage: base64,
      analysis: null,
      generationResult: null,
      step: 'upload',
      error: null,
    });
  }

  async function handleAnalyze() {
    if (!state.uploadedImage || !state.selectedSubject) {
      updateState({ error: '과목을 선택하고 문제 사진을 업로드해주세요.' });
      return;
    }

    updateState({ isAnalyzing: true, error: null });
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: state.uploadedImage,
          subject: state.selectedSubject,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      updateState({ analysis: data, step: 'analyzed', isAnalyzing: false });
    } catch (err) {
      updateState({
        isAnalyzing: false,
        error: err instanceof Error ? err.message : '분석 중 오류가 발생했습니다.',
      });
    }
  }

  async function handleGenerate() {
    if (!state.analysis) return;

    updateState({ isGenerating: true, error: null });
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          analysis: state.analysis,
          count: state.problemCount,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      updateState({ generationResult: data, step: 'generated', isGenerating: false });
    } catch (err) {
      updateState({
        isGenerating: false,
        error: err instanceof Error ? err.message : '문제 생성 중 오류가 발생했습니다.',
      });
    }
  }

  function handleReset() {
    setState(INITIAL_STATE);
  }

  return (
    <main className="min-h-screen" style={{ backgroundColor: '#fff5ee' }}>
      {/* 헤더 */}
      <header style={{ background: 'linear-gradient(135deg, #ffb088 0%, #e8734a 100%)' }} className="sticky top-0 z-10 shadow-md">
        <div className="max-w-3xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* 귀여운 독수리 로고 */}
            <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-md text-2xl border-2 border-[#ffd0b0]">
              🦅
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight drop-shadow-sm">
                김서연의 오답노트
              </h1>
              <p className="text-xs text-[#fff0e8] mt-0.5 font-medium">AI 기반 유사 문제 생성기</p>
            </div>
          </div>
          {state.step !== 'upload' && (
            <button
              onClick={handleReset}
              className="text-xs text-white border-2 border-white border-opacity-60 hover:bg-white hover:text-[#e8734a] px-3 py-1.5 rounded-xl transition-all duration-150 font-bold"
            >
              처음부터
            </button>
          )}
        </div>
      </header>

      <div className="max-w-3xl mx-auto px-6 py-8 space-y-8">

        {/* Step 1: 과목 선택 */}
        <section className="bg-white rounded-2xl p-6 border-2 border-[#ffe8d6] shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-7 h-7 rounded-full bg-[#e8734a] text-white text-xs flex items-center justify-center font-black shadow-sm">1</span>
            <h2 className="text-sm font-black text-[#a44428]">과목 선택</h2>
          </div>
          <SubjectSelector
            selected={state.selectedSubject}
            onChange={(s: Subject) => updateState({ selectedSubject: s })}
          />
        </section>

        {/* Step 2: 이미지 업로드 */}
        <section className="bg-white rounded-2xl p-6 border-2 border-[#ffe8d6] shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-7 h-7 rounded-full bg-[#e8734a] text-white text-xs flex items-center justify-center font-black shadow-sm">2</span>
            <h2 className="text-sm font-black text-[#a44428]">문제 사진 업로드</h2>
          </div>
          <ImageUpload onUpload={handleImageUpload} preview={state.uploadedImage} />
        </section>

        {/* 분석 버튼 */}
        {state.step === 'upload' && (
          <div>
            {state.error && (
              <div className="mb-3 p-3 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm text-red-600 font-medium">{state.error}</p>
              </div>
            )}
            {state.isAnalyzing ? (
              <LoadingSpinner message="독수리가 문제를 분석하고 있습니다... 🦅" />
            ) : (
              <button
                onClick={handleAnalyze}
                disabled={!state.uploadedImage || !state.selectedSubject}
                className="w-full py-4 rounded-2xl text-sm font-black tracking-wide shadow-md transition-all duration-150
                  disabled:opacity-40 disabled:cursor-not-allowed disabled:shadow-none"
                style={{
                  background: (!state.uploadedImage || !state.selectedSubject)
                    ? '#ffd0b0'
                    : 'linear-gradient(135deg, #ffb088 0%, #e8734a 100%)',
                  color: 'white',
                }}
              >
                🔍 문제 분석하기
              </button>
            )}
          </div>
        )}

        {/* 분석 결과 + 생성 옵션 */}
        {(state.step === 'analyzed' || state.step === 'generated') && state.analysis && (
          <>
            <AnalysisCard analysis={state.analysis} />

            {/* Step 3: 문제 개수 선택 */}
            <section className="bg-white rounded-2xl p-6 border-2 border-[#ffe8d6] shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-7 h-7 rounded-full bg-[#e8734a] text-white text-xs flex items-center justify-center font-black shadow-sm">3</span>
                <h2 className="text-sm font-black text-[#a44428]">생성할 문제 개수 선택</h2>
              </div>
              <ProblemCountSelector
                count={state.problemCount}
                onChange={(n) => updateState({ problemCount: n })}
              />
            </section>

            {state.error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-xl">
                <p className="text-sm text-red-600 font-medium">{state.error}</p>
              </div>
            )}

            {state.isGenerating ? (
              <LoadingSpinner message={`독수리가 ${state.problemCount}개의 유사 문제를 만들고 있습니다... 🦅`} />
            ) : (
              <button
                onClick={handleGenerate}
                className="w-full py-4 rounded-2xl text-sm font-black tracking-wide shadow-md transition-all duration-150 hover:shadow-lg hover:scale-[1.01]"
                style={{ background: 'linear-gradient(135deg, #ffb088 0%, #e8734a 100%)', color: 'white' }}
              >
                ✨ 문제 생성하기
              </button>
            )}
          </>
        )}

        {/* 생성된 문제 결과 */}
        {state.step === 'generated' && state.generationResult && (
          <section>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-7 h-7 rounded-full bg-[#e8734a] text-white text-xs flex items-center justify-center font-black shadow-sm">4</span>
              <h2 className="text-sm font-black text-[#a44428]">생성된 문제</h2>
            </div>
            <ResultDisplay result={state.generationResult} />

            <button
              onClick={handleGenerate}
              className="mt-6 w-full py-3 bg-white text-[#e8734a] text-sm font-bold rounded-2xl
                border-2 border-[#ffb088] hover:bg-[#fff0e8] hover:border-[#e8734a] transition-all duration-150 shadow-sm"
            >
              🔄 다시 생성하기
            </button>
          </section>
        )}
      </div>

      <footer className="mt-16 py-8 text-center text-xs text-[#ffb088] font-medium border-t-2 border-[#ffe8d6]">
        🦅 김서연의 오답노트 · AI 기반 중학교 문제 생성
      </footer>
    </main>
  );
}
