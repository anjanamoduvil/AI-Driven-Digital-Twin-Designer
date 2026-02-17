import { FormEvent, useState } from 'react';
import useGraphStore from '../state/useGraphStore';

function PromptPanel() {
  const parseAndSet = useGraphStore((state) => state.parseAndSet);
  const currentNarrative = useGraphStore((state) => state.narrative);
  const [text, setText] = useState(currentNarrative);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    parseAndSet(text || '');
  };

  const handleExample = () => {
    setText('Sensors send telemetry -> Gateway -> Edge analytics -> Cloud database -> Dashboards');
  };

  return (
    <div className="panel">
      <h2>Describe your IoT system</h2>
      <p>Type in natural language. The assistant will sketch nodes and connections.</p>
      <form onSubmit={handleSubmit}>
        <textarea
          className="textarea"
          placeholder="e.g., Temperature sensors forward to an MQTT gateway, processed at the edge, then stored in a database and visualized on dashboards."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <div className="button-row">
          <button type="button" className="button secondary" onClick={handleExample}>
            Use example
          </button>
          <button type="submit" className="button">
            Generate layout
          </button>
        </div>
      </form>
    </div>
  );
}

export default PromptPanel;
