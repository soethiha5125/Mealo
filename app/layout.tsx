import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thate Pan — Your personal meal plan",
  description: "A practical, affordable weekly meal planner for Yangon.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
