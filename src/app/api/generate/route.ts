import { NextRequest, NextResponse } from 'next/server';
import { getOpenAIClient } from '@/lib/openai';
import { logger } from '@/lib/logger';
import type { AnalysisResult, GenerationResult } from '@/types';

/**
 * 분석 결과를 바탕으로 유사 문제 및 빈칸 문제 생성
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { analysis, count } = body as { analysis: AnalysisResult; count: number };

    if (!analysis || !count) {
      return NextResponse.json({ error: '분석 결과와 문제 개수가 필요합니다.' }, { status: 400 });
    }

    logger.info('문제 생성 시작', { topic: analysis.topic, count });
    const openai = getOpenAIClient();

    const imageInstruction =
      analysis.imageDimension !== 'none'
        ? `각 문제에 필요한 그림/도형은 반드시 ${analysis.imageDimension} 형식으로 표현하고, imagePrompt 필드에 그림을 설명하는 영어 프롬프트를 작성하세요.`
        : '그림이 필요하지 않으면 imagePrompt는 빈 문자열로 설정하세요.';

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: `당신은 중학교 ${analysis.subject} 선생님입니다.

【분석된 문제 정보】
- 주제: ${analysis.topic}
- 유형: ${analysis.problemType}
- 관련 개념: ${analysis.concepts.join(', ')}
- 문제 설명: ${analysis.description}

【과제】
아래 JSON 형식으로 정확하게 응답하세요 (JSON 외 다른 텍스트 없이):

{
  "problems": [
    {
      "id": 1,
      "question": "문제 내용",
      "options": ["①선택지1", "②선택지2", "③선택지3", "④선택지4", "⑤선택지5"],
      "answer": "정답",
      "explanation": "해설",
      "imagePrompt": ""
    }
  ],
  "fillInBlankProblems": [
    {
      "id": 1,
      "sentence": "빈칸이 있는 문장 (빈칸은 ___ 으로 표시)",
      "blank": "빈칸 위치 힌트",
      "answer": "정답"
    }
  ],
  "conceptSummary": "핵심 개념 요약 (500자 이내)"
}

규칙:
1. problems 배열에 ${count}개의 유사 문제를 생성하세요. 원래 문제와 유사한 유형과 난이도를 유지하세요.
2. fillInBlankProblems 배열에 이 단원의 핵심 개념 관련 빈칸 뚫기 문제를 정확히 10개 만드세요.
3. ${imageInstruction}
4. 모든 문제는 중학교 수준에 맞게 작성하세요.
5. options는 객관식일 때만 포함하고, 서술형이면 빈 배열 []로 설정하세요.`,
        },
      ],
      max_tokens: 4000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('GPT 응답이 비어있습니다.');

    const cleanContent = content.replace(/```json\n?|\n?```/g, '').trim();
    const parsed = JSON.parse(cleanContent);

    const result: GenerationResult = {
      problems: parsed.problems,
      fillInBlankProblems: parsed.fillInBlankProblems,
      conceptSummary: parsed.conceptSummary,
    };

    logger.info('문제 생성 완료', { problemCount: result.problems.length });
    return NextResponse.json(result);
  } catch (err) {
    logger.error('문제 생성 실패', err);
    const message = err instanceof Error ? err.message : '생성 중 오류가 발생했습니다.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
