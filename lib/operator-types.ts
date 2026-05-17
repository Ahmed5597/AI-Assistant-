export type AppState = 'HOME' | 'CHATGPT' | 'GEMINI' | 'CHROME' | 'FILES' | 'SETTINGS';

export interface UIElement {
  id: string;
  type: 'BUTTON' | 'INPUT' | 'TEXT' | 'IMAGE' | 'CARD';
  label: string;
  action?: string;
  value?: string;
}

export interface ScreenState {
  currentApp: AppState;
  elements: UIElement[];
  screenshot?: string; // Base64 or placeholder
  statusText: string;
}

export interface WorkflowStep {
  id: string;
  description: string;
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED';
  actionTaken?: string;
}

export interface OperatorState {
  objective: string;
  steps: WorkflowStep[];
  currentStepIndex: number;
  isExecuting: boolean;
  logs: string[];
}

export const INITIAL_SCREEN: ScreenState = {
  currentApp: 'HOME',
  statusText: 'System Ready',
  elements: [
    { id: 'app-chatgpt', type: 'CARD', label: 'ChatGPT', action: 'LAUNCH_CHATGPT' },
    { id: 'app-gemini', type: 'CARD', label: 'Gemini', action: 'LAUNCH_GEMINI' },
    { id: 'app-chrome', type: 'CARD', label: 'Google Chrome', action: 'LAUNCH_CHROME' },
    { id: 'app-files', type: 'CARD', label: 'Files', action: 'LAUNCH_FILES' },
  ]
};
