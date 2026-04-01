/** @type {import('next').NextConfig} */

const securityHeaders = [
  // Impede que o site seja embutido em iframes (proteção contra clickjacking)
  {
    key: 'X-Frame-Options',
    value: 'SAMEORIGIN',
  },
  // Impede que o browser adivinhe o tipo de arquivo (proteção contra MIME sniffing)
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // Controla quanta informação de referência é enviada em requisições
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  // Restringe permissões de APIs do browser (câmera, microfone, geolocalização etc.)
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  },
  // Força HTTPS por 1 ano
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
  // Content Security Policy — controla de onde recursos podem ser carregados
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' https://cdn.sanity.io data: blob:",
      "font-src 'self' https://fonts.gstatic.com",
      "connect-src 'self' https://*.api.sanity.io https://*.sanity.io wss://*.api.sanity.io",
      "frame-src 'self' https://*.sanity.io",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  },
]

const nextConfig = {
  images: {
    remotePatterns: [
      // Apenas o domínio necessário do Sanity — sem wildcards desnecessários
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  async headers() {
    return [
      {
        // Aplica os headers de segurança em todas as rotas
        source: '/(.*)',
        headers: securityHeaders,
      },
    ]
  },
  // Oculta o header X-Powered-By que expõe que o site usa Next.js
  poweredByHeader: false,
}

export default nextConfig
