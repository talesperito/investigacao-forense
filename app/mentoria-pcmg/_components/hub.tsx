import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { beneficios, cargos, formatarNumero, ordemHub, type Cargo } from '../_data/cargos';
import { pilares } from '../_data/conteudo';
import { avisoDePreco, formatarBRL, planosVigentes } from '../_data/pricing';
import { explicacaoPreVenda, faseDaPreVenda, preVenda } from '../_data/preVenda';
import { PrecoNormalRiscado, SeloPreVenda } from './cronograma';
import { site, whatsappUrl } from '../_data/site';
import DiasAteEdital from './DiasAteEdital';
import { Brasao, Secao, Titulo } from './ui';
import { MolduraVideo } from './vendas';

// Seções exclusivas da página de entrada (/mentoria-pcmg).
// Papel da página: apresentar o que vale para os três cargos e levar cada visitante
// à página da sua carreira, onde estão os planos e o botão de compra.

const hrefCargo = (c: Cargo) => `${site.base}/${c.slug}`;

/** Plano mais barato do cargo: base do "a partir de". `cupom` só existe durante a pré-venda. */
function aPartirDe(c: Cargo) {
  const p = planosVigentes(c.slug, faseDaPreVenda())[0];
  return { vista: p.precoVista, parcela: p.parcelamento, cupom: p.cupom };
}

