import { create } from 'zustand';
import { GraphState, IoTNode, Link } from '../types/graph';
import { validateGraph } from '../utils/validation';
import { parseNarrative } from '../utils/nlParser';

interface GraphStore extends GraphState {
  validation: ReturnType<typeof validateGraph>;
  setGraph: (next: GraphState) => void;
  parseAndSet: (narrative: string) => void;
}

const useGraphStore = create<GraphStore>((set) => ({
  nodes: [],
  links: [],
  narrative: '',
  validation: { errors: [], warnings: [], info: [] },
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
    })
}));

export default useGraphStore;
export type { IoTNode, Link };
