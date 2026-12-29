"use client";

import { Suspense, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import PauseButton from "@/components/work/PauseButton";
import { SceneBoundary, SceneStill, hasWebGL } from "./SceneFallback";
import Settle from "./Settle";
import { useOnScreen } from "./hooks";
import { SCENE_HEIGHT } from "./sceneHeight";

/**
 * Orbitable viewport for case-study scenes, drawn straight onto the page.
 * Pauses offscreen, and falls back to a still where WebGL is unavailable.
 */
export default function Scene3DShell({
  children,
  cameraPosition,
  target,
  animate = true,
  lowPower = false,
  label,
  still,
}: {
  children: ReactNode;
  cameraPosition: [number, number, number];
  target: [number, number, number];
  animate?: boolean;
  lowPower?: boolean;
  label: string;
  still: string;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const onScreen = useOnScreen(wrap);
  const [supported] = useState(hasWebGL);
  const [paused, setPaused] = useState(false);
  const moving = animate && !paused;
  const fallback = <SceneStill src={still} />;

  return (
    <div className={`relative w-full overflow-hidden ${SCENE_HEIGHT}`}>
      {/* Vertical swipes scroll the page; only sideways drags turn the model */}
      <div
        ref={wrap}
        className="absolute inset-0 touch-pan-y cursor-grab active:cursor-grabbing [&_*]:touch-pan-y!"
        role="img"
        aria-label={label}
      >
        {supported ? (
          <SceneBoundary fallback={fallback}>
            <Canvas
              shadows={lowPower ? false : "percentage"}
              frameloop={!onScreen ? "never" : moving ? "always" : "demand"}
              camera={{ position: cameraPosition, fov: lowPower ? 44 : 34, near: 0.1, far: 80 }}
              dpr={lowPower ? [1, 1.5] : [1, 1.75]}
              gl={{ powerPreference: "high-performance", alpha: true }}
            >
              <Suspense fallback={null}>
                {children}
                <Preload all />
              </Suspense>
              <OrbitControls
                makeDefault
                target={target}
                enablePan={false}
                enableZoom={false}
                enableDamping
                autoRotate={moving}
                autoRotateSpeed={0.5}
                maxPolarAngle={Math.PI / 2.1}
              />
              <Settle active={!animate && onScreen} />
            </Canvas>
          </SceneBoundary>
        ) : (
          fallback
        )}
      </div>
      {supported && animate && (
        <PauseButton playing={!paused} what="3D model" onClick={() => setPaused((p) => !p)} />
      )}
    </div>
  );
}
