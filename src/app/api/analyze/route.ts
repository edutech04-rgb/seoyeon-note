import { NextRequest, NextResponse } from 'next/server';
import { getOpenAIClient } from '@/lib/openai';
import { logger } from '@/lib/logger';
import type { Subject, AnalysisResult } from '@/types';

/**
 * 업로드된 문제 이미지를 GPT-4o Vision으로 분석
 */
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { imageBase64, subject } = body as { imageBase64: string; subject: Subject };

    if (!imageBase64 || !subject) {
      return NextResponse.json({ error: '이미지와 과목을 모두 제공해주세요.' }, { status: 400 });
    }

    logger.info('문제 분석 시작', { subject });
    const openai = getOpenAIClient();

    const subjectGuide: Record<Subject, string> = {
      국어: '문법, 문학, 독해, 비문학 등의 국어 개념',
      영어: '문법, 어휘, 독해, 영작 등의 영어 개념',
      수학: '대수, 기하, 확률과 통계 등의 수학 개념',
      과학: '물리, 화학, 생물, 지구과학 등의 과학 개념',
      역사: '한국사, 세계사 등의 역사 개념',
    };

    const response = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        {
          role: 'user',
          content: [
            {
              type: 'image_url',
              image_url: { url: imageBase64, detail: 'high' },
            },
            {
              type: 'text',
              text: `당신은 중학교 ${subject} 선생님입니다. 이 문제 이미지를 분석해주세요.

분석 기준: ${subjectGuide[subject]}

다음 JSON 형식으로 정확하게 응답하세요 (JSON 외 다른 텍스트 없이):
{
  "topic": "문제의 핵심 주제 (예: 이차방정식, 광합성, 고려시대 등)",
  "concepts": ["관련 개념1", "관련 개념2", "관련 개념3"],
  "problemType": "문제 유형 (예: 객관식, 서술형, 빈칸완성 등)",
  "imageDimension": "문제에 그림/도형이 있으면 '2D' 또는 '3D', 없으면 'none'",
  "description": "문제의 상세 내용 설명 (100자 이내)",
  "conceptSummary": "이 주제의 핵심 개념 요약 (중학교 수준, 300자 이내)"
}`,
            },
          ],
        },
      ],
      max_tokens: 1000,
    });

    const content = response.choices[0]?.message?.content;
    if (!content) throw new Error('GPT 응답이 비어있습니다.');

    const cleanContent = content.replace(/```json\n?|\n?```/g, '').trim();
    const parsed = JSON.parse(cleanContent);

    const result: AnalysisResult = {
      subject,
      topic: parsed.topic,
      concepts: parsed.concepts,
      problemType: parsed.problemType,
      imageDimension: parsed.imageDimension,
      description: parsed.description,
      conceptSummary: parsed.conceptSummary,
    };

    logger.info('문제 분석 완료', { topic: result.topic });
    return NextResponse.json(result);
  } catch (err) {
    logger.error('문제 분석 실패', err);
    const message = err instanceof Error ? err.message : '분석 중 오류가 발생했습니다.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
