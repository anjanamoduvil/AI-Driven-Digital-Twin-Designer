import useGraphStore from '../state/useGraphStore';
import { templates } from '../utils/templates';

function TemplatePanel() {
  const applyTemplate = useGraphStore((state) => state.applyTemplate);

  const handleApply = (key: keyof typeof templates) => {
    applyTemplate(templates[key]);
  };

  return (
    <div className="panel">
      <h2>Template library</h2>
      <p>Jump-start with common IoT blueprints.</p>
      <div className="button-row" style={{ justifyContent: 'flex-start', flexWrap: 'wrap', gap: 8 }}>
        <button className="button secondary" onClick={() => handleApply('factory')}>
          Smart factory
        </button>
        <button className="button secondary" onClick={() => handleApply('agriculture')}>
          Smart agriculture
        </button>
        <button className="button secondary" onClick={() => handleApply('energy')}>
          Energy management
        </button>
      </div>
    </div>
  );
}

export default TemplatePanel;
