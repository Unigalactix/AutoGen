import type React from 'react';

// --- Core Concepts ---
export interface Concept {
  icon: React.ReactNode;
  title: string;
  description: string;
}

// --- Agent Diagram ---
export enum Agent {
  User = 'User',
  UserProxy = 'UserProxy',
  Assistant = 'Assistant',
  Critic = 'Critic', // New agent for group chat
}

export interface DiagramStep {
  from: Agent | null;
  to: Agent | null;
  message: string;
  code?: string;
  isThinking?: boolean;
  isExecuting?: boolean;
  activeAgent?: Agent;
}

// --- Code Workspace ---
export interface WorkspaceExecutionLog {
  agent?: string;
  message: string;
  code?: string;
  isExecutionResult?: boolean;
}

export interface WorkspaceScenario {
  id: string;
  title: string;
  description: string;
  initialCode: string;
  executionLog: WorkspaceExecutionLog[];
}

// --- Architecture Diagram ---
export interface ArchitectureComponent {
  id: string;
  title: string;
  description: string;
  gridArea: string;
}


// --- Modules ---
export type ModuleContent = 
  | { type: 'heading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'conceptGrid' }
  | { type: 'agentDiagram'; steps: DiagramStep[]; agents: Agent[] }
  | { type: 'code'; code: string; language: string; title?: string; }
  | { type: 'workspace'; scenario: WorkspaceScenario }
  | { type: 'architectureDiagram'; components: ArchitectureComponent[] };

export interface Module {
  id: string;
  title: string;
  emoji: string;
  content: ModuleContent[];
}