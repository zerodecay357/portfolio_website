"use client";

import { Component, useState, type ReactNode } from "react";
import Image from "next/image";

/** Probes for WebGL once, releasing the test context straight away. */
export function hasWebGL() {
  try {
    const gl = document.createElement("canvas").getContext("webgl2");
    gl?.getExtension("WEBGL_lose_context")?.loseContext();
    return !!gl;
  } catch {
    return false;
  }
}

export function SceneStill({ src }: { src: string }) {
  const [missing, setMissing] = useState(false);
  if (missing) return null;
  return (
    <Image src={src} alt="" fill sizes="100vw" className="object-contain" onError={() => setMissing(true)} />
  );
}

/** Shows `fallback` if anything inside the scene throws. */
export class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
