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

const TUNNEL_DEPTH = 135;
const FRONT_CLIP = 10;

function seededValue(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function HyperspaceTunnel({ warpBoost, isCompact, paused }: HyperspaceSceneProps) {
  const starCount = isCompact ? 800 : 2100;
  const streakCount = isCompact ? 75 : 190;
  const neuralCount = isCompact ? 420 : 1050;

  const rigRef = useRef<THREE.Group>(null);
  const starsRef = useRef<THREE.Points>(null);
  const streaksRef = useRef<THREE.LineSegments>(null);
  const neuralRef = useRef<THREE.Points>(null);
  const ringsRef = useRef<THREE.Group>(null);
  const speedRef = useRef(7.5);
  const streakZRef = useRef<Float32Array>(new Float32Array(0));

  const starData = useMemo(() => {
    const positions = new Float32Array(starCount * 3);
    const colors = new Float32Array(starCount * 3);
    const speeds = new Float32Array(starCount);

    const palette = [
      new THREE.Color('#65e7f5'),
      new THREE.Color('#91bfff'),
      new THREE.Color('#8875ff'),
      new THREE.Color('#b9a8ff'),
      new THREE.Color('#f5f7ff'),
    ];

    for (let i = 0; i < starCount; i++) {
      const angle = seededValue(i * 3 + 1) * Math.PI * 2;
      const radialBias = Math.pow(seededValue(i * 3 + 2), 0.74);
      const radius = 2.8 + radialBias * 27;
      const z = -seededValue(i * 3 + 3) * TUNNEL_DEPTH + FRONT_CLIP;

      positions[i * 3] = Math.cos(angle) * radius;
      positions[i * 3 + 1] = Math.sin(angle) * radius * 0.78;
      positions[i * 3 + 2] = z;

      speeds[i] = 0.55 + seededValue(i * 7 + 5) * 0.85;

      const colorChoice = palette[Math.floor(seededValue(i * 5 + 9) * palette.length)];
      colors[i * 3] = colorChoice.r;
      colors[i * 3 + 1] = colorChoice.g;
      colors[i * 3 + 2] = colorChoice.b;
    }

    return { positions, colors, speeds };
  }, [starCount]);

  // Organic AI Neural Particle Sphere (Fibonacci lattice with subtle harmonic shell variation)
  const neuralData = useMemo(() => {
    const positions = new Float32Array(neuralCount * 3);
    const colors = new Float32Array(neuralCount * 3);
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    const cyan = new THREE.Color('#65e7f5');
    const ice = new THREE.Color('#91bfff');
    const violet = new THREE.Color('#8875ff');
    const lavender = new THREE.Color('#b9a8ff');

    for (let i = 0; i < neuralCount; i++) {
      const t = i / neuralCount;
      const y = 1 - t * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;

      const wave = 1 + 0.08 * Math.sin(theta * 3 + y * 5);
      const r = 4.6 * wave;

      positions[i * 3] = Math.cos(theta) * radiusAtY * r;
      positions[i * 3 + 1] = y * r;
      positions[i * 3 + 2] = Math.sin(theta) * radiusAtY * r;

      const c =
        t < 0.3
          ? cyan.clone().lerp(ice, t / 0.3)
          : t < 0.7
            ? ice.clone().lerp(violet, (t - 0.3) / 0.4)
            : violet.clone().lerp(lavender, (t - 0.7) / 0.3);

      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    return { positions, colors };
  }, [neuralCount]);

  const streakData = useMemo(() => {
    const positions = new Float32Array(streakCount * 6);
    const colors = new Float32Array(streakCount * 6);
    const xySpeed = new Float32Array(streakCount * 3);
    const initialZ = new Float32Array(streakCount);

    const cyan = new THREE.Color('#65e7f5');
    const violet = new THREE.Color('#8875ff');
    const ice = new THREE.Color('#91bfff');

    for (let i = 0; i < streakCount; i++) {
      const angle = seededValue(i * 11 + 17) * Math.PI * 2;
      const radius = 3.6 + seededValue(i * 11 + 19) * 20;
      const x = Math.cos(angle) * radius;
      const y = Math.sin(angle) * radius * 0.78;
      const z = -seededValue(i * 11 + 23) * TUNNEL_DEPTH + FRONT_CLIP;

      xySpeed[i * 3] = x;
      xySpeed[i * 3 + 1] = y;
      xySpeed[i * 3 + 2] = 0.8 + seededValue(i * 11 + 29) * 0.8;
      initialZ[i] = z;

      const headColor = i % 3 === 0 ? violet : i % 2 === 0 ? cyan : ice;
      const tailColor = new THREE.Color('#070912');

      positions[i * 6] = x;
      positions[i * 6 + 1] = y;
      positions[i * 6 + 2] = z - 2.8;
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
    const targetSpeed = warpBoost ? 24 : 7.8;
    speedRef.current = THREE.MathUtils.lerp(speedRef.current, targetSpeed, dt * 2.8);
    const baseVelocity = speedRef.current;

    if (rigRef.current) {
      const targetRotY = -state.pointer.x * (isCompact ? 0.025 : 0.065);
      const targetRotX = state.pointer.y * (isCompact ? 0.02 : 0.045);
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetRotY,
        dt * 2.4
      );
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetRotX,
        dt * 2.4
      );
    }

    if (neuralRef.current) {
      neuralRef.current.rotation.y =
        state.clock.elapsedTime * 0.09 + state.pointer.x * 0.25;
      neuralRef.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.22) * 0.14 + state.pointer.y * 0.18;
      const scalePulse = 1 + Math.sin(state.clock.elapsedTime * 0.7) * 0.02;
      neuralRef.current.scale.setScalar(scalePulse);
    }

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
      starsRef.current.rotation.z = state.clock.elapsedTime * 0.012;
    }

    if (streaksRef.current && streakZRef.current.length === streakCount) {
      const posAttr = streaksRef.current.geometry.getAttribute(
        'position'
      ) as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      const streakLength = THREE.MathUtils.lerp(
        2.6,
        9.2,
        (baseVelocity - 7.8) / 16.2
      );

      for (let i = 0; i < streakCount; i++) {
        const x = streakData.xySpeed[i * 3];
        const y = streakData.xySpeed[i * 3 + 1];
        const speedMult = streakData.xySpeed[i * 3 + 2];
        let z = streakZRef.current[i] + baseVelocity * 1.35 * speedMult * dt;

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
      streaksRef.current.rotation.z = state.clock.elapsedTime * 0.012;
    }

    if (ringsRef.current) {
      ringsRef.current.children.forEach((child, idx) => {
        child.position.z += baseVelocity * 0.38 * dt;
        if (child.position.z > 4) {
          child.position.z = -116;
        }
        child.rotation.z =
          state.clock.elapsedTime * 0.022 * (idx % 2 === 0 ? 1 : -1);
      });
    }
  });

  return (
    <>
      <color attach="background" args={['#070912']} />
      <fog attach="fog" args={['#070912', 24, 134]} />

      <ambientLight intensity={0.42} />
      <pointLight position={[5, 2, -25]} intensity={2.2} color="#65e7f5" distance={110} />
      <pointLight position={[10, -6, -65]} intensity={1.9} color="#8875ff" distance={120} />

      <group ref={rigRef}>
        <Sparkles
          count={isCompact ? 30 : 64}
          scale={[26, 18, 58]}
          position={[0, 0, -32]}
          size={1.45}
          speed={warpBoost ? 0.65 : 0.18}
          opacity={0.38}
          color="#91bfff"
        />

        {/* Organic Interactive AI Particle Field */}
        <points
          ref={neuralRef}
          position={isCompact ? [1.2, 2.2, -16] : [6.4, 0.4, -14]}
          frustumCulled={false}
        >
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              args={[neuralData.positions, 3]}
            />
            <bufferAttribute
              attach="attributes-color"
              args={[neuralData.colors, 3]}
            />
          </bufferGeometry>
          <pointsMaterial
            size={isCompact ? 0.095 : 0.088}
            vertexColors
            transparent
            opacity={0.78}
            sizeAttenuation
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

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
            size={isCompact ? 0.15 : 0.135}
            vertexColors
            transparent
            opacity={0.82}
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
            opacity={warpBoost ? 0.65 : 0.34}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>

        <group ref={ringsRef}>
          {[-18, -38, -58, -78, -98, -118].map((zPos, idx) => (
            <mesh key={zPos} position={[0, 0, zPos]}>
              <ringGeometry args={[10.8 + idx * 0.6, 10.9 + idx * 0.6, 56]} />
              <meshBasicMaterial
                color={idx % 2 === 0 ? '#65e7f5' : '#8875ff'}
                transparent
                opacity={idx % 2 === 0 ? 0.07 : 0.055}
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
      camera={{ position: [0, 0, 12], fov: 56, near: 0.1, far: 160 }}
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
