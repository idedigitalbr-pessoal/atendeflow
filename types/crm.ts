import { BaseEntity } from './auth';

export interface Lead extends BaseEntity {
  name: string;
  email?: string;
  phone: string;
  source: string;
  pipelineId: string;
  stageId: string;
  tags: string[];
  value: number;
}

export interface Pipeline extends BaseEntity {
  name: string;
  stages: PipelineStage[];
}

export interface PipelineStage {
  id: string;
  name: string;
  order: number;
  color?: string;
}
