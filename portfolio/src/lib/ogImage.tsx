import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import type { Lang } from "@/types";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Nizard Verdenal - Portfolio";

const TEXTS: Record<Lang, { role: string; school: string }> = {
  fr: { role: "Concepteur Développeur en alternance", school: "CPAM de Côte-d'Or • Mastère EADL au DIIAGE" },
  en: { role: "Software Designer & Developer (work-study)", school: "CPAM de Côte-d'Or • EADL Master's at DIIAGE" },
};

/** Card shown when the site is shared (LinkedIn, Discord…), in the colours of the home page. */
export async function ogImage(lang: Lang) {
  const logo = await readFile(join(process.cwd(), "public/brand/nv-icon.png"), "base64");
  const { role, school } = TEXTS[lang];
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between",
          padding: 80, color: "white", backgroundColor: "#0b1020",
          backgroundImage:
            "radial-gradient(circle at 100% 0%, rgba(0,179,255,0.35), rgba(0,179,255,0) 55%), radial-gradient(circle at 0% 100%, rgba(168,85,247,0.3), rgba(168,85,247,0) 50%)",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- next/image doesn't work inside ImageResponse */}
        <img src={`data:image/png;base64,${logo}`} alt="" width={150} height={150} style={{ margin: "-41px 0 0 -41px" }} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, letterSpacing: -2 }}>Nizard Verdenal</div>
          <div style={{ width: 220, height: 6, margin: "22px 0 30px", borderRadius: 3, backgroundImage: "linear-gradient(90deg, #22d3ee, #d946ef)" }} />
          <div style={{ fontSize: 44 }}>{role}</div>
          <div style={{ marginTop: 14, fontSize: 32, color: "rgba(255,255,255,0.7)" }}>{school}</div>
        </div>
        <div style={{ fontSize: 30, color: "#67e8f9" }}>nizard.dev</div>
      </div>
    ),
    OG_SIZE,
  );
}
