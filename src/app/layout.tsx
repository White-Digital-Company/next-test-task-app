import type { Metadata } from 'next'
import { Noto_Sans, Poppins } from 'next/font/google'
import './globals.css'
import { SidebarProvider } from '@/shared/components/ui/sidebar'
import { AppSidebar } from '@/shared/components/layout/app-sidebar'
import { PageHeader } from '@/shared/components/layout/page-header'
import Providers from './providers'

export const poppins = Poppins({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
})

export const notoSans = Noto_Sans({
  subsets: ['latin', 'latin-ext'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'TESTAPP',
  description:
    'Your simple, fast, and efficient to-do dashboard. Manage your tasks effortlessly.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} ${notoSans.variable} antialiased`}>
        <Providers>
          <SidebarProvider>
            <AppSidebar />
            <main className="w-full">
              <PageHeader />
              {children}
            </main>
          </SidebarProvider>
        </Providers>
      </body>
    </html>
  )
}
