import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = { metadataBase: new URL('https://qiao.tisunami.com') }
export const viewport: Viewport = { themeColor: '#06121f' }

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body>{children}</body></html>
}
