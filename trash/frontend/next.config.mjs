/** @type {import('next').NextConfig} */
let nextConfig;

if (process.env.PROD === "true") {
  nextConfig = {
    experimental: {
      reactCompiler: true,
    },
  };
} else {
  nextConfig = {
    reactStrictMode: false,
    experimental: {
      reactCompiler: true,
    },
    async rewrites() {
      return [
        {
          source: "/api/login",
          destination: "http://localhost:8000/auth/login",
        },
        {
          source: "/api/logout",
          destination: "http://localhost:8000/auth/logout",
        },
        {
          source: "/api/register",
          destination: "http://localhost:8000/auth/register",
        },
      ];
    },
  };
}

export default nextConfig;
