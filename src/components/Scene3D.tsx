import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Line, Html } from '@react-three/drei';
import { ThreeEvent, useFrame, useThree } from '@react-three/fiber';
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

const iconByKind: Record<IoTNode['kind'], string> = {
  sensor: '📡',
  gateway: '🛰️',
  edge: '🖥️',
  cloud: '☁️',
  database: '💾',
  dashboard: '📊',
  actuator: '⚙️',
  service: '🛠️'
};

interface NodeMeshProps {
  node: IoTNode;
  selected: boolean;
  active: boolean;
  onPointerDown: (event: ThreeEvent<PointerEvent>) => void;
  onPointerUp: (event: ThreeEvent<PointerEvent>) => void;
  onPointerMove: (event: ThreeEvent<PointerEvent>) => void;
}

function NodeMesh({ node, selected, active, onPointerDown, onPointerUp, onPointerMove }: NodeMeshProps) {
  const nodeMetrics = useGraphStore((state) => state.nodeMetrics);
  const showMetrics = useGraphStore((state) => state.showMetrics);
  const metric = showMetrics ? nodeMetrics[node.id] : undefined;
  const baseColor = colorByKind[node.kind] ?? '#9ee0a1';
  const color = metric
    ? metric.status === 'error'
      ? '#ff6b6b'
      : metric.status === 'warn'
      ? '#ffd479'
      : '#7bd1ff'
    : baseColor;
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const s = 1 + Math.sin(clock.getElapsedTime() * 2) * 0.04;
    meshRef.current.scale.set(s, s, s);
  });

  return (
    <group
      position={node.position}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
      onPointerMove={onPointerMove}
    >
      <mesh ref={meshRef}>
        <boxGeometry args={[0.46, 0.28, 0.46]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={selected ? 0.5 : active ? 0.25 : 0.08}
          opacity={active ? 1 : 0.4}
          transparent
        />
      </mesh>
      <mesh position={[0, -0.18, 0]}>
        <cylinderGeometry args={[0.18, 0.18, 0.06, 24]} />
        <meshStandardMaterial color={selected ? '#9ee0ff' : '#1f2636'} emissive={'#0f1624'} emissiveIntensity={0.12} />
      </mesh>
      {selected ? (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <ringGeometry args={[0.45, 0.52, 32]} />
          <meshBasicMaterial color={color} opacity={0.8} transparent />
        </mesh>
      ) : null}
      <Html distanceFactor={12} position={[0, 0.7, 0]}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 10px',
            borderRadius: 10,
            background: selected ? 'rgba(50,120,255,0.3)' : 'rgba(12,14,22,0.9)',
            border: '1px solid rgba(255,255,255,0.08)',
            color: '#e8ecff',
            fontSize: 12,
            whiteSpace: 'nowrap',
            opacity: active ? 1 : 0.75,
            boxShadow: '0 6px 20px rgba(0,0,0,0.35)'
          }}
        >
          <span
            style={{
              fontSize: 18,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 26,
              height: 26,
              borderRadius: 8,
              background: 'rgba(255,255,255,0.08)'
            }}
          >
            {iconByKind[node.kind]}
          </span>
          <span style={{ fontWeight: 600 }}>{node.name}</span>
        </div>
      </Html>
    </group>
  );
}

