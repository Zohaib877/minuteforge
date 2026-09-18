import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
const siteUrl=process.env.NEXT_PUBLIC_SITE_URL||"https://example.com";
export const metadata:Metadata={metadataBase:new URL(siteUrl),title:{default:"MinuteForge — Free Focus & Time Tools",template:"%s | MinuteForge"},description:"Fast, private browser tools for focus, meetings, study and time management. No sign-up required."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body><header className="header"><div className="container nav"><Link className="brand" href="/">Minute<span>Forge</span></Link><nav className="navlinks"><Link href="/visual-timer">Visual Timer</Link><Link href="/pomodoro-timer">Pomodoro</Link><Link href="/meeting-cost-calculator">Meeting Cost</Link><Link href="/timezone-overlap">Time Zones</Link><Link href="/about">About</Link></nav></div></header>{children}<footer className="footer"><div className="container">© {new Date().getFullYear()} MinuteForge · <Link href="/privacy">Privacy</Link> · <Link href="/terms">Terms</Link> · <Link href="/contact">Contact</Link></div></footer></body></html>}
