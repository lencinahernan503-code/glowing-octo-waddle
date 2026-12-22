import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Feriant — Comprá y vendé moda";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          color: "white",
          background: "linear-gradient(120deg, #6d28d9 0%, #9333ea 60%, #c084fc 100%)",
        }}
      >
        <div style={{ fontSize: 34, fontWeight: 700, opacity: 0.85 }}>FERIANT · MODA ARGENTINA</div>
        <div style={{ marginTop: 32, fontSize: 88, fontWeight: 800, lineHeight: 1.05 }}>
          Comprá y vendé
          <br />
          moda en comunidad
        </div>
        <div style={{ marginTop: 32, fontSize: 34, opacity: 0.9 }}>
          Encontrá prendas únicas o publicá gratis.
        </div>
        <div style={{ position: "absolute", right: 76, bottom: 42, fontSize: 24, opacity: 0.75 }}>
          frontend-amber-ten-79.vercel.app
        </div>
      </div>
    ),
    { ...size },
  );
}
