type Library = typeof import("./login-library.ts");

/** The address of the running script. It has to be read while the script runs for the first time. */
const script = typeof document === "undefined" ? undefined : (document.currentScript as HTMLScriptElement | null)?.src;
let failures = 0;

/** Loads login.js, which holds the library of the login and is several times as large as the widget. */
export async function loadLoginLibrary(): Promise<Library> {
  try {
    // In a bundle the bundler knows where the file is. A script has to find it.
    return await (IS_MODULE ? import("./login-library.ts") : (import(retried(loginFile(script, VERSION))) as Promise<Library>));
  } catch (error) {
    failures++;
    throw error;
  }
}

/** Some browsers remember that a script couldn't be loaded. */
const retried = (url: string): string => (failures ? `${url}?${failures}` : url);

/**
 * Where login.js is: next to the script. On a CDN, though, an address such as "anyzap@1" isn't that
 * of the file, and stands for a newer version later. So there it is the file of this very version,
 * and also where a script has no address, for example inside an HTML file.
 */
export function loginFile(script: string | undefined, version: string): string {
  const { origin, hostname } = new URL(script || "https://cdn.jsdelivr.net");
  const file = `anyzap@${version}/dist/login.js`;
  if (hostname.endsWith(".jsdelivr.net")) return `${origin}/npm/${file}`;
  if (hostname === "unpkg.com") return `${origin}/${file}`;
  return new URL("login.js", script).href;
}
