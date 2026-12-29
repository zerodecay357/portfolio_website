import * as THREE from "three";
import { PALETTE } from "./palette";

/*
  Matte kit for the Hexabot V2 model, close to the printed robot: light grey
  links, ink servos and plates, and green only on the sensors and knee bands.
*/
const matte = (color: string, roughness = 0.75) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness: 0 });

export function createHexapodMaterials() {
  return {
    link: matte("#dfe3e6"),
    metal: matte("#9aa4ab", 0.55),
    plate: matte("#30373d", 0.6),
    dark: matte("#1d2328", 0.8),
    accent: matte(PALETTE.green, 0.5),
  };
}

export type HexapodMaterials = ReturnType<typeof createHexapodMaterials>;

export function disposeHexapodMaterials(m: HexapodMaterials) {
  Object.values(m).forEach((mat) => mat.dispose());
}

/** Picks a material slot from the GLB node name. */
export function slotFor(name: string): keyof HexapodMaterials {
  if (name.includes("lens") || name.includes("glow_ring") || name.includes("accent_band")) return "accent";
  if (name === "chassis_top_plate" || name === "chassis_bottom_plate" || name === "sensor_head") return "plate";
  if (/_(coxa|femur|tibia)$/.test(name)) return "link";
  if (
    name === "chassis_core" ||
    name === "deck_riser" ||
    name === "battery_pack" ||
    name === "lidar_drum" ||
    /servo_case|ankle_joint|tibia_guard|foot_pad|foot_grip/.test(name)
  )
    return "dark";
  return "metal";
}
