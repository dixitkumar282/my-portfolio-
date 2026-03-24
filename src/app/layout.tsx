import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/core/SmoothScrollProvider";
import CustomCursor from "@/components/core/CustomCursor";
import ScrollProgress from "@/components/core/ScrollProgress";
import Loader from "@/components/core/Loader";
import Navbar from "@/components/sections/Navbar";

export const metadata: Metadata = {
  title: "Dixit Kumar — Developer Portfolio",
  description:
    "CSE student passionate about building real-world systems. Skilled in C, C++, HTML, CSS, JavaScript, DSA, OOPs, OS, and DBMS.",
  keywords: ["Dixit Kumar", "Portfolio", "CSE", "Developer", "C++", "Web Development", "DSA"],
  authors: [{ name: "Dixit Kumar" }],
  openGraph: {
    title: "Dixit Kumar — Developer Portfolio",
    description: "Crafting Digital Experiences That Feel Alive",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dixit Kumar — Developer Portfolio",
    description: "Crafting Digital Experiences That Feel Alive",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise">
        <Loader />
        <CustomCursor />
        <ScrollProgress />
        <SmoothScrollProvider>
          <Navbar />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
