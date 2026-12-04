import { ImageResponse } from "next/og";

export const alt =
  "Abhishek Pandey - Software Engineer focused on Python backend, full-stack development, and AI-integrated applications";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "64px 76px",
          color: "#f8fafc",
          background:
            "radial-gradient(ellipse at 85% 15%, rgba(100, 116, 255, 0.18), transparent 42%), radial-gradient(ellipse at 10% 90%, rgba(34, 211, 238, 0.12), transparent 40%), #05070b",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            color: "#a5f3fc",
            fontSize: 22,
            letterSpacing: 5,
            textTransform: "uppercase",
          }}
        >
          <div
            style={{
              width: 42,
              height: 3,
              background: "linear-gradient(90deg, #4fd1ff, #a78bfa)",
            }}
          />
          Portfolio
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 76,
              fontWeight: 700,
              letterSpacing: -3,
              lineHeight: 1.05,
            }}
          >
            Abhishek Pandey
          </div>
          <div
            style={{
              color: "#cbd5e1",
              fontSize: 36,
              lineHeight: 1.35,
            }}
          >
            Software Engineer
          </div>
          <div
            style={{
              display: "flex",
              color: "#94a3b8",
              fontSize: 25,
              lineHeight: 1.5,
            }}
          >
            Python Backend | Full-Stack Development | AI-Integrated Applications
          </div>
        </div>
        <div
          style={{
            width: 100,
            height: 4,
            background: "linear-gradient(90deg, #4fd1ff, #a78bfa)",
          }}
        />
      </div>
    ),
    { ...size },
  );
}
