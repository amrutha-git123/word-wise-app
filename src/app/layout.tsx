import type { Metadata } from "next";
import "./globals.css";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { SidebarNav } from '@/components/layout/sidebar-nav';
import { Toaster } from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'LinguaBoost - Master Any Language',
  description: 'Learn vocabulary, practice with AI, and sound like a native speaker with LinguaBoost.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-body antialiased">
        <div className="relative flex min-h-screen flex-col">
          <SidebarProvider>
            <div className="flex flex-1">
              <SidebarNav />
              <SidebarInset>
                  <main className="flex-1 p-4 md:p-6 lg:p-8">
                    <div className="md:hidden mb-4">
                      <SidebarTrigger />
                    </div>
                    {children}
                  </main>
              </SidebarInset>
            </div>
          </SidebarProvider>
        </div>
        <Toaster />
      </body>
    </html>
  );
}
