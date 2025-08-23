import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Settings',
  description: 'Settings',
}

export default function SettingsLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <section className="w-full flex">{children}</section>
}
