import './globals.css'
import { Header } from './components/Header'

export const metadata = {
  title: 'Didgar Pro MVP Luxury',
  description: 'A luxury, next-gen social platform MVP'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-luxury-dark text-white min-h-screen">
        <Header />
        <main className="p-6">{children}</main>
      </body>
    </html>
  )
}