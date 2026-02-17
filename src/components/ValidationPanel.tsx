import useGraphStore from '../state/useGraphStore';

function ValidationPanel() {
  const validation = useGraphStore((state) => state.validation);

  const renderList = (items: string[], tone: 'info' | 'warning' | 'danger') => (
    <div className="list">
      {items.map((item, idx) => (
        <div key={`${tone}-${idx}`} className={`list-item ${tone}`}>
          {item}
        </div>
      ))}
    </div>
  );

  return (
    <div className="panel">
      <h2>Logic checks</h2>
      <p>Early sanity checks for connectivity and definitions.</p>
      {validation.errors.length === 0 && validation.warnings.length === 0 ? (
        <div className="tag">Looks consistent</div>
      ) : null}
      {validation.errors.length > 0 && renderList(validation.errors, 'danger')}
      {validation.warnings.length > 0 && renderList(validation.warnings, 'warning')}
      {validation.info.length > 0 && renderList(validation.info, 'info')}
    </div>
  );
}

export default ValidationPanel;
