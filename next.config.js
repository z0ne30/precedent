/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async redirects() {
    return [
      { source: "/github", destination: "https://github.com/z0ne30", permanent: false },
      { source: "/linkedin", destination: "https://www.linkedin.com/in/enyu-rao/", permanent: false },
      { source: "/x", destination: "https://x.com/0xhappier?s=21", permanent: false },
      { source: "/launchyard", destination: "https://launchyard.xyz/", permanent: false },
      { source: "/orbit", destination: "https://www.orbit.engineering/", permanent: false },
      { source: "/playlists", destination: "https://open.spotify.com/user/nathan.rao2000", permanent: false },
    ];
  },
};

module.exports = nextConfig;
