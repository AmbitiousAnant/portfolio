'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sparkles } from '@react-three/drei';
import * as THREE from 'three';

interface HyperspaceSceneProps {
  warpBoost: boolean;
  isCompact: boolean;
  paused: boolean;
}

const TUNNEL_DEPTH = 130;
const FRONT_CLIP = 10;

function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function HyperspaceTunnel({ warpBoost, isCompact, paused }: HyperspaceSceneProps) {
  const starCount = isCompact ? 950 : 2400;
  const streakCount = isCompact ? 110 : 280;

  const rigRef = useRef<THREE.Group>(null);
  const starsRef = useRef<THREE.Points>(null);
  const streaksRef = useRef<THREE.LineSegments>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const speedRef = useRef(11);
  const streakZRef = useRef<Float32Array>(new Float32Array(0));

  const starData = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const speeds = new Float32Array(starCount);

    const palette = [
      new THREE.Color('#22d3ee'),
      new THREE.Color('#93c5fd'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#f8fafc'),
    ];

    for (let i = 0; i < starCount; i++) {
      const angle = seededValue(i * 3 + 1) * Math.PI * 2;
      const radialBias = Math.pow(seededValue(i * 3 + 2), 0.72);
      const radius = 2.4 + radialBias * 26;
      const z = -seededValue(i * 3 + 3) * TUNNEL_DEPTH + FRONT_CLIP;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.76;
      positions[i * 3 + 2] = z;

      speeds[i] = 0.65 + seededValue(i * 7 + 5) * 0.9;

      const colorChoice = palette[Math.floor(seededValue(i * 5 + 9) * palette.length)];
      colors[i * 3] = colorChoice.r;
      colors[i * 3 + 1] = colorChoice.g;
      colors[i * 3 + 2] = colorChoice.b;
    }

    return { positions, colors, speeds };
  }, [starCount]);

  const streakData = useMemo(() => {
    const positions = new Float32Array(streakCount * 6);
    const colors = new Float32Array(streakCount * 6);
    const xySpeed = new Float32Array(streakCount * 3); // x, y, speed
    const initialZ = new Float32Array(streakCount);

    const cyan = new THREE.Color('#22d3ee');
    const violet = new THREE.Color('#8b5cf6');
    const ice = new THREE.Color('#bae6fd');

    for (let i = 0; i < streakCount; i++) {
      const angle = seededValue(i * 11 + 17) * Math.PI * 2;
      const radius = 3.2 + seededValue(i * 11 + 19) * 19;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.78;
      const z = -seededValue(i * 11 + 23) * TUNNEL_DEPTH + FRONT_CLIP;

      xySpeed[i * 3] = x;
      xySpeed[i * 3 + 1] = y;
      xySpeed[i * 3 + 2] = 0.9 + seededValue(i * 11 + 29) * 0.95;
      initialZ[i] = z;

      const headColor = i % 3 === 0 ? violet : i % 2 === 0 ? cyan : ice;
      const tailColor = new THREE.Color('#070b14');

      positions[i * 6] = x;
      positions[i * 6 + 1] = y;
      positions[i * 6 + 2] = z - 3.6;
      colors[i * 6] = tailColor.r;
      colors[i * 6 + 1] = tailColor.g;
      colors[i * 6 + 2] = tailColor.b;

      positions[i * 6 + 3] = x;
      positions[i * 6 + 4] = y;
      positions[i * 6 + 5] = z;
      colors[i * 6 + 3] = headColor.r;
      colors[i * 6 + 4] = headColor.g;
      colors[i * 6 + 5] = headColor.b;
    }

    return { positions, colors, xySpeed, initialZ };
  }, [streakCount]);

  useEffect(() => {
    streakZRef.current = new Float32Array(streakData.initialZ);
  }, [streakData]);

  useFrame((state, delta) => {
    if (paused) return;
    const dt = Math.min(delta, 0.05);
    const targetSpeed = warpBoost ? 46 : 12.5;
    speedRef.current = THREE.MathUtils.lerp(speedRef.current, targetSpeed, dt * 3.5);
    const baseVelocity = speedRef.current;

    // Subtle pointer parallax applied to the tunnel group rig
    if (rigRef.current) {
      const targetRotY = -state.pointer.x * (isCompact ? 0.03 : 0.075);
      const targetRotX = state.pointer.y * (isCompact ? 0.025 : 0.055);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        dt * 2.6
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        dt * 2.6
      );
    }

    // Advance star particles
    if (starsRef.current) {
      const posAttr = starsRef.current.geometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < starCount; i++) {
        let z = arr[i * 3 + 2] + baseVelocity * starData.speeds[i] * dt;
        if (z > FRONT_CLIP) {
          z = -TUNNEL_DEPTH + (z - FRONT_CLIP);
        }
        arr[i * 3 + 2] = z;
      }
      posAttr.needsUpdate = true;
      starsRef.current.rotation.z = state.clock.elapsedTime * 0.018;
    }

    // Advance light streaks
    if (streaksRef.current && streakZRef.current.length === streakCount) {
      const posAttr = streaksRef.current.geometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const streakLength = THREE.MathUtils.lerp(
        3.2,
        13.5,
        (baseVelocity - 12.5) / 33.5
      );

      for (let i = 0; i < streakCount; i++) {
        const x = streakData.xySpeed[i * 3];
        const y = streakData.xySpeed[i * 3 + 1];
        const speedMult = streakData.xySpeed[i * 3 + 2];
        let z = streakZRef.current[i] + baseVelocity * 1.45 * speedMult * dt;

        if (z > FRONT_CLIP + 6) {
          z = -TUNNEL_DEPTH;
        }
        streakZRef.current[i] = z;

        arr[i * 6] = x;
        arr[i * 6 + 1] = y;
        arr[i * 6 + 2] = z - streakLength;

        arr[i * 6 + 3] = x;
        arr[i * 6 + 4] = y;
        arr[i * 6 + 5] = z;
      }
      posAttr.needsUpdate = true;
      streaksRef.current.rotation.z = state.clock.elapsedTime * 0.018;
    }

    // Drift subtle concentric geometric depth rings forward
    if (ringsRef.current) {
      ringsRef.current.children.forEach((child, idx) => {
        child.position.z += baseVelocity * 0.45 * dt;
        if (child.position.z > 4) {
          child.position.z = -116;
        }
        child.rotation.z =
          state.clock.elapsedTime * 0.03 * (idx % 2 === 0 ? 1 : -1);
      });
    }
  });

  return (
    <>
      <color attach="background" args={['#04050a']} />
      <fog attach="fog" args={['#04050a', 24, 132]} />

      <ambientLight intensity={0.4} />
      <pointLight position={[0, 0, -45]} intensity={2.4} color="#22d3ee" distance={110} />
      <pointLight position={[12, -8, -70]} intensity={1.8} color="#8b5cf6" distance={120} />

      <group ref={rigRef}>
        <Sparkles
          count={isCompact ? 36 : 80}
          scale={[26, 18, 60]}
          position={[0, 0, -34]}
          size={1.6}
          speed={warpBoost ? 0.9 : 0.25}
          opacity={0.42}
          color="#93c5fd"
        />

        <points ref={starsRef} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[starData.positions, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[starData.colors, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={isCompact ? 0.17 : 0.15}
            vertexColors
            transparent
            opacity={0.86}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <lineSegments ref={streaksRef} frustumCulled={false}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[streakData.positions, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[streakData.colors, 3]}
            />
          </bufferGeometry>
          <lineBasicMaterial
            vertexColors
            transparent
            opacity={warpBoost ? 0.82 : 0.45}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>

        <group ref={ringsRef}>
          {[-16, -36, -56, -76, -96, -116].map((zPos, idx) => (
            <mesh key={zPos} position={[0, 0, zPos]}>
              <ringGeometry args={[10.5 + idx * 0.6, 10.62 + idx * 0.6, 48]} />
              <meshBasicMaterial
                color={idx % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
                transparent
                opacity={idx % 2 === 0 ? 0.08 : 0.06}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          ))}
        </group>
      </group>
    </>
  );
}

export default function HyperspaceCanvas({
  warpBoost,
  isCompact,
  paused,
}: HyperspaceSceneProps) {
  return (
    <Canvas
      dpr={isCompact ? [1, 1.35] : [1, 1.75]}
      camera={{ position: [0, 0, 12], fov: 58, near: 0.1, far: 160 }}
      gl={{
        antialias: !isCompact,
        alpha: false,
        powerPreference: 'high-performance',
      }}
      className="h-full w-full"
    >
      <HyperspaceTunnel
        warpBoost={warpBoost}
        isCompact={isCompact}
        paused={paused}
      />
    </Canvas>
  );
}
