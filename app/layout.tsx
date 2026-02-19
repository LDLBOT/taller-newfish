import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Freedom — Taller Newfish',
  description: 'Constructor interactivo de procesos automatizables — Newfish',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
