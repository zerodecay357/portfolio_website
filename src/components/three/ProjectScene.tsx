"use client";

import dynamic from "next/dynamic";
import type { SceneKind } from "./ProjectSceneLoader";
import Scene3DShell from "./Scene3DShell";
import { useMediaQuery, useReducedMotionPref } from "./hooks";

const HexapodRig = dynamic(() => import("./HexapodRig"), { ssr: false });
const LidarPointCloud = dynamic(() => import("./LidarPointCloud"), { ssr: false });

const VIEW: Record<
  SceneKind,
  { camera: [number, number, number]; target: [number, number, number]; label: string }
> = {
  hexapod: {
    camera: [3.3, 1.7, 3.7],
    target: [0, 0.35, 0],
    label: "3D model of the Hexabot hexapod walking on the spot. Drag sideways to turn it.",
  },
  "lidar-map": {
    camera: [4.6, 4.4, 5.2],
    target: [0, 0.3, 0],
    label:
      "3D LiDAR point cloud of a simulated room, grey at the floor and green near the ceiling, with the robot's path through it. Drag sideways to turn it.",
  },
};

export default function ProjectScene({ kind, slug }: { kind: SceneKind; slug: string }) {
  const animate = !useReducedMotionPref();
  const lowPower = useMediaQuery("(max-width: 767px)");
  const view = VIEW[kind];

  return (
    <Scene3DShell
      cameraPosition={view.camera}
      target={view.target}
      animate={animate}
      lowPower={lowPower}
      label={view.label}
      still={`/media/${slug}/scene.jpg`}
    >
      {kind === "hexapod" && <HexapodRig animate={animate} lowPower={lowPower} />}
      {kind === "lidar-map" && <LidarPointCloud animate={animate} lowPower={lowPower} />}
    </Scene3DShell>
  );
}
