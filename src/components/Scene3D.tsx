import { useMemo, useRef } from 'react';
import { Line, Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import useGraphStore from '../state/useGraphStore';
import { IoTNode, Link } from '../types/graph';

const colorByKind: Record<IoTNode['kind'], string> = {
  sensor: '#7bd1ff',
  gateway: '#9af28f',
  edge: '#ffde7b',
  cloud: '#c29bff',
  database: '#ffa3d1',
  dashboard: '#8ae8ff',
  actuator: '#ffb17a',
  service: '#9ee0a1'
};

function NodeMesh({ node }: { node: IoTNode }) {
  const color = colorByKind[node.kind] ?? '#9ee0a1';
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.04;
    meshRef.current.scale.set(s, s, s);
  });

  return (
    <group position={node.position}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[0.35, 28, 28]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.25} />
      </mesh>
      <Html distanceFactor={12} position={[0, 0.7, 0]}>
        <div
          style={{
            padding: '4px 8px',
            borderRadius: 8,
            background: 'rgba(15,17,26,0.85)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#e8ecff',
            fontSize: 12,
            whiteSpace: 'nowrap'
          }}
        >
          {node.name}
        </div>
      </Html>
    </group>
  );
}

function LinkMesh({ link, from, to }: { link: Link; from: IoTNode; to: IoTNode }) {
  const points = useMemo(() => {
    const start = new THREE.Vector3(...from.position);
    const end = new THREE.Vector3(...to.position);
    const mid = start.clone().lerp(end, 0.5).add(new THREE.Vector3(0, 0.6, 0));
    return [start, mid, end];
  }, [from.position, to.position]);

  return (
    <Line points={points} color="#7bd1ff" linewidth={2} dashed dashSize={0.25} gapSize={0.18}>
      <meshStandardMaterial
        color={link.status === 'error' ? '#ff6b6b' : link.status === 'warn' ? '#ffd479' : '#7bd1ff'}
      />
    </Line>
  );
}

function Scene3D() {
  const nodes = useGraphStore((state) => state.nodes);
  const links = useGraphStore((state) => state.links);
  const idToNode = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);

  return (
    <group>
      <gridHelper args={[24, 24, '#1d2236', '#1d2236']} />
      <group position={[0, 0.01, 0]}>
        {links.map((link) => {
          const from = idToNode[link.from];
          const to = idToNode[link.to];
          if (!from || !to) return null;
          return <LinkMesh key={link.id} link={link} from={from} to={to} />;
        })}
      </group>
      {nodes.map((node) => (
        <NodeMesh key={node.id} node={node} />
      ))}
    </group>
  );
}

export default Scene3D;
