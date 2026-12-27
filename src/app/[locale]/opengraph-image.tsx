import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { company } from "@/config/company";
import { home } from "@/content/fr/home";

export const alt = company.tagline;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const gold = "#DCBA7F";
export default async function OpengraphImage() {
  const [logo, weave, serif] = await Promise.all([
    readFile("public/brand/antoka-lockup-horizontal.png", "base64"),
    readFile("public/brand/tressage.svg", "base64"),
    readFile("src/fonts/source-serif-og.woff"),
  ]);
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        ...size,
        padding: "76px 84px",
        background: "#0B1627",
        color: "#FFFFFF",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <img
        alt=""
        src={`data:image/svg+xml;base64,${weave}`}
        width={784}
        height={630}
        style={{ position: "absolute", top: 0, left: 690 }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          ...size,
          backgroundImage:
            "linear-gradient(90deg, #0B1627 58%, rgba(11, 22, 39, 0) 88%)",
        }}
      />
      <img
        alt="Antoka"
        src={`data:image/png;base64,${logo}`}
        width={350}
        height={50}
      />
      <div
        style={{
          fontFamily: "Serif",
          fontSize: 104,
          lineHeight: 1.04,
          letterSpacing: -2.4,
          maxWidth: 820,
        }}
      >
        {company.tagline}
      </div>
      <div style={{ display: "flex", alignItems: "center", fontSize: 28 }}>
        <div style={{ width: 18, height: 18, background: gold }} />
        <div style={{ width: 130, height: 2, background: gold }} />
        <div
          style={{ width: 18, height: 18, background: gold, marginRight: 28 }}
        />
        {home.eyebrow}
      </div>
    </div>,
    { ...size, fonts: [{ name: "Serif", data: serif, style: "normal" }] },
  );
}
