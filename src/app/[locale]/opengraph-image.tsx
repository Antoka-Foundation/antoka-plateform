import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { company } from "@/config/company";

export const alt = company.tagline;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function OpengraphImage() {
  const logo = await readFile(
    "public/brand/antoka-lockup-horizontal.png",
    "base64",
  );
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        ...size,
        padding: 80,
        background: "#0A1428",
        color: "#F7F5EF",
        fontSize: 86,
        letterSpacing: -3,
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <img
        alt="Antoka"
        src={`data:image/png;base64,${logo}`}
        width={420}
        height={60}
      />
      {company.tagline}
    </div>,
    size,
  );
}
