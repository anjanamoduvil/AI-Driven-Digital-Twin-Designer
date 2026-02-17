import { useMemo } from 'react';
import useGraphStore from '../state/useGraphStore';
import { Link, IoTNode } from '../types/graph';

function NodeRow({ node }: { node: IoTNode }) {
  return (
    <div className="list-item">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>{node.name}</strong>
        <span className="tag">{node.kind}</span>
      </div>
      <div className="stat-row">
        <span>{node.description}</span>
      </div>
    </div>
  );
}

function LinkRow({ link, fromName, toName }: { link: Link; fromName: string; toName: string }) {
  return (
    <div className="list-item">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>
          {fromName} → {toName}
        </span>
        <span className={`tag ${link.status === 'warn' ? 'warning' : link.status === 'error' ? 'danger' : ''}`}>
          {link.status ?? 'pending'}
        </span>
      </div>
      <div className="stat-row">
        <span>bandwidth: {link.bandwidth ?? 'n/a'}</span>
      </div>
    </div>
  );
}

function GraphPanel() {
  const nodes = useGraphStore((state) => state.nodes);
  const links = useGraphStore((state) => state.links);
  const idToName = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n.name])), [nodes]);

  return (
    <div className="panel">
      <h2>Topology overview</h2>
      <p>Nodes and connections detected from your description.</p>
      <div className="list">
        {nodes.map((node) => (
          <NodeRow key={node.id} node={node} />
        ))}
      </div>
      <h3 style={{ marginTop: 12, marginBottom: 6 }}>Links</h3>
      <div className="list">
        {links.map((link) => (
          <LinkRow
            key={link.id}
            link={link}
            fromName={idToName[link.from] ?? link.from}
            toName={idToName[link.to] ?? link.to}
          />
        ))}
      </div>
    </div>
  );
}

export default GraphPanel;
