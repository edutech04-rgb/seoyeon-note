# 김서연의 오답노트

중학교 문제 사진을 업로드하면 AI가 분석하고 유사 문제를 생성하는 Next.js 앱.

## 기술 스택
- Next.js 16 (App Router) + TypeScript
- Tailwind CSS (살구색 테마, 독수리 귀여운 스타일)
- OpenAI GPT-4o (이미지 분석 + 문제 생성)

## 환경 변수
`.env.local` 파일에 `OPENAI_API_KEY` 설정 필수.

## 주요 명령어
- `npm run dev` — 개발 서버 (http://localhost:3000)
- `npm run build` — 프로덕션 빌드
- `npm run lint` — 린트

## 코드 스타일
- 커밋 메시지는 한글로 작성
- 모든 함수에 JSDoc 주석 추가
- `console.log` 대신 `src/lib/logger.ts`의 `logger` 사용

## API 구조
- `POST /api/analyze` — 이미지+과목 → GPT-4o Vision 분석
- `POST /api/generate` — 분석결과+개수 → 유사문제 + 빈칸문제 10개 생성

## 과목
국어, 영어, 수학, 과학, 역사 (중학교 5과목)
