/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for GitHub Pages. The site is served from the domain
  // root (manal-jaber.github.io), so no basePath is needed.
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
