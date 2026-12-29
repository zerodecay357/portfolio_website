import type { Build, Project } from "./types";
import xterra from "@/content/projects/xterra";
import hexabot from "@/content/projects/hexabot-v2";
import vitFpga from "@/content/projects/vit-fpga";
import apportionment from "@/content/projects/apportionment-manipulation";
import kfs from "@/content/projects/kfs-synth";
import flyingHexapod from "@/content/projects/flying-hexapod";
import riscv from "@/content/projects/riscv-simulator";
import lidar from "@/content/projects/lidar-mapping";
import leveldb from "@/content/projects/leveldb-range";
import quant from "@/content/projects/qube-quant-strategy";
import notra from "@/content/projects/notra";
import football from "@/content/projects/football-agent";

export const projects: Project[] = [
  xterra,
  hexabot,
  flyingHexapod,
  vitFpga,
  apportionment,
  kfs,
  riscv,
  lidar,
  leveldb,
  quant,
  notra,
  football,
];

export const caseStudies = projects.filter((p) => p.tier === 1);
export const shortWork = projects.filter((p) => p.tier === 2);

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

const GITHUB = "https://github.com/zerodecay357";

export const builds: Build[] = [
  {
    title: "Waypoint robot",
    oneLiner: "A simulated four-wheel robot that plans its own path through five waypoints and avoids obstacles. First place, Inter-Hostel Tech GC.",
    field: "Robotics",
    href: `${GITHUB}/MECHATRONIC-MASTERY_techgc-25_robotics`,
  },
  {
    title: "Voice cloning",
    oneLiner: "A competition entry that makes a fixed speech model sound more like a target speaker by tuning only its style input.",
    field: "Speech",
    href: `${GITHUB}/voice_cloning_pipeline`,
  },
  {
    title: "Racing game on an FPGA",
    oneLiner: "A car game built directly in hardware for a Basys 3 board.",
    field: "Digital design",
    href: `${GITHUB}/FPGA_fast-furious`,
  },
  {
    title: "TaskBoard",
    oneLiner: "A project board for teams, with roles, custom workflows and limits enforced on the server.",
    field: "Web",
  },
  {
    title: "SocialNet",
    oneLiner: "A small social network simulator in C++, built on hand-written balanced trees and graph search.",
    field: "Data structures",
    href: `${GITHUB}/socialnet`,
  },
  {
    title: "Robotics Club website",
    oneLiner: "The club's 2026 redesign, built in React from its Figma design.",
    field: "Web",
  },
];
