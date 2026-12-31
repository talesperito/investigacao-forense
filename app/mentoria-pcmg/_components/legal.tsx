import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { site } from '../_data/site';
import { Brasao, RodapeMarca } from './ui';

// Moldura das páginas de termos e privacidade. Textos aprovados pelo Tales em 04/12/2026
// (vieram do projeto da plataforma), adaptados para valer também para esta LP.

/** Campo ainda não preenchido: aparece destacado para não passar despercebido. */
export function Campo({ valor, rotulo }: { valor: string; rotulo: string }) {
  if (valor) return <>{valor}</>;
  return (
    <mark className="rounded bg-pt-red/40 px-1.5 py-0.5 text-white not-italic">[preencher: {rotulo}]</mark>
  );
}

export const LinkLei = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="text-pt-gold-light underline underline-offset-4">
    {children}
  </a>
);

export function PaginaLegal({ titulo, atualizacao = site.legal.atualizacao, children }: { titulo: string; atualizacao?: string; children: React.ReactNode }) {
  return (
    <>
      <header className="border-b border-white/[0.06]">
        <div className="mx-auto flex max-w-3xl items-center gap-3 px-5 py-4 sm:px-8">
          <Link href={site.base} className="pt-focus inline-flex items-center gap-2 rounded-md text-base font-semibold text-pt-muted hover:text-white">
            <ArrowLeft className="h-4 w-4" aria-hidden />
            <Brasao size={26} />
            <span className="font-display text-2xl uppercase tracking-[0.03em] text-white">Plano Tático</span>
          </Link>
        </div>
      </header>
      <main className="px-5 pb-20 pt-12 sm:px-8">
        <article className="mx-auto max-w-3xl text-lg leading-relaxed text-pt-silver [&_h2]:mt-12 [&_h2]:font-display [&_h2]:text-4xl [&_h2]:uppercase [&_h2]:tracking-[0.02em] [&_h2]:text-white [&_li]:mt-2 [&_p]:mt-4 [&_strong]:text-white [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
          <h1 className="font-display text-6xl uppercase leading-none tracking-[0.01em] text-white sm:text-7xl">{titulo}</h1>
          <p className="!mt-3 text-base text-pt-muted">
            Última atualização: <Campo valor={atualizacao} rotulo="data da aprovação" />.
          </p>
          {children}
        </article>
      </main>
      <RodapeMarca frase="Plano Tático" />
    </>
  );
}
