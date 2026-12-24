import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

// Same placeholder mark as app/icon.svg and BrandLogo; replace together.
const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#22e07a"/><path d="M9 22c0-7 5.5-12.5 13-12.5h1.5V11c0 7-5.5 12.5-13 12.5H9V22Z" fill="#03160c"/><path d="M10.5 21.5 19.5 12.5" stroke="#22e07a" stroke-width="1.6" stroke-linecap="round"/></svg>`;
const MARK_SRC = `data:image/svg+xml;base64,${Buffer.from(MARK_SVG).toString("base64")}`;

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          backgroundColor: "#22e07a",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- Satori needs an img with a data URI */}
        <img src={MARK_SRC} width={180} height={180} alt="" />
      </div>
    ),
    size,
  );
}
