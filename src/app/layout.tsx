import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Review Miner - Find Vertical SaaS Opportunities in Customer Reviews",
  description: "Paste customer reviews from any product. Review Miner clusters pain points into actionable categories and generates MVP opportunity briefs for indie developers.",
  keywords: ["SaaS", "indie developer", "customer reviews", "pain points", "MVP", "product ideas"],
  authors: [{ name: "Review Miner" }],
  openGraph: {
    title: "Review Miner - Find Vertical SaaS Opportunities",
    description: "Transform customer reviews into actionable MVP opportunity briefs",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}