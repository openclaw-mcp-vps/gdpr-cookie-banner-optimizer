import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CookieOptimizer – A/B Test Cookie Consent Rates Automatically",
  description:
    "Maximize GDPR cookie consent rates with automated A/B testing of banner designs and copy. Built for publishers, affiliate marketers, and ad-dependent sites."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="cccb5d48-8988-44dc-a75c-f5db27a37a1d"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
