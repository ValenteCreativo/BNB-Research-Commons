import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ParticlesBackground from '@/components/ParticlesBackground';
import DemoToggle from '@/components/DemoToggle';
import { Toaster } from 'react-hot-toast';
import { DemoProvider } from '@/lib/demo-context';
import { ContextProvider } from '../context';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'BNB Research Commons',
  description: 'Autonomous research funding system. Funded by a treasury. Verified by AI. Released by smart contracts.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ContextProvider>
          <DemoProvider>
            <ParticlesBackground />
            <Navbar />
            <DemoToggle />
            <main className="relative z-10 min-h-screen pt-16">
              {children}
            </main>
            <Footer />
            <Toaster
              position="bottom-right"
              toastOptions={{
                style: {
                  background: '#000',
                  color: '#fff',
                  border: '1px solid rgba(255, 255, 255, 0.1)',
                },
                success: {
                  iconTheme: {
                    primary: '#FEE900',
                    secondary: '#000',
                  },
                },
              }}
            />
          </DemoProvider>
        </ContextProvider>
      </body>
    </html>
  );
}
