import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import SmoothScroll from "@/components/common/SmoothScroll";
import ScrollProgress from "@/components/common/ScrollProgress";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "John Doe - Full Stack Developer",
  description:
    "Professional portfolio showcasing modern web development expertise",
  keywords: "web developer, full stack, portfolio, react, nextjs",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className} cz-shortcut-listen="true">
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          suppressHydrationWarning
          disableTransitionOnChange={false}
        >
          <ScrollProgress />
          <SmoothScroll>{children}</SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
