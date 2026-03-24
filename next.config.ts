import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Properly handle Three.js and WebGL packages
  transpilePackages: [
    "three",
    "@react-three/fiber",
    "@react-three/drei",
    "@react-three/postprocessing",
  ],

  experimental: {
    // Optimize package imports for performance
    optimizePackageImports: ["framer-motion", "lucide-react"],
  },
};

export default nextConfig;
