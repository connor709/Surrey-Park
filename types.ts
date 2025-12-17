export interface Option {
  label: string;
  value: string;
}

export interface Question {
  id: string;
  question: string;
  type: 'single' | 'input' | 'contact';
  options?: Option[];
  placeholder?: string;
  subtext?: string;
}

export interface QuizState {
  answers: Record<string, string>;
  currentStep: number;
  isComplete: boolean;
  segment: 'HOT' | 'WARM' | 'COLD' | null;
}

export interface ContactDetails {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gdpr: boolean;
}

export type SegmentType = 'HOT' | 'WARM' | 'COLD';
