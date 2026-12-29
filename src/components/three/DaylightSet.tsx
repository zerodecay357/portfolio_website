"use client";

import { ContactShadows } from "@react-three/drei";

/**
 * Even daylight with no visible set: the canvas is transparent, so the model
 * stands on the page itself and only its shadow says there is a floor.
 */
export default function DaylightSet({
  animate = true,
  lowPower = false,
  floor = true,
}: {
  animate?: boolean;
  lowPower?: boolean;
  floor?: boolean;
}) {
  return (
    <>
      <hemisphereLight args={["#ffffff", "#c9d1d5", 2]} />
      <directionalLight
        position={[2.6, 5, 2.2]}
        intensity={2.2}
        castShadow={floor && !lowPower}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.02}
        shadow-camera-left={-2.6}
        shadow-camera-right={2.6}
        shadow-camera-top={2.6}
        shadow-camera-bottom={-2.6}
      />
      <directionalLight position={[-4, 2, -3]} intensity={0.7} />
      {floor && (
        <>
          <mesh rotation-x={-Math.PI / 2} receiveShadow>
            <planeGeometry args={[12, 12]} />
            <shadowMaterial color="#14181c" opacity={0.13} />
          </mesh>
          <ContactShadows
            position={[0, 0.004, 0]}
            scale={4.6}
            blur={2.4}
            far={0.7}
            opacity={0.42}
            resolution={256}
            frames={animate ? Infinity : 1}
            color="#14181c"
          />
        </>
      )}
    </>
  );
}
