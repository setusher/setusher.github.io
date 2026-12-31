import ShinyText from "./react-bits/ShinyText";

/** Heading text with one sheen as it scrolls in. The canvas-based shine needs literal colours. */
const TONES = {
  dark: { color: "#f5ead6", shineColor: "#f2a93b" },
  cream: { color: "#17100d", shineColor: "#e4572e" },
  amber: { color: "#17100d", shineColor: "#fff4df" },
};

export function Shiny({ text, tone = "dark" }: { text: string; tone?: keyof typeof TONES }) {
  return <ShinyText text={text} trigger="view" speed={1.6} shineWidth={34} {...TONES[tone]} />;
}
