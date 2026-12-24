/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  // Stock photos (src/data/photos.js) are served from the Pexels CDN through next/image.
  images: { remotePatterns: [{ protocol: "https", hostname: "images.pexels.com" }] },
  // MAD Films moved from /studio/madfilms to /madfilms. Old links (LinkedIn, emails) keep working.
  async redirects() {
    return [{ source: "/studio/madfilms", destination: "/madfilms", permanent: true }];
  },
};

export default nextConfig;
