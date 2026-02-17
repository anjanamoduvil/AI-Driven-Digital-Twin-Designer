import { create } from 'zustand';
import { GraphState, IoTNode, Link, NodeMetric, LinkMetric } from '../types/graph';
import { validateGraph } from '../utils/validation';
import { parseNarrative } from '../utils/nlParser';
import { generateMetrics } from '../utils/metrics';

interface GraphStore extends GraphState {
  validation: ReturnType<typeof validateGraph>;
  setGraph: (next: GraphState) => void;
  parseAndSet: (narrative: string) => void;
  updateNodePosition: (id: string, position: [number, number, number]) => void;
  updateNodeMeta: (id: string, patch: Partial<Pick<IoTNode, 'name' | 'kind' | 'description'>>) => void;
  selectedNodeId: string | null;
  selectedLinkId: string | null;
  setSelectedNodeId: (id: string | null) => void;
  setSelectedLinkId: (id: string | null) => void;
  applyTemplate: (graph: GraphState) => void;
  showMetrics: boolean;
  nodeMetrics: Record<string, NodeMetric>;
  linkMetrics: Record<string, LinkMetric>;
  refreshMetrics: () => void;
  setShowMetrics: (value: boolean) => void;
  cameraPose: { position: [number, number, number]; lookAt: [number, number, number] };
  setCameraPose: (pose: { position: [number, number, number]; lookAt: [number, number, number] }) => void;
}

const useGraphStore = create<GraphStore>((set) => ({
  nodes: [],
  links: [],
  narrative: '',
  validation: { errors: [], warnings: [], info: [] },
  selectedNodeId: null,
  selectedLinkId: null,
  showMetrics: false,
  nodeMetrics: {},
  linkMetrics: {},
  cameraPose: { position: [6, 6, 10], lookAt: [0, 0, 0] },
  setGraph: (next) =>
    set(() => ({
      ...next,
      validation: validateGraph(next.nodes, next.links)
    })),
  parseAndSet: (narrative) =>
    set(() => {
      const parsed: GraphState = parseNarrative(narrative);
      return {
        ...parsed,
        validation: validateGraph(parsed.nodes, parsed.links)
      };
    }),
  updateNodeMeta: (id, patch) =>
    set((state) => {
      const nodes = state.nodes.map((n) => (n.id === id ? { ...n, ...patch } : n));
      return { ...state, nodes };
    }),
  updateNodePosition: (id, position) =>
    set((state) => {
      const nodes = state.nodes.map((n) => (n.id === id ? { ...n, position } : n));
      return {
        ...state,
        nodes
      };
    }),
  setSelectedNodeId: (id) => set(() => ({ selectedNodeId: id })),
  setSelectedLinkId: (id) => set(() => ({ selectedLinkId: id })),
  applyTemplate: (graph) =>
    set(() => ({
      ...graph,
      validation: validateGraph(graph.nodes, graph.links),
      selectedNodeId: null,
      nodeMetrics: generateMetrics(graph).nodeMetrics,
      linkMetrics: generateMetrics(graph).linkMetrics
    })),
  refreshMetrics: () =>
    set((state) => ({
      ...state,
      ...generateMetrics({ nodes: state.nodes, links: state.links, narrative: state.narrative })
    })),
  setShowMetrics: (value) => set(() => ({ showMetrics: value })),
  setCameraPose: (pose) => set(() => ({ cameraPose: pose }))
}));

export default useGraphStore;
export type { IoTNode, Link };
