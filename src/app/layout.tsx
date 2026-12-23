import type { Metadata, Viewport } from "next";
import { Dela_Gothic_One, Klee_One, Zen_Kaku_Gothic_New } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const display = Dela_Gothic_One({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const body = Zen_Kaku_Gothic_New({
  variable: "--font-body",
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
});

// handwriting for the notes in the margins of her draft pages (hers and the editor's)
const pencil = Klee_One({
  variable: "--font-pencil",
  weight: ["400", "600"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Priyanka Ghansela, Senior Software Engineer",
  description:
    "Frontend engineer at Tartan. Embeddable SDKs, onboarding engines, design systems and data layers, told as a manga.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${pencil.variable}`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
