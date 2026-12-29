"use client";

import dynamic from "next/dynamic";
import type { Project } from "@/lib/types";
import { SCENE_HEIGHT } from "./sceneHeight";

export type SceneKind = NonNullable<Project["threeD"]>;

// Kept separate from ProjectScene so this module, which every project page
// imports, stays free of three/r3f/drei. Those load only where a scene renders.
const ProjectScene = dynamic(() => import("./ProjectScene"), {
  ssr: false,
  loading: () => <div aria-hidden="true" className={`w-full ${SCENE_HEIGHT}`} />,
});

export default function ProjectSceneLoader({ kind, slug }: { kind: SceneKind; slug: string }) {
  return <ProjectScene kind={kind} slug={slug} />;
}
