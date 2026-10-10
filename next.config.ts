import type { NextConfig } from "next";

const nextConfig: NextConfig = {
experimental: {
// 1. ارفع هذه الخاصية لتكون تحت experimental مباشرة

  serverActions: {
      bodySizeLimit: '500mb', // يمكنك تغيير الرقم حسب حاجتك (مثلاً 50mb)
    
    },

  },};

export default nextConfig;

