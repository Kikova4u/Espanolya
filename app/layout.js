import './globals.css';

export const metadata = {
  title: 'EspañolYa! — Learn Spanish for Valencia',
  description: 'A premium Spanish learning platform. CEFR levels A1-B2, daily lessons, certificates, and gamification.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#FBF6EE" />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>🇪🇸</text></svg>" />
      </head>
      <body>{children}</body>
    </html>
  );
}
