import './globals.css';

export const metadata = {
  title: 'MURLI - That Reaches to Every Soul',
  description: 'Discover exquisite handcrafted earrings that speak to your heart. MURLI brings you elegant, premium jewelry inspired by India\'s timeless heritage.',
  keywords: 'jewelry, earrings, handcrafted, Indian heritage, MURLI, premium earrings, traditional jewelry',
  openGraph: {
    title: 'MURLI - That Reaches to Every Soul',
    description: 'Exquisite handcrafted earrings inspired by India\'s timeless heritage.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="bg-cream min-h-screen font-inter">
        {children}
      </body>
    </html>
  );
}
