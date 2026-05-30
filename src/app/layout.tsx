import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Дипломын хамгаалалтын аналитик систем',
  description: 'Оюутны дипломын хамгаалалтын үнэлгээний шинжилгээ',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="mn">
      <body>
        <nav className="bg-white border-b border-gray-200 px-6 py-3 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <span className="text-white text-xs font-bold">Д</span>
          </div>
          <span className="font-semibold text-gray-900 text-sm">
            Дипломын хамгаалалтын аналитик систем
          </span>
          <span className="ml-auto text-xs text-gray-400">2023–2024 хичээлийн жил</span>
        </nav>
        <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
      </body>
    </html>
  )
}
