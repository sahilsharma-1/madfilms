/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  // MAD Films moved from /studio/madfilms to /madfilms. Old links (LinkedIn, emails) keep working.
  async redirects() {
    return [{ source: "/studio/madfilms", destination: "/madfilms", permanent: true }];
  },
};

export default nextConfig;
