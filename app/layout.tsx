import site from "@/data/site.json";
import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SYSTEM_THEME_QUERY, THEME_STORAGE_KEY } from "@/components/themeSettings";
import "./globals.css";

export const metadata: Metadata = site.metadata;

const themeBootstrap = `
  const systemTheme = window.matchMedia(${JSON.stringify(SYSTEM_THEME_QUERY)}).matches
    ? "dark"
    : "light";
  let theme = systemTheme;

  try {
    const savedTheme = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    if (savedTheme === "dark" || savedTheme === "light") theme = savedTheme;
  } catch {}

  document.documentElement.dataset.theme = theme;
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="scheme-light scroll-smooth scroll-pt-[88px]"
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      {/* Browser extensions can add attributes to body before React hydrates. */}
      <body
        suppressHydrationWarning
        className="bg-(--mint-bg) font-sans text-(--ink) antialiased transition-[background-color,color] duration-350 ease-[ease] selection:bg-(--green) selection:text-white"
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
