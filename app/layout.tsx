import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Raghav Magalur | AI Generalist & Business Developer',
  description: 'Portfolio of Raghav Magalur - AI Generalist, Business Developer & Engineering Analyst with 8+ years of experience in automation, data analytics, and operations.',
  keywords: ['Raghav Magalur', 'AI Generalist', 'Business Developer', 'Power BI', 'Power Apps', 'SQL', 'Automation'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-[#090d16] text-slate-100 antialiased selection:bg-teal-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
