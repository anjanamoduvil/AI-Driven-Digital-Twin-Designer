import useGraphStore from '../state/useGraphStore';

function HudOverlay() {
  const nodes = useGraphStore((state) => state.nodes);
  const links = useGraphStore((state) => state.links);
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const selectedLinkId = useGraphStore((state) => state.selectedLinkId);
  const showMetrics = useGraphStore((state) => state.showMetrics);

  const selectedNode = nodes.find((n) => n.id === selectedNodeId);
  const selectedLink = links.find((l) => l.id === selectedLinkId);

  return (
    <div
      style={{
        position: 'absolute',
        top: 14,
        right: 14,
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        zIndex: 2
      }}
    >
      <div
        style={{
          padding: '10px 12px',
          borderRadius: 12,
          background: 'rgba(8, 12, 20, 0.8)',
          border: '1px solid rgba(255,255,255,0.08)',
          color: '#e8ecff',
          fontSize: 12,
          minWidth: 160,
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Nodes</span>
          <strong>{nodes.length}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
          <span>Links</span>
          <strong>{links.length}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 6 }}>
              <span>Metrics</span>
              <span style={{
                background: showMetrics ? 'rgba(123,209,255,0.2)' : 'rgba(255,255,255,0.08)',
                color: '#e8ecff',
                padding: '2px 8px',
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.12)'
              }}>
            {showMetrics ? 'on' : 'off'}
          </span>
        </div>
      </div>
      <div
        style={{
          padding: '10px 12px',
          borderRadius: 12,
          background: 'rgba(8, 12, 20, 0.8)',
          border: '1px solid rgba(255,255,255,0.08)',
          color: '#e8ecff',
          fontSize: 12,
          minWidth: 200,
          maxWidth: 260,
          boxShadow: '0 10px 30px rgba(0,0,0,0.35)'
        }}
      >
        <div style={{ fontWeight: 600, marginBottom: 6 }}>Selection</div>
        {selectedNode ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Node</span>
              <strong>{selectedNode.name}</strong>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#9aa2c8' }}>
              <span>Type</span>
              <span>{selectedNode.kind}</span>
            </div>
          </>
        ) : selectedLink ? (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span>Link</span>
              <strong>{selectedLink.id}</strong>
            </div>
            <div style={{ color: '#9aa2c8' }}>
              {selectedLink.from} → {selectedLink.to}
            </div>
          </>
        ) : (
          <div style={{ color: '#9aa2c8' }}>No selection</div>
        )}
        <div style={{ marginTop: 8, color: '#9aa2c8' }}>Mouse: scroll = zoom, drag = orbit, right-drag = pan.</div>
      </div>
    </div>
  );
}

export default HudOverlay;
