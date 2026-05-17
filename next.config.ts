import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      { protocol: 'https', hostname: 'plus.unsplash.com' },
    ],
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Permite ser exibido no portfólio Connecx (substituindo o DENY que bloqueava)
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          // Impede MIME-type sniffing
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          // Força HTTPS
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
          // Controla informações enviadas ao navegar
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          // Limita acesso a APIs do browser (camera, mic, geo)
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
          // Content Security Policy atualizada para permitir embedding
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
              "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
              "font-src 'self' https://fonts.gstatic.com",
              "img-src 'self' data: https://images.unsplash.com https://plus.unsplash.com",
              "connect-src 'self' https://*.supabase.co",
              // Permite que o site seja emoldurado pelo connecx e netlify
              "frame-ancestors 'self' https://connecx.com.br https://*.netlify.app",
            ].join('; '),
          },
        ],
      },
    ];
  },
};

export default nextConfig;
