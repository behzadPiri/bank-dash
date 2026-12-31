import localFont from 'next/font/local';

/**
 * فونت Vazir مالک محصول با دو وزن موجود: regular 400 و bold 700.
 * فایل‌ها local هستند و هیچ درخواستی به Google Fonts ارسال نمی‌شود.
 */
export const vazir = localFont({
  src: [
    {
      path: './Vazir-FD-WOL.woff2',
      weight: '400',
      style: 'normal'
    },
    {
      path: './Vazir-Bold-FD-WOL.woff2',
      weight: '700',
      style: 'normal'
    }
  ],
  variable: '--font-vazir',
  display: 'swap',
  adjustFontFallback: false
});

/**
 * فونت Geist مالک محصول با دو وزن موجود: medium 500 و bold 700.
 * Geist Regular در مخزن وجود ندارد و جایگزین/دانلود نمی‌شود.
 */
export const geist = localFont({
  src: [
    {
      path: './Geist-Medium.woff2',
      weight: '500',
      style: 'normal'
    },
    {
      path: './Geist-Bold.woff2',
      weight: '700',
      style: 'normal'
    }
  ],
  variable: '--font-geist',
  display: 'swap',
  adjustFontFallback: false
});
