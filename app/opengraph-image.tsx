import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { portfolioContent } from "@/data/portfolio";

export const alt = "Amir.H Attarnia, Full Stack Developer — web apps, e-commerce, and team tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const { profile } = portfolioContent;
  const portrait = await readFile(path.join(process.cwd(), "public/img/face.png"));
  const portraitSrc = `data:image/png;base64,${portrait.toString("base64")}`;
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "stretch",
        padding: 38,
        background: "#f4f3ef",
        color: "#242424",
      }}
    >
      <div
        style={{
          display: "flex",
          flex: 1,
          overflow: "hidden",
          borderRadius: 28,
          background: "#fff",
          border: "1px solid #e9e7e1",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 750,
            padding: "54px 48px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 20 }}>
            <span style={{ width: 12, height: 12, borderRadius: 6, background: "#24bf64" }} />
            PORTFOLIO <span style={{ color: "#aaa" }}>/</span> SELECTED WORK
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <div style={{ fontSize: 60, fontWeight: 700, letterSpacing: -2 }}>
              {profile.firstName} {profile.lastName}
            </div>
            <div style={{ fontSize: 31, color: "#555" }}>{profile.role}</div>
            <div style={{ marginTop: 8, fontSize: 20, lineHeight: 1.5, color: "#707070" }}>
              Web applications · E-commerce · Team tools
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 19 }}>
            <span style={{ width: 10, height: 10, borderRadius: 5, background: "#24bf64" }} />
            {profile.availability}
          </div>
        </div>
        <div style={{ display: "flex", flex: 1, overflow: "hidden", background: "#ecebe6" }}>
          <img
            src={portraitSrc}
            alt=""
            width={410}
            height={630}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
          />
        </div>
      </div>
    </div>,
    size,
  );
}
