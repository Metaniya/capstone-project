
import "./globals.css";
import Link from "next/link";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {/* Navigation Bar */}
        <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
          <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
  <h1 className="text-xl font-bold text-blue-600">MyCap</h1>
  <div className="flex gap-4 text-sm font-medium text-gray-600">
    <Link href="/" className="hover:text-blue-600">Home</Link>
    <Link href="/projects" className="hover:text-blue-600">Projects</Link>
    <Link href="/blog" className="hover:text-blue-600">Blog</Link>
    <Link href="/about" className="hover:text-blue-600">About</Link>
    <Link href="/contact" className="hover:text-blue-600">Contact</Link>
  </div>
</nav>
        </header>

        {/* Main Content */}
        <main className="flex-grow max-w-5xl mx-auto w-full px-6 py-10">
          {children}
        </main>

        {/* Footer */}
        <footer className="border-t border-gray-200 bg-white">
          <div className="max-w-5xl mx-auto px-6 py-8 text-center text-sm text-gray-500">
            &copy; 2026 Metaniya Shiferaw. Built with Next.js.
          </div>
        </footer>
      </body>
    </html>
  );
}