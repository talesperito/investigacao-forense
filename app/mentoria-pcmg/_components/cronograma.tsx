import { ArrowRight, Check, Gift } from 'lucide-react';
import { chamadaDaPreVenda, cortesia, faseDaPreVenda, preVenda } from '../_data/preVenda';
import { formatarBRL } from '../_data/pricing';
import { site } from '../_data/site';
import SoNaCortesia from './SoNaCortesia';
import { Secao, Titulo } from './ui';

// Cronograma transparente da pré-venda: o que existe em cada data.
// Tudo o que está listado aqui vira obrigação de entrega (CDC art. 30).

const marcos = [
  { data: preVenda.abreExibicao, titulo: 'Pré-venda abre', texto: `${preVenda.desconto}% de desconto com o cupom ${preVenda.cupom}.` },
  { data: `até ${preVenda.ultimoDiaExibicao}`, titulo: 'Fase 1: Aquecimento', texto: 'Plataforma em construção e melhorias, com o que já está disponível.' },
  { data: preVenda.inicioCompleto, titulo: 'Fase 2: Preparação completa', texto: 'Plataforma completa e ritmo firme.' },
  { data: '31/03', titulo: 'Edital previsto', texto: 'Cerca de 60 dias depois do início da Fase 2.' },
];

const fases = [
  {
    nome: 'Fase 1: Aquecimento',
    quando: `Da sua matrícula até ${preVenda.ultimoDiaExibicao}`,
    destaque: false,
    itens: [
      'Acesso à plataforma assim que a compra é aprovada',
      'Questões inéditas comentadas já publicadas',
      'Simulados com correção que explica o seu erro e mostra onde focar',
      'Materiais e videoaulas já disponíveis (nem todos os tópicos têm videoaula)',
      'Roteiro de estudos semana a semana para o seu cargo, com o que já está disponível',
      'Painel de desempenho e contato com o mentor pelo WhatsApp',
    ],
  },
  {
    nome: 'Fase 2: Preparação completa',
    quando: `A partir de ${preVenda.inicioCompleto}`,
    destaque: true,
    itens: [
      'Plataforma completa, com os materiais organizados pelo edital',
      'Questões inéditas comentadas alternativa por alternativa',
      'Painel de desempenho e contato com o mentor pelo WhatsApp',
      'Atualização para o edital oficial quando ele sair',
    ],
  },
];

// Preço cheio riscado + selo com o desconto: usado nos cartões compactos da entrada. O preço cheio
// continua legível (é o que o checkout mostra antes de o cupom ser digitado) e o selo diz que o
// desconto vem do cupom, nunca do link.
export function PrecoNormalRiscado({ parcela, className = '' }: { parcela: number; className?: string }) {
  return (
    <span className={`flex flex-wrap items-center gap-x-2 gap-y-1 ${className}`}>
      <span className="sr-only">Preço cheio: </span>
      <s className="whitespace-nowrap text-lg text-pt-muted decoration-[#e0533d] decoration-2">12x de {formatarBRL(parcela)}</s>
      <span className="rounded-full bg-pt-gold px-2.5 py-0.5 text-sm font-extrabold text-pt-base">
        -{preVenda.desconto}% com o cupom
      </span>
    </span>
  );
}

export function SeloPreVenda({ className = '' }: { className?: string }) {
  const fase = faseDaPreVenda();
  if (fase === 'encerrada') return null;
  return (
    <a
      href="#cronograma"
      className={`pt-focus inline-flex items-center gap-2 rounded-2xl border border-pt-gold/70 bg-pt-gold/[0.1] px-4 py-2.5 text-base font-bold text-pt-gold-light transition-colors hover:bg-pt-gold/20 sm:rounded-full ${className}`}
    >
      <Gift className="h-5 w-5 shrink-0" aria-hidden />
      {chamadaDaPreVenda(fase)}
      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
    </a>
  );
}

export function Cronograma() {
  if (faseDaPreVenda() === 'encerrada') return null;
  const { acessoAte, inicioCompleto } = preVenda;
  return (
    <Secao id="cronograma" className="border-t border-white/[0.06]">
      <p className="text-center text-sm font-bold text-pt-gold-light">Pré-venda · cronograma aberto</p>
      <Titulo branco="Comece leve agora," dourado="pegue firme em fevereiro" className="mt-3 text-6xl sm:text-7xl" />
      <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-pt-silver">
        A pré-venda é para quem entra cedo, com a plataforma ainda em construção e melhorias. Por isso ela tem desconto, e
        por isso você vê aqui, sem letra miúda, o que muda em cada data.
      </p>

      <ol className="mx-auto mt-14 grid max-w-5xl gap-3 md:grid-cols-4">
        {marcos.map((m) => (
          <li key={m.titulo} className="rounded-xl border-t-2 border-pt-gold bg-[#141414] p-5">
            <p className="pt-gold font-display text-4xl uppercase leading-none">{m.data}</p>
            <p className="mt-2 text-base font-bold text-white">{m.titulo}</p>
            <p className="mt-1 text-sm leading-relaxed text-pt-muted">{m.texto}</p>
          </li>
        ))}
      </ol>

      <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-2">
        {fases.map((f) => (
          <div key={f.nome} className={`rounded-2xl p-7 ${f.destaque ? 'pt-card' : 'pt-card-quiet'}`}>
            <p className="text-sm font-bold text-pt-gold-light">{f.quando}</p>
            <p className="mt-1 font-display text-3xl uppercase tracking-[0.02em] text-white">{f.nome}</p>
            <ul className="mt-5 space-y-3">
              {f.itens.map((i) => (
                <li key={i} className="flex gap-3 text-base leading-relaxed text-white/85">
                  <Check className="mt-1 h-5 w-5 shrink-0 text-pt-gold" strokeWidth={3} aria-hidden />
                  {i}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mx-auto mt-5 max-w-3xl text-center text-base text-pt-silver">
        A revisão dos materiais é contínua, acompanhando as mudanças na legislação.
      </p>

      <div className="mx-auto mt-8 flex max-w-5xl gap-4 rounded-2xl border border-pt-gold/55 bg-gradient-to-b from-[#1f1a10] to-[#141414] p-6 sm:p-7">
        <Gift className="mt-1 h-7 w-7 shrink-0 text-pt-gold" aria-hidden />
        <div>
          <p className="font-display text-3xl uppercase tracking-[0.02em] text-white">A Fase 1 não conta no seu prazo</p>
          <p className="mt-2 text-lg leading-relaxed text-pt-silver">
            <SoNaCortesia
              depois={
                <>
                  Na pré-venda, o prazo do plano começa em {inicioCompleto}. Com 3 meses você estuda até{' '}
                  <strong className="text-white">{acessoAte['3m']}</strong>; com 6 meses, até{' '}
                  <strong className="text-white">{acessoAte['6m']}</strong>.
                </>
              }
            >
              No plano de 3 meses, o prazo começa em {inicioCompleto} e você estuda até{' '}
              <strong className="text-white">{acessoAte['3m']}</strong>. No plano de 6 meses, com a cortesia de
              lançamento para compras aprovadas até {cortesia.compraAte}, o acesso vai até{' '}
              <strong className="text-white">{cortesia.acessoAte}</strong>.
            </SoNaCortesia>{' '}
            Edital previsto para {site.concurso.previsaoEditalExibicao}.
          </p>
        </div>
      </div>
    </Secao>
  );
}
