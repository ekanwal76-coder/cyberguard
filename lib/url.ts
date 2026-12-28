export function inspectUrl(input: string) {
  const text = input.trim();
  let u: URL;
  try {
    u = new URL(/^[a-z][a-z0-9+.-]*:\/\//i.test(text) ? text : `https://${text}`);
  } catch { return null; }
  if (!["http:", "https:"].includes(u.protocol) || text.length > 2000) return null;
  const host = u.hostname, notes: string[] = [];
  if (u.protocol === "http:") notes.push("Uses HTTP, so traffic is not encrypted.");
  if (u.username || u.password) notes.push("Text before @ is not the website. The real host comes after it.");
  if (/^(\d{1,3}\.){3}\d{1,3}$/.test(host) || host.startsWith("[")) notes.push("Uses an IP address instead of a domain name.");
  if (host.split(".").some((p) => p.startsWith("xn--"))) notes.push("Uses international characters that may imitate other letters.");
  else if (host.split(".").length > 4) notes.push("Has many subdomains. Read the domain from the right.");
  return { host, notes };
}
