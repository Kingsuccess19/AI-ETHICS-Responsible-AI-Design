export enum AppView {
  HOME = 'HOME',
  AUDIT = 'AUDIT',
  CASES = 'CASES',
  DILEMMA = 'DILEMMA',
  CHATBOT = 'CHATBOT',
  LIVE = 'LIVE',
  VISION = 'VISION',
  VEO = 'VEO',
  SEARCH = 'SEARCH',
  FAST = 'FAST',
}

export interface CaseStudy {
  id: string;
  title: string;
  description: string;
  scenario: string;
  options: CaseOption[];
  category: 'Fairness' | 'Privacy' | 'Accountability' | 'Transparency';
}

export interface CaseOption {
  id: string;
  text: string;
  consequence: string; // Static consequence for fallback
}

export interface AuditDataPoint {
  name: string;
  group: 'Advantaged' | 'Disadvantaged';
  score: number;
  approved: boolean;
}

export interface AuditMetrics {
  accuracy: number;
  selectionRateA: number;
  selectionRateB: number;
  disparateImpact: number; // Rate B / Rate A
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }
  
  // The 'aistudio' property is already declared on Window in the environment with type 'AIStudio'.
  // We define the AIStudio interface to ensure it has the correct shape.
  // Redeclaring 'aistudio' on Window here causes conflicts with modifiers/types.
}