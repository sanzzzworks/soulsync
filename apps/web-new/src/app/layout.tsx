
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "SoulSync",
  description: "A mental wellness companion app",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gray-50 text-gray-900">
        {/* Navbar */}
        <nav className="flex items-center justify-between px-8 py-4 shadow-md bg-white">
          <h1 className="text-2xl font-bold text-blue-600">SoulSync</h1>
          <div className="space-x-6">
            <a href="/" className="hover:text-blue-600">Home</a>
            <a href="/about" className="hover:text-blue-600">About</a>
            <a href="/contact" className="hover:text-blue-600">Contact</a>
          </div>
        </nav>

        <main className="p-8">{children}</main>
      </body>
    </html>
  );
}
