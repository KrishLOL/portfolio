import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Static export has no image server. Images in public/images are
    // pre-sized WebP files made by scripts/prep_images.py.
    unoptimized: true,
  },
};

export default nextConfig;
