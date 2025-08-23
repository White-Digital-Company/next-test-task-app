import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Settings',
  description: 'Manage your account settings and change your password.',
  robots: {
    index: false,
    follow: false,
  },
}

export default function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <section className="w-full flex">{children}</section>
}