function LinkMesh({
  link,
  from,
  to,
  highlighted,
  metric
}: {
  link: Link;
  from: IoTNode;
  to: IoTNode;
  highlighted: boolean;
  metric?: { latencyMs: number; status: 'ok' | 'warn' | 'error' };
}) {
  const points = useMemo(() => {
    const start = new THREE.Vector3(...from.position);
    const end = new THREE.Vector3(...to.position);
    const mid = start.clone().lerp(end, 0.5).add(new THREE.Vector3(0, 0.6, 0));
    return [start, mid, end];
  }, [from.position, to.position]);

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points, false, 'catmullrom', 0.5), [points]);
  const instancedRef = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const offsets = useMemo(() => Array.from({ length: 18 }, (_, i) => i / 18), []);

  useFrame(({ clock }) => {
    if (!instancedRef.current) return;
    const t = clock.getElapsedTime() * 0.12;
    offsets.forEach((o, i) => {
      const u = (t + o) % 1;
      const pos = curve.getPointAt(u);
      dummy.position.copy(pos);
      dummy.scale.setScalar(0.08);
      dummy.updateMatrix();
      instancedRef.current!.setMatrixAt(i, dummy.matrix);
    });
    instancedRef.current.instanceMatrix.needsUpdate = true;
  });

  const baseColor = metric
    ? metric.status === 'error'
      ? '#ff6b6b'
      : metric.status === 'warn'
      ? '#ffd479'
      : '#7bd1ff'
    : link.status === 'error'
    ? '#ff6b6b'
    : link.status === 'warn'
    ? '#ffd479'
    : '#7bd1ff';
  const color = highlighted ? '#8cf0ff' : baseColor;
  const opacity = highlighted ? 1 : 0.35;

  return (
    <>
      <Line
        points={points}
        color={color}
        linewidth={highlighted ? 3 : 1.5}
        dashed
        dashSize={0.25}
        gapSize={0.18}
        opacity={opacity}
        transparent
      >
        <meshStandardMaterial color={color} transparent opacity={opacity} />
      </Line>
      <instancedMesh ref={instancedRef} args={[undefined as never, undefined as never, 18]}>
        <sphereGeometry args={[0.05, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={0.8} />
      </instancedMesh>
    </>
  );
}

function Scene3D() {
  const nodes = useGraphStore((state) => state.nodes);
  const links = useGraphStore((state) => state.links);
  const updateNodePosition = useGraphStore((state) => state.updateNodePosition);
  const selectedNodeId = useGraphStore((state) => state.selectedNodeId);
  const selectedLinkId = useGraphStore((state) => state.selectedLinkId);
  const setSelectedNodeId = useGraphStore((state) => state.setSelectedNodeId);
  const setSelectedLinkId = useGraphStore((state) => state.setSelectedLinkId);
  const showMetrics = useGraphStore((state) => state.showMetrics);
  const linkMetrics = useGraphStore((state) => state.linkMetrics);
  const cameraPose = useGraphStore((state) => state.cameraPose);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const { camera, controls } = useThree();

  const handlePointerDown = useCallback(
    (id: string) => (event: ThreeEvent<PointerEvent>) => {
      event.stopPropagation();
      setSelectedNodeId(id);
      setSelectedLinkId(null);
      setDraggingId(id);
    },
    [setSelectedLinkId, setSelectedNodeId]
  );

  const handlePointerUp = useCallback((event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setDraggingId(null);
  }, []);

  const handlePointerMove = useCallback(
    (id: string) => (event: ThreeEvent<PointerEvent>) => {
      if (draggingId !== id) return;
      event.stopPropagation();
      const { x, z } = event.point;
      const snappedX = Math.round(x * 2) / 2;
      const snappedZ = Math.round(z * 2) / 2;
      updateNodePosition(id, [snappedX, 0.35, snappedZ]);
    },
    [draggingId, updateNodePosition]
  );

  const idToNode = useMemo(() => Object.fromEntries(nodes.map((n) => [n.id, n])), [nodes]);
  const activeNodeSet = useMemo(() => {
    if (!selectedNodeId && !selectedLinkId) return null;
    const set = new Set<string>();
    if (selectedNodeId) set.add(selectedNodeId);
    if (selectedLinkId) {
      const link = links.find((l) => l.id === selectedLinkId);
      if (link) {
        set.add(link.from);
        set.add(link.to);
      }
    }
    links.forEach((l) => {
      if (l.from === selectedNodeId) set.add(l.to);
      if (l.to === selectedNodeId) set.add(l.from);
    });
    return set;
  }, [links, selectedLinkId, selectedNodeId]);

  useEffect(() => {
    const [tx, ty, tz] = cameraPose.position;
    const [lx, ly, lz] = cameraPose.lookAt;
    camera.position.set(tx, ty, tz);
    camera.lookAt(lx, ly, lz);
    if (controls && 'target' in controls) {
      const ctrl = controls as unknown as { target: THREE.Vector3; update: () => void };
      ctrl.target.set(lx, ly, lz);
      ctrl.update();
    }
  }, [camera, cameraPose.lookAt, cameraPose.position, controls]);

  return (
    <group>
      <gridHelper args={[24, 24, '#1d2236', '#1d2236']} />
      <group position={[0, 0.01, 0]}>
        {links.map((link) => {
          const from = idToNode[link.from];
          const to = idToNode[link.to];
          if (!from || !to) return null;
          const highlighted =
            !selectedNodeId && !selectedLinkId
              ? true
              : selectedLinkId === link.id || link.from === selectedNodeId || link.to === selectedNodeId;
          const metric = showMetrics ? linkMetrics[link.id] : undefined;
          return (
            <group
              key={link.id}
              onPointerDown={(e) => {
                e.stopPropagation();
                setSelectedLinkId(link.id);
                setSelectedNodeId(null);
              }}
            >
              <LinkMesh link={link} from={from} to={to} highlighted={highlighted} metric={metric} />
            </group>
          );
        })}
      </group>
      {nodes.map((node) => (
        <NodeMesh
          key={node.id}
          node={node}
          selected={selectedNodeId === node.id}
          active={!activeNodeSet || activeNodeSet.has(node.id)}
          onPointerDown={handlePointerDown(node.id)}
          onPointerUp={handlePointerUp}
          onPointerMove={handlePointerMove(node.id)}
        />
      ))}
    </group>
  );
}

export default Scene3D;
