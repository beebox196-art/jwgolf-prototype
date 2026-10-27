import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";
import InstagramIcon from "@/components/InstagramIcon";
import StructuredData from "@/components/StructuredData";
import { BOOKING } from "@/lib/booking";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

interface RootLayoutProps {
  children: ReactNode;
}

export const metadata: Metadata = {
  title: "One Clear Fix Golf Coaching | James Whitaker PGA",
  description: "PGA Professional golf coaching at Oulton Hall Academy, Leeds. One-to-one lessons, online coaching and custom club fitting.",
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-black text-white font-sans">
        <StructuredData />
        <nav className="sticky top-0 z-50 backdrop-blur-xl bg-black/70 border-b border-white/[0.06]">
          <div className="section-container">
            <div className="flex items-center justify-between py-4 md:py-5">
              <Link href="/" className="flex items-center gap-3 group">
                {/* Typographic wordmark — replaces the boxed raster logo (dark-green box clashed with the black header).
                    Matches the brand-pack lockup: script-feel serif name over spaced gold GOLF wordmark. */}
                <span className="flex flex-col leading-none">
                  <span className="font-playfair font-bold text-xl md:text-2xl text-white tracking-tight group-hover:text-accent-light transition-colors">
                    James Whitaker
                  </span>
                  <span className="flex items-center gap-2 mt-1">
                    <span className="h-[1px] w-4 bg-accent/60" />
                    <span className="text-[0.6rem] md:text-xs tracking-[0.35em] uppercase text-accent font-inter">
                      Golf
                    </span>
                    <span className="h-[1px] w-4 bg-accent/60" />
                  </span>
                </span>
              </Link>

              <div className="hidden md:flex items-center gap-8">
                <Link href="/" className="nav-link font-inter text-sm">Home</Link>
                <Link href="/about" className="nav-link font-inter text-sm">About</Link>
                <Link href="/lessons" className="nav-link font-inter text-sm">Lessons</Link>
                <Link href="/custom-fitting" className="nav-link font-inter text-sm">Custom Fit</Link>
                <Link href="/contact" className="nav-link font-inter text-sm">Contact</Link>
              </div>

              {/* Direct contact — phone + Instagram + email in header on every page */}
              <div className="hidden xl:flex items-center gap-7 text-sm font-inter text-gray-500">
                <span className="h-5 w-[1px] bg-white/[0.08]" aria-hidden="true" />
                <a
                  href="tel:07810647976"
                  className="flex items-center gap-1.5 whitespace-nowrap hover:text-accent transition-colors"
                >
                  <span aria-hidden="true">📱</span> 07810 647976
                </a>
                <a
                  href="https://www.instagram.com/jwhitaker_golf/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 whitespace-nowrap hover:text-accent transition-colors"
                  aria-label="James Whitaker Golf on Instagram"
                >
                  <InstagramIcon size={16} /> @jwhitaker_golf
                </a>
                <a
                  href="mailto:james@jwgolf.co.uk"
                  className="flex items-center gap-1.5 whitespace-nowrap hover:text-accent transition-colors"
                >
                  <span aria-hidden="true">✉️</span> Email
                </a>
              </div>

              <div className="hidden md:flex items-center gap-3">
                <a
                  href="tel:07810647976"
                  className="md:hidden lg:inline-flex btn-secondary px-4 py-2 text-sm whitespace-nowrap"
                  aria-label="Call James"
                >
                  Call
                </a>
                <a href={BOOKING.IN_PERSON} target="_blank" rel="noopener noreferrer" className="btn-primary px-6 py-2 text-sm">
                  Book Now
                </a>
              </div>

              <div className="md:hidden flex items-center gap-2">
                <a
                  href="tel:07810647976"
                  className="btn-secondary px-3 py-2 text-sm"
                  aria-label="Call James"
                >
                  📱 Call
                </a>
                <a
                  href={BOOKING.IN_PERSON}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-4 py-2 text-sm"
                >
                  Book
                </a>
              </div>
            </div>
          </div>
        </nav>

        <main className="flex-1 w-full">{children}</main>
        
        <footer className="bg-black border-t border-white/[0.06] py-16">
          <div className="section-container">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-white font-playfair">James Whitaker</h3>
                <p className="text-gray-500 text-sm font-inter">
                  PGA Professional
                  <br />
                  Oulton Hall Academy, Leeds
                </p>
                <p className="text-gray-500 text-sm font-inter">
                  📧 <a href="mailto:james@jwgolf.co.uk" className="hover:text-accent transition-colors">james@jwgolf.co.uk</a>
                  <br />
                  📱 <a href="tel:07810647976" className="hover:text-accent transition-colors">07810 647976</a>
                </p>
                <div className="pt-2">
                  <a
                    href="https://www.instagram.com/jwhitaker_golf/?hl=en"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/40 text-accent hover:bg-accent hover:text-white transition-colors text-sm font-inter"
                    aria-label="Follow James Whitaker Golf on Instagram"
                  >
                    <InstagramIcon size={16} /> @jwhitaker_golf
                  </a>
                </div>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4 font-inter text-sm tracking-wider uppercase">Coaching</h4>
                <ul className="space-y-3 text-sm text-gray-500 font-inter">
                  <li>
                    <Link href="/lessons#inperson" className="hover:text-white transition-colors">
                      In-Person Lessons
                    </Link>
                  </li>
                  <li>
                    <Link href="/lessons#online" className="hover:text-white transition-colors">
                      Online Coaching
                    </Link>
                  </li>
                  <li>
                    <Link href="/custom-fitting" className="hover:text-white transition-colors">
                      Custom Fitting
                    </Link>
                  </li>
                  <li>
                    <Link href="/lessons#playing" className="hover:text-white transition-colors">
                      Playing Lessons
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4 font-inter text-sm tracking-wider uppercase">About</h4>
                <ul className="space-y-3 text-sm text-gray-500 font-inter">
                  <li>
                    <Link href="/about#method" className="hover:text-white transition-colors">
                      The One Clear Fix Method
                    </Link>
                  </li>
                  <li>
                    <Link href="/story" className="hover:text-white transition-colors">
                      The Resilience Story
                    </Link>
                  </li>
                  <li>
                    <Link href="/story#events" className="hover:text-white transition-colors">
                      Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/about#credentials" className="hover:text-white transition-colors">
                      Credentials
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4 font-inter text-sm tracking-wider uppercase">Contact</h4>
                <ul className="space-y-3 text-sm text-gray-500 font-inter">
                  <li>Leeds, Yorkshire</li>
                  <li>
                    <Link href="/contact" className="hover:text-white transition-colors">
                      Book a Session
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact#online" className="hover:text-white transition-colors">
                      Free Video Assessment
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="mt-14 pt-8 border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-gray-600 text-sm font-inter">
                © {new Date().getFullYear()} James Whitaker Golf Coaching. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a
                  href="https://www.instagram.com/jwhitaker_golf/?hl=en"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-accent transition-colors font-inter text-sm flex items-center gap-1.5"
                >
                  <InstagramIcon size={15} /> Instagram
                </a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}