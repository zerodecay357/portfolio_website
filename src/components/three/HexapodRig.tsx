"use client";

import DaylightSet from "./DaylightSet";
import HexapodModel from "./HexapodModel";

const SCALE = 3.2;

export default function HexapodRig({
  animate = true,
  lowPower = false,
}: {
  animate?: boolean;
  lowPower?: boolean;
}) {
  return (
    <>
      <DaylightSet animate={animate} lowPower={lowPower} />
      <group scale={SCALE}>
        <HexapodModel animate={animate} />
      </group>
    </>
  );
}
