import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Shivanshu Aryan: Robotics, Game Theory, Systems, Quant";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const read = (path: string) => readFile(join(process.cwd(), path));

// The name over a strip of robot footage; type alone if the still is missing.
export default async function Image() {
  const [font, still] = await Promise.all([
    read("src/app/_fonts/Newsreader-Display-Light.ttf"),
    read("public/media/xterra/lead.jpg").catch(() => null),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: still ? "space-between" : "center",
          backgroundColor: "#f8fafb",
          color: "#14181c",
          fontFamily: "Newsreader",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", padding: "44px 56px 0" }}>
          <div style={{ display: "flex", fontSize: 158, lineHeight: 1, letterSpacing: -6 }}>Shivanshu Aryan</div>
          <div style={{ display: "flex", marginTop: 14, fontSize: 38, color: "#555e67" }}>
            Robots, game theory, systems and quant
          </div>
        </div>
        {still && (
          <img
            alt=""
            src={`data:image/jpeg;base64,${still.toString("base64")}`}
            width={1200}
            height={336}
            style={{ objectFit: "cover" }}
          />
        )}
      </div>
    ),
    { ...size, fonts: [{ name: "Newsreader", data: font, weight: 300, style: "normal" }] },
  );
}
