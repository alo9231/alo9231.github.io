import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // GitHub Pages는 정적 파일만 서비스하므로 빌드 결과를 out/ 폴더에 HTML로 내보냅니다.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
