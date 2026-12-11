import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { ogPages } from "@/lib/seo/og-data";

export const dynamic = "force-static";
export const revalidate = false;

export function generateStaticParams() {
  return Object.keys(ogPages).map((slug) => ({ slug }));
}

const fontData = Promise.all([
  readFile(path.join(process.cwd(), "lib/seo/fonts/instrument-serif.woff")).then(
    (data) => data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer,
  ),
  readFile(path.join(process.cwd(), "lib/seo/fonts/manrope.woff")).then(
    (data) => data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer,
  ),
  readFile(path.join(process.cwd(), "lib/seo/fonts/manrope-bold.woff")).then(
    (data) => data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer,
  ),
  readFile(path.join(process.cwd(), "lib/seo/fonts/ibm-plex-mono.woff")).then(
    (data) => data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) as ArrayBuffer,
  ),
]);

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const page = ogPages[slug] ?? ogPages.home;
  const [instrumentSerif, manrope, manropeBold, plexMono] = await fontData;
  const titleSize = page.title.length > 38 ? 58 : page.title.length > 28 ? 68 : 82;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          background: "#F8F6F0",
          color: "#17262E",
          fontFamily: "Manrope",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "repeating-linear-gradient(0deg, transparent 0px, transparent 39px, rgba(15,59,53,0.06) 39px, rgba(15,59,53,0.06) 40px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -190,
            top: -190,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background: "#0F3B35",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 52,
            top: 52,
            width: 160,
            height: 160,
            borderRadius: 9999,
            border: "2px solid rgba(200,221,79,0.7)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 108,
            bottom: -90,
            width: 300,
            height: 300,
            borderRadius: 9999,
            background: "rgba(200,221,79,0.16)",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
            height: "100%",
            padding: "58px 72px 54px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 9999,
                  background: "#0F3B35",
                  color: "#C8DD4F",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "Instrument Serif",
                  fontSize: 32,
                }}
              >
                JC
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                <div style={{ fontFamily: "IBM Plex Mono", fontSize: 18, letterSpacing: 3, fontWeight: 500 }}>
                  DR JITEN CHOWDHRY
                </div>
                <div style={{ fontSize: 18, color: "#4A5A60" }}>Mumbai</div>
              </div>
            </div>
            <div
              style={{
                fontFamily: "IBM Plex Mono",
                fontSize: 15,
                letterSpacing: 2,
                color: "#C8DD4F",
              }}
            >
              MMC REG. NO. 31744
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", width: 930, marginTop: 8 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                fontFamily: "IBM Plex Mono",
                fontSize: 17,
                letterSpacing: 3,
                color: "#0A7A45",
                marginBottom: 24,
              }}
            >
              <div style={{ width: 34, height: 2, background: "#0A7A45" }} />
              {page.eyebrow}
            </div>
            <div
              style={{
                fontFamily: "Instrument Serif",
                fontSize: titleSize,
                lineHeight: 1.02,
                letterSpacing: -1.5,
                marginBottom: 24,
              }}
            >
              {page.title}
            </div>
            <div style={{ fontSize: 29, lineHeight: 1.35, color: "#4A5A60", maxWidth: 820 }}>
              {page.subtitle}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div
              style={{
                fontFamily: "IBM Plex Mono",
                fontSize: 16,
                letterSpacing: 2.5,
                color: "#17262E",
              }}
            >
              MULUND · BHANDUP · GHATKOPAR
            </div>
            <div
              style={{
                width: 110,
                height: 12,
                borderRadius: 9999,
                background: "#C8DD4F",
              }}
            />
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Instrument Serif", data: instrumentSerif, weight: 400, style: "normal" },
        { name: "Manrope", data: manrope, weight: 400, style: "normal" },
        { name: "Manrope", data: manropeBold, weight: 700, style: "normal" },
        { name: "IBM Plex Mono", data: plexMono, weight: 500, style: "normal" },
      ],
    },
  );
}
