import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Satya Prakash Nath | Full-Stack / Backend / QA / DevOps",
  description: "Portfolio of Satya Prakash Nath, a full-stack, backend, QA automation, and DevOps engineer.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
