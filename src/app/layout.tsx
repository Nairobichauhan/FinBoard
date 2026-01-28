import "./globals.css";
import type { Metadata } from "next";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Finance Dashboard",
  description: "Customizable real-time finance monitoring dashboard",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen">
       <Providers>
        {children}
       </Providers>
       
        
      </body>
    </html>
  );
}
