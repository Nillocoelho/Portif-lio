import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = "Danillo Coelho — Desenvolvimento web";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const colors = { bg: "#0f1a2b", ink: "#eaf0f7", muted: "#93a3b8", line: "#22324a", accent: "#ff7a59" };

async function loadFont(family: string, text: string) {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : undefined;
  } catch {
    return undefined;
  }
}

export default async function OpenGraphImage() {
  const headline = ["Sites e sistemas web feitos ", "sob medida", " para o seu negócio."];
  const footer = `Desenvolvimento web · ${profile.location}`;
  const [regular, italic, sans, photo] = await Promise.all([
    loadFont("Newsreader:opsz,wght@72,500", headline.join("") + profile.brand + "."),
    loadFont("Newsreader:ital,opsz,wght@1,72,500", headline[1]),
    loadFont("Public+Sans:wght@500", footer),
    readFile(join(process.cwd(), "public/foto.jpg")),
  ]);
  const fonts = [
    regular && { name: "Newsreader", data: regular, style: "normal" as const, weight: 500 as const },
    italic && { name: "Newsreader", data: italic, style: "italic" as const, weight: 500 as const },
    sans && { name: "Public Sans", data: sans, style: "normal" as const, weight: 500 as const },
  ].filter((font) => !!font);

  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", background: colors.bg, color: colors.ink }}>
      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between", padding: "64px 56px 56px 72px" }}>
        <div style={{ display: "flex", fontFamily: "Newsreader", fontSize: 36 }}>
          {profile.brand}<span style={{ color: colors.accent }}>.</span>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", fontFamily: "Newsreader", fontSize: 76, lineHeight: 1.02, letterSpacing: "-0.03em" }}>
          {headline.flatMap((part, index) => part.trim().split(" ").map((word) => (
            <span key={`${index}-${word}`} style={{ marginRight: 18, ...(index === 1 && { color: colors.accent, fontStyle: "italic" }) }}>{word}</span>
          )))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, paddingTop: 24, borderTop: `1px solid ${colors.line}`, fontFamily: "Public Sans", fontSize: 26, color: colors.muted }}>
          <div style={{ width: 10, height: 10, borderRadius: 10, background: colors.accent }} />
          {footer}
        </div>
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`data:image/jpeg;base64,${photo.toString("base64")}`} alt="" width={400} height={630} style={{ objectFit: "cover", objectPosition: "center 25%" }} />
    </div>,
    { ...size, fonts },
  );
}
