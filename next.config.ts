import type { NextConfig } from "next";

/**
 * Deliberately bare, bar one line.
 *
 * This app serves one page and shares no code, no tokens and no build with
 * anything else in the folder — that separation is the whole reason it is its
 * own package rather than a route inside another app.
 *
 * `turbopack.root` is that one line. With a stray lockfile somewhere above this
 * folder (a `package-lock.json` in the home directory will do it), Next walks up
 * and infers the workspace root as that directory instead of this one, and then
 * traces files from there. Pinning it makes the build independent of whatever
 * happens to sit in the parent folders of the machine doing the building.
 */
const nextConfig: NextConfig = {
  turbopack: { root: import.meta.dirname },
};

export default nextConfig;
