import OpenAI from 'openai';
import { logger } from './logger';

let client: OpenAI | null = null;

/**
 * OpenAI 클라이언트 싱글톤 반환
 */
export function getOpenAIClient(): OpenAI {
  if (!client) {
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      logger.error('OPENAI_API_KEY 환경변수가 설정되지 않았습니다.');
      throw new Error('OpenAI API 키가 없습니다. .env.local에 OPENAI_API_KEY를 설정하세요.');
    }
    client = new OpenAI({ apiKey });
    logger.info('OpenAI 클라이언트 초기화 완료');
  }
  return client;
}