function Lead({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-pt-silver ${className}`}>{children}</p>;
}

/* ---------- Topo: status, promessa e escolha da carreira ---------- */

export function HeroHub() {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-10 sm:px-8 md:pb-24 md:pt-14">
      <div className="pt-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="pt-mesh pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="mb-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border border-pt-red/60 bg-pt-red-deep/40 px-4 py-2 text-sm font-semibold text-white sm:rounded-full">
          <span className="relative flex h-2.5 w-2.5" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pt-gold-light opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pt-gold-light" />
          </span>
          {site.concurso.autorizacao}
          <span className="text-pt-gold-light">
            Edital previsto: {site.concurso.previsaoEditalExibicao}
          </span>
          <span className="text-white/80">
            Faltam <DiasAteEdital data={site.concurso.previsaoEdital} className="font-bold text-white" />
          </span>
        </p>

        <Brasao size={120} priority />
        <p className="mt-5 text-sm font-medium uppercase tracking-[0.25em] text-pt-silver sm:text-base sm:tracking-[0.3em]">
          <span className="block sm:inline">{site.marca}</span>
          <span className="hidden sm:inline"> · </span>
          <span className="block sm:inline">{site.assinatura}</span>
        </p>

        <h1 className="mt-5 max-w-4xl font-display uppercase leading-[0.92] tracking-[0.01em]">
          <span className="block text-[3.25rem] text-white sm:text-7xl lg:text-[5.5rem]">Três carreiras na PCMG.</span>
          <span className="pt-gold block text-[3.25rem] sm:text-7xl lg:text-[5.5rem]">Um plano para a sua vaga.</span>
        </h1>

        <Lead className="mt-7">
          Mentoria para Investigador, Perito Criminal e Médico-Legista da Polícia Civil de Minas Gerais: questões inéditas
          comentadas alternativa por alternativa, simulados que mostram onde você erra, o seu desempenho medido por disciplina e o mentor no seu WhatsApp.
        </Lead>
        <SeloPreVenda className="mt-7" />

        <div className="mt-9 flex flex-col items-center">
          <p className="pt-drop-in pt-gold font-display text-8xl leading-none sm:text-9xl">
            {formatarNumero(site.concurso.vagasTotais)}
          </p>
          <p className="pt-drop-in-late mt-3 text-base text-pt-silver sm:text-lg">
            vagas autorizadas. <span className="font-semibold text-white">Escolha a sua carreira:</span>
          </p>
        </div>

        <ul id="carreiras" className="mt-8 grid w-full max-w-5xl scroll-mt-24 gap-4 text-left md:grid-cols-3">
          {ordemHub.map((slug) => {
            const c = cargos[slug];
            const preco = aPartirDe(c);
            return (
              <li key={slug}>
                <Link
                  href={hrefCargo(c)}
                  className="pt-card pt-focus group flex h-full flex-col rounded-2xl p-6 transition-colors hover:border-pt-gold-light/80"
                >
                  <span className="text-sm font-semibold text-pt-gold-light">{formatarNumero(c.vagas)} vagas</span>
                  <span className="mt-1 font-display text-4xl uppercase leading-none tracking-[0.02em] text-white">{c.nome}</span>
                  <span className="mt-4 text-sm text-pt-muted">Remuneração inicial</span>
                  <span className="font-display text-3xl leading-none text-white">
                    {formatarBRL(c.carreira.vencimentoInicial)} <span className="pt-gold">+ benefícios</span>
                  </span>
                  {preco.parcela ? (
                    <span className="mt-4 border-t border-white/[0.08] pt-4 text-base text-pt-silver">
                      {avisoDePreco ? <span className="mb-1 block font-semibold text-white">{avisoDePreco}</span> : null}
                      <span className="block">{preco.cupom ? 'Pré-venda, a partir de' : 'Mentoria a partir de'}</span>
                      {preco.cupom ? <PrecoNormalRiscado parcela={preco.parcela.valorParcela} className="mt-2" /> : null}
                      <strong className="mt-1 block whitespace-nowrap font-display text-4xl font-normal leading-none text-white">
                        {preco.cupom
                          ? `≈ ${preco.parcela.vezes}x de ${formatarBRL(preco.cupom.parcela)}`
                          : `${preco.parcela.vezes}x de ${formatarBRL(preco.parcela.valorParcela)}`}
                      </strong>
                      {preco.cupom ? (
                        <span className="mt-2 block text-sm text-pt-muted">
                          Com o cupom {preVenda.cupom}, até {preVenda.ultimoDiaExibicao}.
                        </span>
                      ) : null}
                    </span>
                  ) : null}
                  <span className="mt-auto flex items-center justify-between gap-3 pt-6 font-bold text-pt-gold-light">
                    Ver a mentoria de {c.nome}
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-b from-pt-gold-light to-pt-gold text-pt-base transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <ArrowUpRight className="h-5 w-5" strokeWidth={2.5} aria-hidden />
                    </span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Benefícios: valem para os três cargos */}
        <div className="mt-4 grid w-full max-w-5xl items-center gap-4 rounded-2xl border border-pt-gold/55 bg-gradient-to-b from-[#1f1a10] to-[#141414] p-6 text-left md:grid-cols-[auto_1fr] md:gap-8 md:p-7">
          <div className="text-center md:text-left">
            <p className="text-sm font-bold text-pt-gold-light">Benefícios para todos os cargos</p>
            <p className="pt-gold mt-1 font-display text-6xl leading-none">+ {formatarBRL(beneficios.totalMensal)}</p>
            <p className="text-base text-white">por mês, somados ao salário</p>
          </div>
          <ul className="grid gap-x-6 gap-y-2 text-base text-pt-silver sm:grid-cols-2">
            <li>Vale-alimentação de até {formatarBRL(beneficios.valeAlimentacao)}</li>
            <li>Fardamento de {formatarBRL(beneficios.fardamentoAnual)} por ano</li>
            {beneficios.outros.map((b) => (
              <li key={b.titulo}>{b.titulo}</li>
            ))}
          </ul>
        </div>

        <a href="#apresentacao" className="pt-btn-ghost mt-10 text-base">
          Assistir à apresentação
        </a>
      </div>
    </section>
  );
}

/* ---------- Vídeo + o que a mentoria entrega ---------- */

export function ApresentacaoHub() {
  return (
    <Secao id="apresentacao" className="scroll-mt-16">
      <p className="text-center text-sm font-bold text-pt-gold-light">Antes de escolher</p>
      <Titulo branco="Veja como a mentoria" dourado="funciona por dentro" className="mt-3 text-6xl sm:text-7xl" />
      <Lead>
        Uma apresentação curta da didática: como as questões são comentadas, como funcionam os simulados, o que o painel de
        desempenho mostra e como o mentor acompanha você. Vale para as três carreiras.
      </Lead>

      <MolduraVideo url={site.videoApresentacao} className="mt-10" />

      <ul className="mx-auto mt-12 grid max-w-5xl gap-3 md:grid-cols-3">
        {pilares.map((p) => (
          <li key={p.titulo}>
            <a href={p.ancora} className="pt-card-quiet pt-focus block h-full rounded-xl p-6 transition-colors hover:border-pt-gold/60">
              <span className="block font-display text-[1.7rem] uppercase leading-tight tracking-[0.02em] text-white">{p.titulo}</span>
              <span className="mt-1 block text-base leading-relaxed text-pt-muted">{p.texto}</span>
            </a>
          </li>
        ))}
      </ul>
    </Secao>
  );
}

/* ---------- As três carreiras lado a lado ---------- */

export function CarreirasLadoALado() {
  const lista = ordemHub.map((slug) => cargos[slug]);
  const linhas: { rotulo: string; valor: (c: Cargo) => React.ReactNode }[] = [
    { rotulo: 'Vagas autorizadas', valor: (c) => formatarNumero(c.vagas) },
    { rotulo: 'Remuneração inicial', valor: (c) => formatarBRL(c.carreira.vencimentoInicial) },
    {
      rotulo: 'Com os benefícios',
      valor: (c) => `até ${formatarBRL(c.carreira.vencimentoInicial + beneficios.totalMensal)} por mês`,
    },
    {
      rotulo: faseDaPreVenda() === 'encerrada' ? 'Mentoria a partir de' : 'Com o cupom da pré-venda, a partir de',
      valor: (c) => {
        const p = aPartirDe(c);
        if (!p.parcela) return 'valor em breve';
        return (
          <>
            {p.cupom ? <PrecoNormalRiscado parcela={p.parcela.valorParcela} className="mb-1" /> : null}
            <span className="font-display text-3xl leading-none text-white">
              {p.cupom
                ? `≈ ${p.parcela.vezes}x ${formatarBRL(p.cupom.parcela)}`
                : `${p.parcela.vezes}x ${formatarBRL(p.parcela.valorParcela)}`}
            </span>
            {p.vista ? (
              <span className="block text-sm text-pt-muted">
                {p.cupom
                  ? `ou ≈ ${formatarBRL(p.cupom.vista)} à vista (cheio: ${formatarBRL(p.vista)})`
                  : `ou ${formatarBRL(p.vista)} à vista`}
              </span>
            ) : null}
          </>
        );
      },
    },
  ];

  return (
    <Secao id="comparar">
      <Titulo branco="As três carreiras" dourado="lado a lado" className="text-6xl sm:text-7xl" />
      <Lead>Vagas, remuneração e o valor da mentoria de cada cargo. Os planos completos estão na página de cada carreira.</Lead>

      {/* Tabela no computador */}
      <div className="mx-auto mt-14 hidden max-w-5xl overflow-hidden rounded-2xl border border-white/[0.08] md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              <th scope="col" className="w-[22%] bg-[#121212] p-5">
                <span className="sr-only">Critério</span>
              </th>
              {lista.map((c) => (
                <th key={c.slug} scope="col" className="bg-[#121212] p-5 font-display text-3xl uppercase tracking-[0.02em] text-white">
                  {c.nome}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.map((l) => (
              <tr key={l.rotulo} className="border-t border-white/[0.07]">
                <th scope="row" className="bg-[#121212] p-5 text-base font-semibold text-pt-muted">
                  {l.rotulo}
                </th>
                {lista.map((c) => (
                  <td key={c.slug} className="p-5 text-lg text-white">
                    {l.valor(c)}
                  </td>
                ))}
              </tr>
            ))}
            <tr className="border-t border-white/[0.07]">
              <td className="bg-[#121212] p-5" />
              {lista.map((c) => (
                <td key={c.slug} className="p-5">
                  <Link href={hrefCargo(c)} className="pt-btn w-full text-base">
                    Ver planos <ArrowUpRight className="h-5 w-5" aria-hidden />
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Cartões no celular */}
      <ul className="mt-12 space-y-4 md:hidden">
        {lista.map((c) => (
          <li key={c.slug} className="pt-card rounded-2xl p-6">
            <p className="font-display text-4xl uppercase tracking-[0.02em] text-white">{c.nome}</p>
            <dl className="mt-4 space-y-3">
              {linhas.map((l) => (
                <div key={l.rotulo}>
                  <dt className="text-sm font-semibold text-pt-muted">{l.rotulo}</dt>
                  <dd className="text-lg text-white">{l.valor(c)}</dd>
                </div>
              ))}
            </dl>
            <Link href={hrefCargo(c)} className="pt-btn mt-6 w-full text-base">
              Ver planos de {c.nome} <ArrowUpRight className="h-5 w-5" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-pt-muted">
        {faseDaPreVenda() !== 'encerrada'
          ? `Pré-venda até ${preVenda.ultimoDiaCompleto}: ${preVenda.desconto}% de desconto digitando o cupom ${preVenda.cupom} no campo “Cupom de desconto”, na página de pagamento (o botão de compra não aplica o cupom sozinho). Valores com o cupom são aproximados; a Hotmart calcula o total no pagamento. Depois da pré-venda, o desconto do cupom termina e os preços podem ser reajustados. ${explicacaoPreVenda} `
          : ''}
        Remuneração e benefícios são referências públicas da carreira e podem mudar com o novo edital.
      </p>
    </Secao>
  );
}

/* ---------- Fecho ---------- */

export function ChamadaFinalHub() {
  return (
    <section className="relative overflow-hidden px-5 py-28 sm:px-8">
      <div className="pt-glow pointer-events-none absolute inset-0 rotate-180" aria-hidden />
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <Titulo branco="O edital tem data prevista." dourado="A sua preparação também?" className="text-6xl sm:text-7xl" />
        <p className="mt-6 max-w-xl text-lg text-pt-silver">
          Faltam{' '}
          <DiasAteEdital data={site.concurso.previsaoEdital} className="font-semibold text-white" /> para{' '}
          {site.concurso.previsaoEditalExibicao}. Escolha a sua carreira e veja os planos.
        </p>
        <ul className="mt-10 flex w-full flex-col justify-center gap-3 sm:flex-row">
          {ordemHub.map((slug) => (
            <li key={slug}>
              <Link href={hrefCargo(cargos[slug])} className="pt-btn w-full text-base sm:w-auto">
                {cargos[slug].nome} <ArrowUpRight className="h-5 w-5" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={whatsappUrl('Olá! Estou em dúvida sobre qual mentoria do Plano Tático escolher.')}
          target="_blank"
          rel="noopener noreferrer"
          className="pt-focus mt-8 inline-flex items-center gap-2 rounded-md text-base font-semibold text-pt-silver underline-offset-4 hover:text-white hover:underline"
        >
          <MessageCircle className="h-5 w-5 text-pt-gold" aria-hidden />
          Em dúvida sobre a carreira? Fale com o mentor no WhatsApp
        </a>
      </div>
    </section>
  );
}
