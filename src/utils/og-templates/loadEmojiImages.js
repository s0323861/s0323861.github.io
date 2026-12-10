// Load Twemoji SVGs as embedded data URLs for Satori.
const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
const cache = new Map();

async function loadEmoji(emoji) {
  const normalized = emoji.includes("\u200d")
    ? emoji
    : emoji.replace(/\ufe0f/g, "");
  const code = Array.from(normalized, char => char.codePointAt(0).toString(16)).join("-");
  const url = `https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.1.0/assets/svg/${code}.svg`;
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) return null;
    const svg = await response.text();
    if (!svg.includes("<svg")) return null;
    return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
  } catch (error) {
    console.warn(`Could not load emoji ${emoji}:`, error);
    return null;
  }
}

export default async function loadEmojiImages(text) {
  const emojis = new Set(Array.from(segmenter.segment(text), item => item.segment)
    .filter(item => /\p{Emoji_Presentation}|\p{Regional_Indicator}|\uFE0F|\u20E3/u.test(item)));
  const entries = await Promise.all(Array.from(emojis, async emoji => {
    if (!cache.has(emoji)) cache.set(emoji, loadEmoji(emoji));
    return [emoji, await cache.get(emoji)];
  }));
  return Object.fromEntries(entries.filter(([, image]) => image));
}
