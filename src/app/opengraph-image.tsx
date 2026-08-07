import { ImageResponse } from "next/og";
import fs from "node:fs";
import path from "node:path";

export const runtime = "nodejs";
export const alt = "Oscar Aksanti — Data Analyst, ingénieur informatique et formateur Data & IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  const photoPath = path.join(process.cwd(), "public/images/oscar-hero.png");
  const photoSrc = `data:image/png;base64,${fs.readFileSync(photoPath).toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FBFBFA",
        }}
      >
        <div
          style={{
            flex: "1 1 58%",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "64px 48px 64px 72px",
          }}
        >
          <div style={{ display: "flex", width: 64, height: 5, background: "#D97757" }} />
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 66,
              fontWeight: 700,
              color: "#121821",
              lineHeight: 1.05,
            }}
          >
            Oscar Aksanti
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 30,
              color: "#5B6472",
              lineHeight: 1.4,
              maxWidth: 560,
            }}
          >
            Data Analyst · Ingénieur en Informatique
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 10,
              fontSize: 30,
              color: "#5B6472",
              lineHeight: 1.4,
              maxWidth: 560,
            }}
          >
            Formateur de 20 000+ pros de la data en Afrique francophone
          </div>
        </div>

        <div
          style={{
            flex: "1 1 42%",
            display: "flex",
            position: "relative",
            width: 504,
            height: 630,
            overflow: "hidden",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photoSrc}
            alt="Oscar Aksanti"
            width={504}
            height={630}
            style={{ objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      </div>
    ),
    { ...size },
  );
}
