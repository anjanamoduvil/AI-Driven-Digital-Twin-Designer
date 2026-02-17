import { saveAs } from 'file-saver';
import useGraphStore from '../state/useGraphStore';

function ExportPanel() {
  const graph = useGraphStore((state) => ({
    nodes: state.nodes,
    links: state.links,
    narrative: state.narrative
  }));

  const handleDownload = () => {
    const blob = new Blob([JSON.stringify(graph, null, 2)], { type: 'application/json' });
    saveAs(blob, 'iot-topology.json');
  };

  return (
    <div className="panel">
      <h2>Export</h2>
      <p>Download the current topology as JSON.</p>
      <div className="button-row" style={{ justifyContent: 'flex-start' }}>
        <button className="button secondary" onClick={handleDownload}>
          Download JSON
        </button>
      </div>
    </div>
  );
}

export default ExportPanel;
