/**
 * Official AkiliBiz Desktop store listings. Installers are distributed only
 * through the stores so customers get verified packages and automatic updates.
 *
 * A listing is used only when it points at the official store domain; anything
 * else is ignored (the page then shows "Coming soon").
 */
const STORE_HOSTS = {
  windows: ["apps.microsoft.com", "www.microsoft.com", "microsoft.com"],
  linux: ["snapcraft.io"],
};

function officialUrl(value, hosts) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value.trim());
    return url.protocol === "https:" && hosts.includes(url.hostname) ? url.toString() : null;
  } catch {
    return null;
  }
}

/** The snap's name from its Snap Store page (https://snapcraft.io/<name>). */
export function snapNameFromUrl(url) {
  if (!url) return null;
  const name = new URL(url).pathname.split("/").filter(Boolean)[0] ?? "";
  return /^[a-z0-9][a-z0-9-]{0,39}$/.test(name) ? name : null;
}

export function storeLinks(env = process.env) {
  const windows = officialUrl(env.NEXT_PUBLIC_MICROSOFT_STORE_URL, STORE_HOSTS.windows);
  const linux = officialUrl(env.NEXT_PUBLIC_SNAP_STORE_URL, STORE_HOSTS.linux);
  return { windows, linux, snapName: snapNameFromUrl(linux) };
}
