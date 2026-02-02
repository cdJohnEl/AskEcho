import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AskEcho | Chimdike John - Digital Twin Career Agent",
  description: "Chat with Chimdike John's AI-powered Digital Twin. Get to know his skills, experience, and what he's currently building.",
  keywords: ["Chimdike John", "Software Engineer", "Digital Twin", "AI", "Career", "Portfolio"],
  authors: [{ name: "Chimdike John" }],
  openGraph: {
    title: "AskEcho | Chimdike John",
    description: "Chat with my AI-powered Digital Twin to learn about my skills and experience.",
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
      <body className="antialiased min-h-screen bg-[#0a0a0f]">
        {children}
      </body>
    </html>
  );
}
