import { GraphState } from '../types/graph';

const factory: GraphState = {
  narrative: 'Smart factory telemetry with edge filtering and cloud analytics.',
  nodes: [
    { id: 'gw', name: 'MQTT Gateway', kind: 'gateway', position: [0, 0.35, 0] },
    { id: 'sensors', name: 'Robotic Sensors', kind: 'sensor', position: [-2, 0.35, -1.5] },
    { id: 'edge', name: 'Edge Analytics', kind: 'edge', position: [2, 0.35, -1] },
    { id: 'db', name: 'Time-Series DB', kind: 'database', position: [1.8, 0.35, 2] },
    { id: 'dash', name: 'Operations Dashboard', kind: 'dashboard', position: [-1.5, 0.35, 1.8] },
    { id: 'alert', name: 'Alerting Service', kind: 'service', position: [3.2, 0.35, 1.2] }
  ],
  links: [
    { id: 'l1', from: 'sensors', to: 'gw', animated: true, status: 'ok' },
    { id: 'l2', from: 'gw', to: 'edge', animated: true, status: 'ok' },
    { id: 'l3', from: 'edge', to: 'db', animated: true, status: 'ok' },
    { id: 'l4', from: 'edge', to: 'dash', animated: true, status: 'ok' },
    { id: 'l5', from: 'edge', to: 'alert', animated: true, status: 'warn' }
  ]
};

const agriculture: GraphState = {
  narrative: 'Smart agriculture with LoRa sensors, irrigation control, and cloud dashboards.',
  nodes: [
    { id: 'lorawan', name: 'LoRaWAN Gateway', kind: 'gateway', position: [-1.5, 0.35, 0] },
    { id: 'moist', name: 'Soil Moisture Sensors', kind: 'sensor', position: [-3.5, 0.35, -0.5] },
    { id: 'edge', name: 'Edge Rules Engine', kind: 'edge', position: [0.5, 0.35, -0.8] },
    { id: 'cloud', name: 'Cloud Services', kind: 'cloud', position: [2.6, 0.35, 0.2] },
    { id: 'db', name: 'Telemetry DB', kind: 'database', position: [2.4, 0.35, 1.8] },
    { id: 'dash', name: 'Farmer Dashboard', kind: 'dashboard', position: [1, 0.35, 2.2] },
    { id: 'pump', name: 'Pump Actuator', kind: 'actuator', position: [0.5, 0.35, 1] }
  ],
  links: [
    { id: 'l1', from: 'moist', to: 'lorawan', animated: true, status: 'ok' },
    { id: 'l2', from: 'lorawan', to: 'edge', animated: true, status: 'ok' },
    { id: 'l3', from: 'edge', to: 'cloud', animated: true, status: 'ok' },
    { id: 'l4', from: 'cloud', to: 'db', animated: true, status: 'ok' },
    { id: 'l5', from: 'cloud', to: 'dash', animated: true, status: 'ok' },
    { id: 'l6', from: 'edge', to: 'pump', animated: true, status: 'warn' }
  ]
};

const energy: GraphState = {
  narrative: 'Energy meters to edge aggregator, cloud data lake, and AI forecasting.',
  nodes: [
    { id: 'meters', name: 'Energy Meters', kind: 'sensor', position: [-2.8, 0.35, 0.4] },
    { id: 'agg', name: 'Edge Aggregator', kind: 'edge', position: [-0.8, 0.35, -0.2] },
    { id: 'gw', name: 'Secure Gateway', kind: 'gateway', position: [1.2, 0.35, -0.2] },
    { id: 'lake', name: 'Data Lake', kind: 'database', position: [3.2, 0.35, 0.6] },
    { id: 'ai', name: 'AI Forecasting', kind: 'service', position: [2.6, 0.35, 2.1] },
    { id: 'dash', name: 'Energy Dashboard', kind: 'dashboard', position: [0.8, 0.35, 1.9] }
  ],
  links: [
    { id: 'l1', from: 'meters', to: 'agg', animated: true, status: 'ok' },
    { id: 'l2', from: 'agg', to: 'gw', animated: true, status: 'ok' },
    { id: 'l3', from: 'gw', to: 'lake', animated: true, status: 'ok' },
    { id: 'l4', from: 'lake', to: 'ai', animated: true, status: 'ok' },
    { id: 'l5', from: 'ai', to: 'dash', animated: true, status: 'warn' }
  ]
};

export const templates = {
  factory,
  agriculture,
  energy
};