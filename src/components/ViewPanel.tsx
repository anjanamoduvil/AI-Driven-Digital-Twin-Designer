import useGraphStore from '../state/useGraphStore';

function ViewPanel() {
  const setCameraPose = useGraphStore((state) => state.setCameraPose);
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const nodes = useGraphStore((state) => state.nodes);

  const followSelected = () => {
    const n = nodes.find((x) => x.id === selectedNodeId);
    if (!n) return;
    setCameraPose({ position: [n.position[0] + 4, n.position[1] + 4, n.position[2] + 4], lookAt: n.position });
  };

  return (
    <div className="panel">
      <h2>View controls</h2>
      <p>Jump to preset camera angles.</p>
      <div className="button-row" style={{ justifyContent: 'flex-start', gap: 10 }}>
        <button className="button secondary" onClick={() => setCameraPose({ position: [0, 10, 0], lookAt: [0, 0, 0] })}>
          Top-down
        </button>
        <button className="button secondary" onClick={() => setCameraPose({ position: [8, 7, 8], lookAt: [0, 0, 0] })}>
          Isometric
        </button>
        <button className="button secondary" onClick={followSelected} disabled={!selectedNodeId}>
          Follow selection
        </button>
      </div>
    </div>
  );
}

export default ViewPanel;
