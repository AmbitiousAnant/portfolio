'use client';

import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface ScatterCylinderSceneProps {
  rotationValue: number;
  scatterPulse: number;
  isDragging: boolean;
  isCompact: boolean;
}

function seeded(seed: number): number {
  const x = Math.sin(seed * 19.37 + 41.13) * 43758.5453;
  return x - Math.floor(x);
}

function ScatterCylinderMesh({
  rotationValue,
  scatterPulse,
  isDragging,
  isCompact,
}: ScatterCylinderSceneProps) {
  const count = isCompact ? 380 : 960;
  const groupRef = useRef<THREE.Group>(null);
  const pointsRef = useRef<THREE.Points>(null);
  const scatterRef = useRef(0);

  const particleData = useMemo(() => {
    const basePos = new Float32Array(count * 3);
    const scatterPos = new Float32Array(count * 3);
    const livePos = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#7dd3fc'),
      new THREE.Color('#22d3ee'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#f8fafc'),
    ];

    const radius = 5.4;
    const height = 4.8;

    for (let i = 0; i < count; i++) {
      const theta = seeded(i * 4 + 1) * Math.PI * 2;
      const yNorm = seeded(i * 4 + 2) - 0.5;
      const ringSnap = Math.round(yNorm * 10) / 10;
      const cy = ringSnap * height;

      const cx = Math.cos(theta) * radius;
      const cz = Math.sin(theta) * radius;

      basePos[i * 3] = cx;
      basePos[i * 3 + 1] = cy;
      basePos[i * 3 + 2] = cz;

      // Scattered orbital radial burst coordinates
      const burstR = radius + 2.2 + seeded(i * 4 + 3) * 4.5;
      const burstTheta = theta + (seeded(i * 5 + 7) - 0.5) * 0.9;
      const burstY = cy + (seeded(i * 6 + 11) - 0.5) * 3.8;

      scatterPos[i * 3] = Math.cos(burstTheta) * burstR;
      scatterPos[i * 3 + 1] = burstY;
      scatterPos[i * 3 + 2] = Math.sin(burstTheta) * burstR;

      livePos[i * 3] = cx;
      livePos[i * 3 + 1] = cy;
      livePos[i * 3 + 2] = cz;

      const c = palette[Math.floor(seeded(i * 3 + 9) * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { basePos, scatterPos, livePos, colors };
  }, [count]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);

    if (groupRef.current) {
      // Sync cylinder rotation with active carousel index + subtle breathing tilt
      const targetRotY = -rotationValue * ((54 * Math.PI) / 180) + state.clock.elapsedTime * 0.08;
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotY,
        dt * 5.5
      );
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.4) * 0.04 + 0.08;
    }

    const targetScatter = isDragging || scatterPulse > 0.1 ? 1 : 0;
    scatterRef.current = THREE.MathUtils.lerp(
      scatterRef.current,
      targetScatter,
      dt * (targetScatter > scatterRef.current ? 7 : 3.2)
    );

    if (pointsRef.current) {
      const attr = pointsRef.current.geometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const arr = attr.array as Float32Array;
      const s = scatterRef.current;

      for (let i = 0; i < count * 3; i++) {
        arr[i] = THREE.MathUtils.lerp(
          particleData.basePos[i],
          particleData.scatterPos[i],
          s
        );
      }
      attr.needsUpdate = true;
    }
  });

  return (
    <>
      <ambientLight intensity={0.45} />
      <pointLight position={[0, 3, 6]} intensity={2.0} color="#7dd3fc" />
      <pointLight position={[0, -3, -6]} intensity={1.6} color="#8b5cf6" />

      <group ref={groupRef} position={[0, 0, -2.5]}>
        <points ref={pointsRef} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[particleData.livePos, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[particleData.colors, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={isCompact ? 0.085 : 0.072}
            vertexColors
            transparent
            opacity={0.78}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        {/* Architectural Cylinder Top & Bottom Wireframe Rings */}
        {[-2.35, 0, 2.35].map((yPos, idx) => (
          <mesh
            key={yPos}
            position={[0, yPos, 0]}
            rotation={[Math.PI / 2, 0, 0]}
          >
            <ringGeometry args={[5.35, 5.42, 64]} />
            <meshBasicMaterial
              color={idx === 1 ? '#8b5cf6' : '#7dd3fc'}
              transparent
              opacity={idx === 1 ? 0.14 : 0.22}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        ))}
      </group>
    </>
  );
}

export default function ScatterCylinderCanvas(
  props: ScatterCylinderSceneProps
) {
  return (
    <Canvas
      dpr={props.isCompact ? [1, 1.25] : [1, 1.6]}
      camera={{ position: [0, 0, 10.5], fov: 46, near: 0.1, far: 60 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="h-full w-full"
    >
      <ScatterCylinderMesh {...props} />
    </Canvas>
  );
}
