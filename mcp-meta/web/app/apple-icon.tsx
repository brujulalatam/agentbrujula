import { ImageResponse } from "next/og";
import { MARK, MARK_LINE } from "@/components/logo/brand-paths";

// Apple touch icon — what shows up when an iPhone/iPad user adds the page
// to their home screen. iOS only accepts raster (PNG/JPG); drawing it from
// the brand paths keeps it in step with the B everywhere else.

export const runtime = "edge";
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

const B_HEIGHT = 112;
// keep the outline at least 2.5px thick at this size
const EXTRA = Math.max(0, (2.5 * MARK.h) / B_HEIGHT - MARK_LINE);

export default async function AppleIcon() {
  const pad = EXTRA / 2;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#00000b",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          viewBox={`${-pad} ${-pad} ${MARK.w + EXTRA} ${MARK.h + EXTRA}`}
          width={(B_HEIGHT * (MARK.w + EXTRA)) / (MARK.h + EXTRA)}
          height={B_HEIGHT}
        >
          <path d={MARK.d} fill="#ffffff" fillRule="evenodd" stroke="#ffffff" strokeWidth={EXTRA} strokeLinejoin="round" />
        </svg>
      </div>
    ),
    size,
  );
}
