
import './globals.css';
import Script from 'next/script';

const siteUrl = 'https://calhasoliveira.com.br';

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Calhas Oliveira DF | Calhas, Rufos, Pingadeiras e Coberturas em Brasília',
    template: '%s | Calhas Oliveira DF',
  },
  description: 'Instalação e manutenção de calhas, rufos, pingadeiras, molduras e coberturas em zinco no Distrito Federal e região. Atendimento profissional, qualidade, confiança e garantia.',
  keywords: [
    'calhas em Brasília', 'calhas DF', 'calhas Taguatinga', 'rufos DF', 'pingadeiras Brasília',
    'manutenção de calhas', 'calha beiral', 'cobertura de zinco', 'calhas Oliveira'
  ],
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: siteUrl,
    title: 'Calhas Oliveira DF | Proteção contra chuva para seu imóvel',
    description: 'Calhas, rufos, pingadeiras, manutenção e coberturas em zinco no DF e região.',
    images: [{ url: '/assets/logo-calhas-oliveira.png', width: 869, height: 614, alt: 'Logo Calhas Oliveira' }],
  },
  robots: { index: true, follow: true },
  icons: { icon: '/assets/logo-calhas-oliveira.png', apple: '/assets/logo-calhas-oliveira.png' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>
        <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
        {children}
      </body>
    </html>
  );
}
