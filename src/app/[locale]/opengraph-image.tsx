import { ImageResponse } from "next/og";

export const alt = "Antoka — La preuve que l'on peut expliquer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 1200,
          height: 630,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0A1428",
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 999,
              border: "3px solid #E4B351",
            }}
          />
          <div
            style={{
              fontSize: 34,
              letterSpacing: 10,
              color: "#E4B351",
              fontWeight: 700,
            }}
          >
            ANTOKA
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 78,
              lineHeight: 1.05,
              color: "#F6F1E7",
              fontWeight: 600,
              maxWidth: 900,
            }}
          >
            La preuve que l&apos;on peut expliquer.
          </div>
          <div
            style={{
              width: 160,
              height: 3,
              backgroundColor: "#E4B351",
            }}
          />
          <div style={{ fontSize: 30, color: "#A8B3C7", maxWidth: 820 }}>
            Dossiers de preuve sur les entreprises · Signature, scellement et
            vérification de documents
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 24,
            color: "#94A0B8",
          }}
        >
          <span>www.antoka.mg</span>
          <span>Née à Madagascar</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
