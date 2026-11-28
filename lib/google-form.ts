import "server-only";

/** Accept Google Forms destinations only, resolving FORM_ID on the server. */
export function googleFormUrl(value = process.env.FORM_ID): string | null {
  const raw = value?.trim();
  if (!raw) return null;
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    if (url.hostname === "forms.gle" && /^\/[a-zA-Z0-9_-]+\/?$/.test(url.pathname)) return url.href;
    if (url.hostname === "docs.google.com" && /^\/forms\/d\/(?:e\/)?[a-zA-Z0-9_-]+\/(?:viewform|edit)\/?$/.test(url.pathname)) {
      url.pathname = url.pathname.replace(/\/edit\/?$/, "/viewform");
      return url.href;
    }
  } catch {
    if (/^1FAIpQL[a-zA-Z0-9_-]+$/.test(raw)) return `https://docs.google.com/forms/d/e/${raw}/viewform`;
  }
  return null;
}
