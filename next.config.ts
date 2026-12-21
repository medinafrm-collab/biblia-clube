import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  poweredByHeader: false,
  async redirects() {
    return [{
      source: "/dinamicas-para-celulas/rotina-com-proposito",
      destination: "/dinamicas-para-celulas/planejar-juntos",
      permanent: true,
    }, {
      source: "/biblioteca/encontro-de-natal-com-lucas-2",
      destination: "/biblioteca/encontro-especial-de-fim-de-ano-com-lucas-2",
      permanent: true,
    }];
  },
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
