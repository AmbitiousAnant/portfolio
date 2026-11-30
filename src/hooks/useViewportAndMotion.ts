'use client';

import { useSyncExternalStore } from 'react';

function subscribeReducedMotion(callback: () => void) {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function useReducedMotionPreference(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  );
}

function subscribeCompactViewport(callback: () => void) {
  const mq = window.matchMedia('(max-width: 767px)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getCompactViewportSnapshot() {
  return window.matchMedia('(max-width: 767px)').matches;
}

export function useIsCompactViewport(): boolean {
  return useSyncExternalStore(
    subscribeCompactViewport,
    getCompactViewportSnapshot,
    () => false
  );
}

function subscribeTabletViewport(callback: () => void) {
  const mq = window.matchMedia('(min-width: 768px) and (max-width: 1023px)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function getTabletViewportSnapshot() {
  return window.matchMedia('(min-width: 768px) and (max-width: 1023px)').matches;
}

export function useIsTabletViewport(): boolean {
  return useSyncExternalStore(
    subscribeTabletViewport,
    getTabletViewportSnapshot,
    () => false
  );
}

let cachedWebGLSupport: boolean | null = null;

function subscribeNoop() {
  return () => {};
}

function getWebGLSnapshot(): boolean {
  if (cachedWebGLSupport !== null) return cachedWebGLSupport;
  try {
    const canvas = document.createElement('canvas');
    const gl =
      canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
    cachedWebGLSupport = Boolean(gl);
  } catch {
    cachedWebGLSupport = false;
  }
  return cachedWebGLSupport;
}

export function useWebGLSupport(): boolean {
  return useSyncExternalStore(subscribeNoop, getWebGLSnapshot, () => true);
}
