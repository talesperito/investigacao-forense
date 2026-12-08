import type { Metadata, Viewport } from 'next';
import { Bebas_Neue, Montserrat } from 'next/font/google';
import './planotatico.css';
import { site } from './_data/site';

// Layout raiz próprio do Plano Tático: nada do site Investigação Forense
// (menu, rodapé, cookies, pixel) é carregado aqui.

// A pré-venda muda preços e textos por data: as páginas são refeitas de hora em hora.
export const revalidate = 3600;

const bebas = Bebas_Neue({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-bebas',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.urlBase),
  title: {
    default: 'Plano Tático · Mentorias Policiais para a PCMG',
    template: '%s · Plano Tático',
  },
  description:
    'Mentoria para os concursos da PCMG: Investigador, Perito Criminal e Médico-Legista. Questões inéditas comentadas alternativa por alternativa, desempenho por disciplina e contato direto com o mentor.',
  // Controlado por site.indexar. A página /obrigado define noindex por conta própria.
  robots: site.indexar ? { index: true, follow: true } : { index: false, follow: false },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Plano Tático',
  },
};

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
};

export default function PlanoTaticoLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bebas.variable} ${montserrat.variable}`}>
      <body className="min-h-screen bg-pt-base font-sans text-white antialiased">{children}</body>
    </html>
  );
}
