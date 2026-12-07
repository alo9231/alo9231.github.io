import localFont from 'next/font/local';

// 실제로 사용하는 굵기만 불러와 폰트 용량을 줄였습니다.
export const pretendard = localFont({
  src: [
    { path: '../fonts/Pretendard-Regular.woff2', weight: '400' },
    { path: '../fonts/Pretendard-Medium.woff2', weight: '500' },
    { path: '../fonts/Pretendard-Bold.woff2', weight: '700' },
  ],
  variable: '--font-pretendard',
  display: 'swap',
});

export const montserrat = localFont({
  src: [
    { path: '../fonts/Montserrat-Light.woff2', weight: '300' },
    { path: '../fonts/Montserrat-Medium.woff2', weight: '500' },
    { path: '../fonts/Montserrat-Bold.woff2', weight: '700' },
  ],
  variable: '--font-montserrat',
  display: 'swap',
});

export const poppins = localFont({
  src: [
    { path: '../fonts/Poppins-Medium.woff2', weight: '500' },
    { path: '../fonts/Poppins-Bold.woff2', weight: '700' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});

export const alexBrush = localFont({
  src: '../fonts/AlexBrush-Regular.woff2',
  variable: '--font-alexbrush',
  display: 'swap',
});
