export interface Correction {
  original: string;
  correction: string;
  explanation: string;
  type: 'spelling' | 'grammar' | 'style';
}

export interface SpellCheckResult {
  correctedText: string;
  corrections: Correction[];
  suggestions?: string[];
}

export enum AppState {
  IDLE,
  LOADING,
  SUCCESS,
  ERROR
}