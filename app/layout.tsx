import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify Bundle Optimizer – AI-powered product bundling to increase AOV",
  description: "Analyzes purchase patterns to suggest profitable product bundles and automatically creates bundle offers in Shopify."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="228b11af-127f-4b1d-a93a-ecfaaa58690c"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
