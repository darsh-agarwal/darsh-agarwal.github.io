const WORDS_PER_MINUTE = 300;

export function readingTimeFromText(text) {
  if (!text?.trim()) return null;
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / WORDS_PER_MINUTE));
  return `${minutes} min read`;
}
