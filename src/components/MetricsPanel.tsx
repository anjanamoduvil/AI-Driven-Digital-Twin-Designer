import useGraphStore from '../state/useGraphStore';

function MetricsPanel() {
  const showMetrics = useGraphStore((state) => state.showMetrics);
  const setShowMetrics = useGraphStore((state) => state.setShowMetrics);
  const refreshMetrics = useGraphStore((state) => state.refreshMetrics);

  return (
    <div className="panel">
      <h2>Metrics overlay</h2>
      <p>Simulate throughput and latency to color nodes and links.</p>
      <div className="button-row" style={{ justifyContent: 'flex-start', gap: 10 }}>
        <button className="button" onClick={() => setShowMetrics(!showMetrics)}>
          {showMetrics ? 'Hide metrics' : 'Show metrics'}
        </button>
        <button className="button secondary" onClick={refreshMetrics}>
          Refresh metrics
        </button>
      </div>
      <div className="badge-row" style={{ marginTop: 10 }}>
        <span className="tag">Latency: green &lt; 80ms</span>
        <span className="tag warning">80-140ms</span>
        <span className="tag danger">&gt; 140ms</span>
      </div>
    </div>
  );
}

export default MetricsPanel;
