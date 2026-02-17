import useGraphStore from '../state/useGraphStore';
import { NodeKind } from '../types/graph';

const kinds: NodeKind[] = ['sensor', 'gateway', 'edge', 'cloud', 'database', 'dashboard', 'actuator', 'service'];

function NodeDetailsPanel() {
  const nodes = useGraphStore((state) => state.nodes);
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const setSelectedNodeId = useGraphStore((state) => state.setSelectedNodeId);
  const updateNodeMeta = useGraphStore((state) => state.updateNodeMeta);

  const node = nodes.find((n) => n.id === selectedNodeId);

  if (!node) {
    return (
      <div className="panel">
        <h2>Node details</h2>
        <p>Select a node to edit its properties.</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <h2>Node details</h2>
      <p>Update label, type, and description.</p>
      <div className="list" style={{ gap: 10 }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          Name
          <input
            value={node.name}
            onChange={(e) => updateNodeMeta(node.id, { name: e.target.value })}
            style={{
              padding: '8px 10px',
              borderRadius: 8,
              border: '1px solid var(--border)',
              background: 'var(--panel-alt)',
              color: 'var(--text)'
            }}
          />
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          Type
          <select
            value={node.kind}
            onChange={(e) => updateNodeMeta(node.id, { kind: e.target.value as NodeKind })}
            style={{
              padding: '8px 10px',
              borderRadius: 8,
              border: '1px solid var(--border)',
              background: 'var(--panel-alt)',
              color: 'var(--text)'
            }}
          >
            {kinds.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </label>
        <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13 }}>
          Description
          <textarea
            value={node.description ?? ''}
            onChange={(e) => updateNodeMeta(node.id, { description: e.target.value })}
            className="textarea"
            style={{ minHeight: 80 }}
          />
        </label>
      </div>
      <div className="button-row" style={{ justifyContent: 'space-between' }}>
        <span className="tag">ID: {node.id}</span>
        <button className="button secondary" onClick={() => setSelectedNodeId(null)}>
          Deselect
        </button>
      </div>
    </div>
  );
}

export default NodeDetailsPanel;
