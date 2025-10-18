import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | Studio Work",
    default: "Studio Work"
  },
  description: "Case studies, work stories, and metrics powered by Contentlayer and MDX."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <main className="site-shell">{children}</main>
      </body>
    </html>
  );
}
