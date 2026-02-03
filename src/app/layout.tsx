import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Montserrat, Jost, Space_Mono } from 'next/font/google';
import "./globals.css";
import "../styles/tokens.css";      // Design Token System
import "../styles/grid.css";        // Professional Bento Grid
import "../styles/typography.css";  // Typography First
import "../styles/materials.css";   // Industrial Materiality
import { Providers } from "./providers";
import { AdScript } from "@/components/AdScript";

// Bauhaus Typography System
const montserrat = Montserrat({
    subsets: ['latin'],
    weight: ['400', '700', '900'],
    variable: '--font-montserrat',
    display: 'swap',
});

const jost = Jost({
    subsets: ['latin'],
    weight: ['400', '700'],
    variable: '--font-jost',
    display: 'swap',
});

const spaceMono = Space_Mono({
    subsets: ['latin'],
    weight: ['400', '700'],
    variable: '--font-space-mono',
    display: 'swap',
});

export const metadata: Metadata = {
    title: "SCRAP.OS // REBOOT FUTURE",
    description: "Initialize system. Restore logic. Earn rewards.",
};

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
    viewportFit: "cover",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className={`${montserrat.variable} ${jost.variable} ${spaceMono.variable}`}>
            <body>
                <Script
                    src="https://telegram.org/js/telegram-web-app.js"
                    strategy="beforeInteractive"
                />
                <AdScript />
                <Providers>{children}</Providers>
            </body>
        </html>
    );
}
