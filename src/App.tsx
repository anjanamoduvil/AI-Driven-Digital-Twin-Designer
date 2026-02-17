import { useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import PromptPanel from './components/PromptPanel';
import GraphPanel from './components/GraphPanel';
import ValidationPanel from './components/ValidationPanel';
import TemplatePanel from './components/TemplatePanel';
import NodeDetailsPanel from './components/NodeDetailsPanel';
import MetricsPanel from './components/MetricsPanel';
import ViewPanel from './components/ViewPanel';
import ExportPanel from './components/ExportPanel';
import HudOverlay from './components/HudOverlay';
import Scene3D from './components/Scene3D';
import useGraphStore from './state/useGraphStore';
import { parseNarrative } from './utils/nlParser';
import './styles/layout.css';

function App() {
  const setGraph = useGraphStore((state) => state.setGraph);

  useEffect(() => {
    const initial = parseNarrative(
      'Gateway connects sensors and dashboards; include a database logging store and alerting service.'
    );
    setGraph(initial);
  }, [setGraph]);

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1>AI-Driven Digital Twin Designer</h1>
          <p className="subtitle">Sketch IoT systems in natural language, see them in 3D, validate fast.</p>
        </div>
      </header>
      <main className="app-main">
        <section className="left-pane">
          <PromptPanel />
          <TemplatePanel />
          <MetricsPanel />
          <ValidationPanel />
          <ViewPanel />
          <NodeDetailsPanel />
          <ExportPanel />
          <GraphPanel />
        </section>
        <section className="right-pane">
          <Canvas camera={{ position: [6, 6, 10], fov: 45 }}>
            <color attach="background" args={[0.03, 0.04, 0.08]} />
            <ambientLight intensity={0.7} />
            <directionalLight position={[5, 10, 2]} intensity={0.9} />
            <Scene3D />
            <OrbitControls enableDamping makeDefault />
          </Canvas>
          <HudOverlay />
        </section>
      </main>
    </div>
  );
}

export default App;
