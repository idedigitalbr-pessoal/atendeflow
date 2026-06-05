import { BaseEntity } from './auth';

export interface Bot extends BaseEntity {
  name: string;
  description: string;
  isActive: boolean;
  provider: 'openai' | 'gemini' | 'deepseek' | 'custom';
  model: string;
  triggerWords: string[];
  welcomeMessage: string;
}

export interface BotFlow extends BaseEntity {
  botId: string;
  nodes: any[];
  edges: any[];
}
