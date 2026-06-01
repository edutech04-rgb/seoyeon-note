'use client';

import type { Subject } from '@/types';

interface SubjectSelectorProps {
  selected: Subject | null;
  onChange: (subject: Subject) => void;
}

const SUBJECTS: { name: Subject; icon: string }[] = [
  { name: '국어', icon: '📖' },
  { name: '영어', icon: '🔤' },
  { name: '수학', icon: '📐' },
  { name: '과학', icon: '🔬' },
  { name: '역사', icon: '🏛️' },
];

/**
 * 과목 선택 버튼 컴포넌트 (살구색 테마)
 */
export default function SubjectSelector({ selected, onChange }: SubjectSelectorProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {SUBJECTS.map(({ name, icon }) => (
        <button
          key={name}
          onClick={() => onChange(name)}
          className={`px-5 py-2.5 rounded-2xl border-2 text-sm font-bold tracking-wide transition-all duration-150 shadow-sm
            ${selected === name
              ? 'bg-[#e8734a] text-white border-[#e8734a] scale-105 shadow-md'
              : 'bg-white text-[#c85a35] border-[#ffb088] hover:bg-[#fff0e8] hover:border-[#e8734a]'
            }`}
        >
          <span className="mr-1.5">{icon}</span>
          {name}
        </button>
      ))}
    </div>
  );
}
