import type { Metadata } from "next";
import { Work_Sans } from "next/font/google";
import "./globals.css";
import { FormDialogProvider } from "@/contexts/FormDialogContext";
import { FormDialogContent } from "@/components/ui/FormDialog";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
});

export const metadata: Metadata = {
  title: "Nosy Neighbors Mutual Aid Association",
  description: "Build Stronger Communities, Share and Create Together",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${workSans.variable} antialiased`}>
        <FormDialogProvider>
          {children}
          <FormDialogContent />
        </FormDialogProvider>
      </body>
    </html>
  );
}
