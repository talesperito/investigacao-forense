import Image from 'next/image';
import Link from 'next/link';
import { cargos, formatarNumero, ordemHub } from '@/app/mentoria-pcmg/_data/cargos';
import { site } from '@/app/mentoria-pcmg/_data/site';

// Chamada para a mentoria Plano Tático dentro do site principal (página de cursos e home).
// Usa os mesmos dados da LP, então vagas, cargos e data do edital ficam sempre iguais.
// Links com next/link (não o Link localizado): /mentoria-pcmg fica fora do next-intl.
//
// Visual: o card segue a paleta da página que o recebe (slate + azul do site principal).
// A identidade da mentoria (preto, dourado, vermelho) fica só na LP; aqui ela aparece
// apenas no brasão, que já é dourado e basta para reconhecer a marca.

const estilos = {
  // /cursos: fundo escuro, mesmos cards dos cursos, com a borda azul de destaque.
  cursos: {
    card: 'rounded-lg border border-blue-500/50 bg-gray-900/70 p-8',
    status: 'text-blue-300',
    titulo: 'text-white',
    texto: 'text-gray-300',
    cargo: 'border-gray-700 bg-gray-800/60 hover:border-blue-500',
    cargoNome: 'text-white',
    cargoVagas: 'text-blue-300',
    botao: 'rounded bg-blue-600 hover:bg-blue-700',
  },
  // Home: fundo claro, mesmo tratamento dos blocos azul-claros da página.
  home: {
    card: 'rounded-2xl border border-blue-100 bg-gradient-to-b from-blue-50 to-white p-8 shadow-sm md:p-10',
    status: 'text-blue-700',
    titulo: 'text-slate-900',
    texto: 'text-slate-600',
    cargo: 'border-slate-200 bg-white hover:border-blue-300',
    cargoNome: 'text-slate-900',
    cargoVagas: 'text-blue-700',
    botao: 'rounded-lg bg-blue-600 hover:bg-blue-700 shadow-sm',
  },
} as const;

export default function MentoriaPcmgDestaque({ variante = 'cursos' }: { variante?: 'cursos' | 'home' }) {
  const e = estilos[variante];
  return (
    <article className={e.card}>
      <div className="flex flex-col gap-6 md:flex-row md:items-start">
        <Image src="/planotatico/brasao.png" alt="" width={64} height={72} className="shrink-0" style={{ width: 64, height: 'auto' }} />
        <div className="flex-1">
          <p className={`text-sm font-semibold ${e.status}`}>
            {site.concurso.autorizacao}, edital previsto para {site.concurso.previsaoEditalExibicao}
          </p>
          <h2 className={`mt-2 text-2xl font-bold tracking-[-0.01em] md:text-3xl ${e.titulo}`}>
            Plano Tático: mentoria para a PCMG
          </h2>
          <p className={`mt-3 text-lg leading-relaxed ${e.texto}`}>
            Preparação para Investigador, Perito Criminal e Médico-Legista da Polícia Civil de Minas Gerais, com questões
            inéditas comentadas alternativa por alternativa, desempenho por disciplina e contato direto com o mentor.
          </p>

          <ul className="mt-6 grid gap-2 sm:grid-cols-3">
            {ordemHub.map((slug) => {
              const c = cargos[slug];
              return (
                <li key={slug}>
                  <Link
                    href={`${site.base}/${slug}`}
                    className={`flex h-full flex-col rounded-lg border px-4 py-3 transition-colors ${e.cargo}`}
                  >
                    <span className={`font-bold ${e.cargoNome}`}>{c.nome}</span>
                    <span className={`text-sm ${e.cargoVagas}`}>{formatarNumero(c.vagas)} vagas</span>
                  </Link>
                </li>
              );
            })}
          </ul>

          <Link
            href={site.base}
            className={`mt-6 inline-block px-8 py-3 font-bold text-white transition-colors ${e.botao}`}
          >
            Conhecer a mentoria
          </Link>
        </div>
      </div>
    </article>
  );
}
