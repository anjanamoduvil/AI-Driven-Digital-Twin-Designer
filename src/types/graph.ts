export type NodeKind = 'sensor' | 'gateway' | 'edge' | 'cloud' | 'database' | 'dashboard' | 'actuator' | 'service';

export interface IoTNode {
  id: string;
  name: string;
  kind: NodeKind;
  position: [number, number, number];
  description?: string;
}

export interface Link {
  id: string;
  from: string;
  to: string;
  bandwidth?: string;
  status?: 'ok' | 'warn' | 'error';
  animated?: boolean;
}

export interface GraphState {
  nodes: IoTNode[];
  links: Link[];
  narrative: string;
}

export interface NodeMetric {
  throughput: number; // msgs/sec
  latencyMs: number;
  status: 'ok' | 'warn' | 'error';
}

export interface LinkMetric {
  throughput: number; // msgs/sec
  latencyMs: number;
  status: 'ok' | 'warn' | 'error';
}

export interface ValidationResult {
  errors: string[];
  warnings: string[];
  info: string[];
}
