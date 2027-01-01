import type { NextConfig } from 'next'

const config: NextConfig = {
  // A página mora em qiao.tisunami.com/emprego: o QIAO repassa esse endereço para cá.
  basePath: '/emprego',
  poweredByHeader: false,
  turbopack: { root: import.meta.dirname },
  async redirects() {
    return [
      { source: '/', destination: '/emprego', basePath: false, permanent: false },
      // A segunda página foi juntada à primeira. Quem tem o endereço antigo cai na nova.
      { source: '/guia', destination: '/', permanent: false },
    ]
  },
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
    ] }]
  },
}
export default config
