import type { NextConfig } from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  // Keep Turbopack rooted at this repo (avoids picking up a parent package-lock).
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
