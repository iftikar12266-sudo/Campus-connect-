import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Campus Connect | Assam University FYUGP Resources',
  description: 'Previous-year question papers and syllabuses for Assam University FYUGP students, Semester 1 to 7.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
