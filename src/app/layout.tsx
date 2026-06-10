import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { ToastMessage } from '@/components/ui/toast-message';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });

export const metadata: Metadata = {
  title: { default: 'Kaifa', template: '%s - Kaifa' },
  description: 'Platform pembelajaran bahasa berbasis AI oleh Kaifa',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="bg-background text-foreground min-h-full">
        {children}
        <ToastMessage />
      </body>
    </html>
  );
}
