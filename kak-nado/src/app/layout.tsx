import type { Metadata, Viewport } from "next";
import { Manrope, Unbounded } from "next/font/google";
import { Providers } from "@/components/providers";
import { site } from "@/content/site";
import "./globals.css";

const display = Unbounded({
  variable: "--font-display",
  subsets: ["latin", "cyrillic"],
  weight: ["500", "600", "700"],
});

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
});

const title = `${site.brand} — новогодние поздравления на дом`;
const description =
  "Дед Мороз и Снегурочка приедут к вам домой. Поздравления для детей с 15 декабря по 2 января. Оформите заявку онлайн — от 4 500 ₽.";

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3457",
  ),
  title: {
    default: title,
    template: `%s · ${site.brand}`,
  },
  description,
  applicationName: site.brand,
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon.jpg", type: "image/jpeg" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title,
    description,
    siteName: site.brand,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Дед Мороз и Снегурочка — сервис «Как Надо!»",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#0b1d36",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ru"
      className={`${display.variable} ${body.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[var(--navy-deep)] text-[var(--milk)]">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
