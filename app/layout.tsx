import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'tprpindia.com — Construction Review Platform',
  description: 'Engineering decisions, contractor delivery roles, and verified community reviews across landmark infrastructure projects on tprpindia.com.',
  icons: { icon: '/assets/tprpindia-mark.png' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
