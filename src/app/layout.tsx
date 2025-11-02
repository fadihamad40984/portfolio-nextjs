import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import BackToTop from "@/components/BackToTop";
import MobileMenu from "@/components/MobileMenu";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins"
});

export const metadata: Metadata = {
  title: "Fadi Hamad | Full Stack Developer",
  description: "Professional portfolio showcasing full stack development projects and skills.",
  keywords: "Fadi Hamad, developer, portfolio, full stack, web development, software engineer, React, Node.js, JavaScript, frontend, backend",
  authors: [{ name: "Fadi Hamad" }],
  openGraph: {
    title: "Fadi Hamad | Full Stack Developer",
    description: "Professional portfolio showcasing full stack development projects and skills.",
    url: "https://fadihamad.netlify.app",
    siteName: "Fadi Hamad Portfolio",
    images: [
      {
        url: "/images/profile1.jpg",
        width: 800,
        height: 600,
        alt: "Fadi Hamad Portfolio Profile Picture",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fadi Hamad | Full Stack Developer",
    description: "Professional portfolio showcasing full stack development projects and skills.",
    images: ["/images/profile1.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}
        suppressHydrationWarning
      >
        <header className="fixed top-0 left-0 w-full bg-white/90 backdrop-blur-md z-50 py-4 shadow-lg border-b border-gray-200">
          <div className="container mx-auto flex justify-between items-center px-4">
            <a href="#home" className="text-2xl font-bold bg-gradient-to-r from-cyan-500 to-pink-500 bg-clip-text text-transparent">Fadi Hamad<span className="text-orange-500">.</span></a>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#home" className="hover:text-cyan-500 transition-colors font-bold">Home</a>
              <a href="#about" className="hover:text-pink-500 transition-colors font-bold">About</a>
              <a href="#projects" className="hover:text-orange-500 transition-colors font-bold">Projects</a>
              <a href="#certificates" className="hover:text-cyan-500 transition-colors font-bold">Certificates</a>
            </nav>
            <div className="flex items-center gap-4">
              <MobileMenu />
            </div>
          </div>
        </header>
        
        <main className="pt-16">
          {children}
        </main>
        
        <BackToTop />
      </body>
    </html>
  );
}
