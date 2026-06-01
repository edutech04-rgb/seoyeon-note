'use client';

const COUNT_OPTIONS = [1, 3, 5, 10];

interface ProblemCountSelectorProps {
  count: number;
  onChange: (count: number) => void;
}

/**
 * 생성할 문제 개수 선택 컴포넌트 (살구색 테마)
 */
export default function ProblemCountSelector({ count, onChange }: ProblemCountSelectorProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-[#a44428] font-bold whitespace-nowrap">문제 개수</span>
      <div className="flex gap-2">
        {COUNT_OPTIONS.map((n) => (
          <button
            key={n}
            onClick={() => onChange(n)}
            className={`w-12 h-10 rounded-xl border-2 text-sm font-bold transition-all duration-150 shadow-sm
              ${count === n
                ? 'bg-[#e8734a] text-white border-[#e8734a] scale-105 shadow-md'
                : 'bg-white text-[#c85a35] border-[#ffb088] hover:bg-[#fff0e8] hover:border-[#e8734a]'
              }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}
