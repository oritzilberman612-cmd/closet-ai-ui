import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Inter, Heebo } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import { Toaster } from "@/components/ui/toaster"
import "./globals.css"

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
})

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Closet.ai",
  description: "אפליקציה להחלפת בגדים",
  generator: "v0.app",
  colorScheme: "light",
  viewport: "width=device-width, initial-scale=1, maximum-scale=5",
  themeColor: "#ffffff",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="he"
      dir="rtl"
      style={{
        colorScheme: "only light",
        backgroundColor: "#ffffff",
      }}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  document.documentElement.style.backgroundColor = '#ffffff';
                  document.documentElement.style.colorScheme = 'only light';
                  if (document.body) {
                    document.body.style.backgroundColor = '#ffffff';
                    document.body.style.colorScheme = 'only light';
                  }
                } catch(e) {}
              })();
            `,
          }}
        />
        <style
          dangerouslySetInnerHTML={{
            __html: `
              :root {
                color-scheme: only light !important;
                background-color: #ffffff !important;
              }
              html {
                background-color: #ffffff !important;
                color-scheme: only light !important;
              }
              body {
                background-color: #ffffff !important;
                color-scheme: only light !important;
              }
              @media (prefers-color-scheme: dark) {
                :root, html, body {
                  background-color: #ffffff !important;
                  color-scheme: only light !important;
                }
              }
            `,
          }}
        />
        <meta name="color-scheme" content="only light" />
        <meta name="theme-color" content="#ffffff" />
        <meta name="supported-color-schemes" content="light" />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} ${heebo.variable} font-sans antialiased bg-white text-black`}
        style={{
          backgroundColor: "#ffffff",
          color: "#000000",
          minHeight: "100vh",
          colorScheme: "only light",
        }}
      >
        <Suspense fallback={<div style={{ backgroundColor: "#ffffff", minHeight: "100vh" }}>Loading...</div>}>
          {children}
        </Suspense>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
