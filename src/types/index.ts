export type Subject = '국어' | '영어' | '수학' | '과학' | '역사';

export type ImageDimension = '2D' | '3D' | 'none';

export interface AnalysisResult {
  subject: Subject;
  topic: string;
  concepts: string[];
  problemType: string;
  imageDimension: ImageDimension;
  description: string;
  conceptSummary: string;
}

export interface Problem {
  id: number;
  question: string;
  options?: string[];
  answer: string;
  explanation: string;
  imagePrompt?: string;
}

export interface FillInBlankProblem {
  id: number;
  sentence: string;
  blank: string;
  answer: string;
}

export interface GenerationResult {
  problems: Problem[];
  fillInBlankProblems: FillInBlankProblem[];
  conceptSummary: string;
}

export interface AppState {
  selectedSubject: Subject | null;
  uploadedImage: string | null;
  imageFile: File | null;
  problemCount: number;
  analysis: AnalysisResult | null;
  generationResult: GenerationResult | null;
  isAnalyzing: boolean;
  isGenerating: boolean;
  error: string | null;
  step: 'upload' | 'analyzed' | 'generated';
}
