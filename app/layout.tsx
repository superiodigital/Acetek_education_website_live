import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { Nav } from './components/Nav';
import { ScrollReveal } from './components/ScrollReveal';
import { Footer } from './components/sections';

/* Inter is the mandated brand face; the mono is reserved for AI/prompt surfaces. */
const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const mono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'AceTek Education — Learn AI. Build Digital Skills. Transform Your Future.',
  description:
    'AceTek Education delivers practical, AI-integrated training in AI-Assisted Web Development and AI-Assisted Digital Marketing, plus a Certificate-to-Diploma Hotel Management programme, with workplace traineeships and portfolio projects.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`}>
      <body>
        <a className="skipLink" href="#home">
          Skip to content
        </a>

        {/* Canvas + floating sheet architecture from the design system. */}
        <main className="canvas">
          <div className="sheet">
            <Nav />
            {children}
            <Footer />
          </div>
        </main>

        <ScrollReveal />
      </body>
    </html>
  );
}
