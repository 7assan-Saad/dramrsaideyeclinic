/** @type {import('next').NextConfig} */
const nextConfig = {
  // reactStrictMode: true,
  i18n: {
    locales: ['ar', 'en'],
    defaultLocale: 'ar',
    // localeDetection: true, // يكتشف لغة المتصفح تلقائياً
  }
};

module.exports = nextConfig;