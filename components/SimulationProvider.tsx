'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { OperatorState, ScreenState, INITIAL_SCREEN, WorkflowStep, UIElement } from '@/lib/operator-types';

interface SimulationContextType {
  operator: OperatorState;
  screen: ScreenState;
  startWorkflow: (objective: string) => void;
  executeNextStep: () => Promise<void>;
  resetSimulation: () => void;
}

const SimulationContext = createContext<SimulationContextType | undefined>(undefined);

export function SimulationProvider({ children }: { children: React.ReactNode }) {
  const [operator, setOperator] = useState<OperatorState>({
    objective: '',
    steps: [],
    currentStepIndex: -1,
    isExecuting: false,
    logs: ['System initialized. Waiting for command...'],
  });

  const [screen, setScreen] = useState<ScreenState>(INITIAL_SCREEN);

  const addLog = useCallback((log: string) => {
    setOperator(prev => ({
      ...prev,
      logs: [...prev.logs, `[${new Date().toLocaleTimeString()}] ${log}`]
    }));
  }, []);

  const startWorkflow = useCallback(async (objective: string) => {
    addLog(`New Objective Received: "${objective}"`);
    addLog(`Initiating AI Reasoner (Omni-4)...`);
    
    setOperator(prev => ({
      ...prev,
      objective,
      isExecuting: true,
      currentStepIndex: 0,
      steps: [{ id: 'planning', description: 'AI is analyzing objective and planning workflow...', status: 'IN_PROGRESS' }]
    }));

    try {
      const response = await fetch('/api/operator', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ objective, screenContent: screen }),
      });

      if (!response.ok) throw new Error('AI Reasoning Failed');
      
      const data = await response.json();
      const steps: WorkflowStep[] = data.steps;

      addLog(`Plan formulated with ${steps.length} steps.`);
      
      setOperator(prev => ({
        ...prev,
        steps,
        currentStepIndex: 0,
      }));
    } catch (error: any) {
      addLog(`ERROR: ${error.message}`);
      setOperator(prev => ({ ...prev, isExecuting: false }));
    }
  }, [addLog, screen]);

  const executeNextStep = useCallback(async () => {
    if (!operator.isExecuting || operator.currentStepIndex >= operator.steps.length) return;

    const currentStep = operator.steps[operator.currentStepIndex];
    
    // Update step status to In Progress
    setOperator(prev => ({
      ...prev,
      steps: prev.steps.map((s, i) => i === prev.currentStepIndex ? { ...s, status: 'IN_PROGRESS' } : s)
    }));

    addLog(`Executing: ${currentStep.description}`);

    // Simulate thinking/action delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    // Simulation logic based on step index (MOCK)
    if (operator.currentStepIndex === 0) {
      addLog("Planning complete. Switching to execution mode.");
    } else if (operator.currentStepIndex === 1) {
      // Launch App if applicable
      if (operator.objective.toLowerCase().includes('chatgpt')) {
        setScreen({
          currentApp: 'CHATGPT',
          statusText: 'ChatGPT Active',
          elements: [
            { id: 'input', type: 'INPUT', label: 'Message ChatGPT' },
            { id: 'btn-send', type: 'BUTTON', label: 'Send' }
          ]
        });
        addLog("Detected ChatGPT request. Launching application.");
      } else {
        setScreen({
          currentApp: 'CHROME',
          statusText: 'Chrome Active',
          elements: [
            { id: 'url', type: 'INPUT', label: 'Search or type URL' }
          ]
        });
        addLog("Launching Browser context.");
      }
    } else if (operator.currentStepIndex === 2) {
      addLog("Interacting with UI elements. Typing sequence started...");
    }

    // Complete the step
    setOperator(prev => ({
      ...prev,
      steps: prev.steps.map((s, i) => i === prev.currentStepIndex ? { ...s, status: 'COMPLETED' } : s),
      currentStepIndex: prev.currentStepIndex + 1,
      isExecuting: prev.currentStepIndex + 1 < prev.steps.length
    }));

    if (operator.currentStepIndex === operator.steps.length - 1) {
      addLog("Workflow objective achieved successfully.");
    }

  }, [operator, addLog]);

  const resetSimulation = useCallback(() => {
    setOperator({
      objective: '',
      steps: [],
      currentStepIndex: -1,
      isExecuting: false,
      logs: ['System Reset. Waiting for command...'],
    });
    setScreen(INITIAL_SCREEN);
  }, []);

  return (
    <SimulationContext.Provider value={{ operator, screen, startWorkflow, executeNextStep, resetSimulation }}>
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = useContext(SimulationContext);
  if (context === undefined) {
    throw new Error('useSimulation must be used within a SimulationProvider');
  }
  return context;
}
