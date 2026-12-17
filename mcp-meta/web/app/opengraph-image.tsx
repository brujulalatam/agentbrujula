import { ImageResponse } from "next/og";
import { LINES, MARK, WORD } from "@/components/logo/brand-paths";

// OpenGraph image — what social platforms show when someone shares an
// agentbrujula.com link on Slack, X, LinkedIn, WhatsApp, iMessage, etc.
// 1200x630 is the de-facto standard size every platform crops well.
// It is the brand board: the B over BRÚJULA, the hairline arcs in two
// corners, on the brand black, plus the one-line promise.

export const runtime = "edge";
export const alt = "Brújula — Contratá agentes de IA.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const INK = "#00000b";
const B_H = 170;
const B_W = (B_H * MARK.w) / MARK.h;
// on the board the lettering is 1.63 times as wide as the B is tall
const WORD_W = B_H * 1.63;
const WORD_H = (WORD_W * WORD.h) / WORD.w;

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: INK,
          color: "#ffffff",
        }}
      >
        {/* the board's lines, board frame 1672x941 cropped to 1200x630 */}
        <svg viewBox="0 31 1672 878" width="1200" height="630" style={{ position: "absolute", top: 0, left: 0 }}>
          <g fill="none" stroke="#ffffff" strokeWidth="1.4" strokeOpacity="0.55">
            <path d="M251.5 31V560" />
            <path d="M0 194H470" />
            <path d={LINES.topLeftArc} />
            <path d="M1535.5 330V909" />
            <path d={LINES.bottomRightArcA} />
            <path d={LINES.bottomRightArcB} />
          </g>
        </svg>

        <svg viewBox={`0 0 ${MARK.w} ${MARK.h}`} width={B_W} height={B_H}>
          <path d={MARK.d} fill="#ffffff" fillRule="evenodd" stroke="#ffffff" strokeWidth="14" strokeLinejoin="round" />
        </svg>
        <svg viewBox={`0 0 ${WORD.w} ${WORD.h}`} width={WORD_W} height={WORD_H} style={{ marginTop: 15 }}>
          <path d={WORD.d} fill="#ffffff" fillRule="evenodd" />
        </svg>

        <div style={{ marginTop: 48, fontSize: 52, fontWeight: 400, letterSpacing: -1.5, lineHeight: 1.1 }}>Contratá agentes de IA.</div>
        <div style={{ marginTop: 16, fontSize: 24, letterSpacing: 2, color: "rgba(255,255,255,0.55)" }}>agentbrujula.com</div>
      </div>
    ),
    size,
  );
}
