import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  BarChart3,
  CalendarClock,
  Check,
  ListChecks,
  FileText,
  Gift,
  MessageCircle,
  PlayCircle,
  Plus,
  ShieldCheck,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import type { Cargo } from '../_data/cargos';
import { beneficios, formatarNumero } from '../_data/cargos';
import {
  diferenciais,
  ePraVoce,
  faq,
  faqCortesia,
  type ItemFaq,
  avisoVideoaulas,
  faqPreVenda,
  formatosMaterial,
  heroSub,
  manifesto,
  metodo,
  naoEPraVoce,
  objecoes,
  objecoesExtras,
  oQueE,
  pilares,
  publico,
  raioXIntro,
  resumo,
  rotina,
} from '../_data/conteudo';
import { avisoDePreco, formatarBRL, inclusoEmTodos, planosVigentes, type PlanoVigente } from '../_data/pricing';
import { chamadaDaPreVenda, cortesia, explicacaoPreVenda, faseDaPreVenda, preVenda } from '../_data/preVenda';
import CupomPreVenda from './CupomPreVenda';
import LinkCompra from './LinkCompra';
import SoNaCortesia from './SoNaCortesia';
import VideoYouTube from './VideoYouTube';
import { SeloPreVenda } from './cronograma';
import { site, whatsappUrl } from '../_data/site';
import DiasAteEdital from './DiasAteEdital';
import { Brasao, Secao, SeloPendente, Titulo } from './ui';

const n2 = (i: number) => String(i + 1).padStart(2, '0');

function Cta({ children = 'Quero minha vaga', href = '#planos' }: { children?: React.ReactNode; href?: string }) {
  return (
    <a href={href} className="pt-btn text-base sm:text-lg">
      {children} <ArrowUpRight className="h-5 w-5" aria-hidden />
    </a>
  );
}

function Lead({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-pt-silver ${className}`}>{children}</p>;
}

/* ---------- Menu rápido + arquivos gratuitos ---------- */

export function MenuTopo({ cargo }: { cargo: Cargo }) {
  return (
    <BarraTopo
      itens={[
        ...(faseDaPreVenda() === 'encerrada' ? [] : [{ href: '#cronograma', rotulo: 'Cronograma' }]),
        { href: '#planos', rotulo: 'Planos' },
        { href: '#simulado', rotulo: 'Teste grátis' },
        { href: '#metodo', rotulo: 'Método' },
        { href: '#arquivos', rotulo: 'Arquivos', resto: ' gratuitos' },
      ]}
      mensagemWhatsApp={`Olá! Quero saber mais sobre a mentoria para ${cargo.nome} PCMG.`}
    />
  );
}

type ItemMenu = { href: string; rotulo: string; resto?: string };

/** Barra fixa do topo: marca à esquerda, âncoras da página e WhatsApp à direita. */
export function BarraTopo({ itens, mensagemWhatsApp }: { itens: ItemMenu[]; mensagemWhatsApp?: string }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-pt-base/85 backdrop-blur-md">
      <nav aria-label="Navegação da página" className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3 sm:px-8">
        <Link href={site.base} className="pt-focus flex shrink-0 items-center gap-2 rounded-md">
          <Brasao size={28} />
          <span className="hidden font-display text-2xl uppercase tracking-[0.03em] sm:inline">Plano Tático</span>
        </Link>
        <ul className="-mx-1 flex flex-1 items-center gap-1 overflow-x-auto text-sm font-semibold text-pt-muted [scrollbar-width:none] sm:justify-end">
          {itens.map((i) => (
            <li key={i.href} className="shrink-0">
              <a href={i.href} className="pt-focus block rounded-full px-3 py-2 transition-colors hover:text-white">
                {i.rotulo}
                {i.resto ? <span className="hidden sm:inline">{i.resto}</span> : null}
              </a>
            </li>
          ))}
          <li className="shrink-0">
            <a
              href={whatsappUrl(mensagemWhatsApp)}
              target="_blank"
              rel="noopener noreferrer"
              className="pt-focus ml-1 inline-flex items-center gap-1.5 rounded-full border border-pt-gold/45 px-3 py-2 text-pt-gold-light transition-colors hover:bg-pt-gold/10"
            >
              <MessageCircle className="h-4 w-4" aria-hidden />
              WhatsApp
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export function ArquivosGratuitos({ cargo }: { cargo: Cargo }) {
  return (
    <div id="arquivos" className="border-b border-white/[0.06] bg-[#0f0f0f]">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-5 py-4 sm:px-8 md:flex-row md:items-center">
        <p className="shrink-0 text-sm font-semibold text-pt-muted">Arquivos gratuitos de {cargo.nome}:</p>
        <ul className="-mx-1 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] md:pb-0">
          {cargo.arquivosGratuitos.map((a) => (
            <li key={a.titulo} className="shrink-0">
              {a.url ? (
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pt-focus inline-flex items-center gap-2 rounded-lg border border-pt-gold/35 bg-[#161616] px-3 py-2 text-sm font-semibold text-white transition-colors hover:border-pt-gold"
                >
                  <FileText className="h-4 w-4 text-pt-gold" aria-hidden />
                  {a.titulo}
                </a>
              ) : (
                <span
                  aria-disabled="true"
                  className="inline-flex items-center gap-2 rounded-lg border border-dashed border-white/15 px-3 py-2 text-sm font-semibold text-pt-muted"
                >
                  <FileText className="h-4 w-4" aria-hidden />
                  {a.titulo}
                  <span className="text-xs font-medium text-pt-gold/70">em breve</span>
                </span>
              )}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */

function FaixaRemuneracao({ cargo }: { cargo: Cargo }) {
  const total = cargo.carreira.vencimentoInicial + beneficios.totalMensal;
  return (
    <div className="pt-card mt-10 grid w-full max-w-4xl overflow-hidden rounded-2xl text-center sm:grid-cols-3">
      <div className="p-5 sm:p-6">
        <p className="text-sm font-semibold text-pt-muted">Remuneração inicial</p>
        <p className="mt-1 font-display text-4xl leading-none text-white sm:text-5xl">{formatarBRL(cargo.carreira.vencimentoInicial)}</p>
      </div>
      <div className="border-y border-pt-gold/25 bg-pt-gold/[0.06] p-5 sm:border-x sm:border-y-0 sm:p-6">
        <p className="text-sm font-semibold text-pt-gold-light">Benefícios para todos</p>
        <p className="pt-gold mt-1 font-display text-4xl leading-none sm:text-5xl">+ {formatarBRL(beneficios.totalMensal)}</p>
        <p className="mt-1 text-xs text-pt-muted">por mês, somados</p>
      </div>
      <div className="p-5 sm:p-6">
        <p className="text-sm font-semibold text-pt-muted">Projeção mensal, até</p>
        <p className="mt-1 whitespace-nowrap font-display text-4xl leading-none text-white sm:text-5xl">{formatarBRL(total)}</p>
      </div>
    </div>
  );
}

export function Hero({ cargo }: { cargo: Cargo }) {
  return (
    <section className="relative overflow-hidden px-5 pb-20 pt-10 sm:px-8 md:pb-28 md:pt-14">
      <div className="pt-glow pointer-events-none absolute inset-0" aria-hidden />
      <div className="pt-mesh pointer-events-none absolute inset-0" aria-hidden />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center text-center">
        <p className="mb-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-2xl border border-pt-red/60 bg-pt-red-deep/40 px-4 py-2 text-sm font-semibold text-white sm:rounded-full">
          <span className="relative flex h-2.5 w-2.5" aria-hidden>
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-pt-gold-light opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-pt-gold-light" />
          </span>
          {site.concurso.autorizacao}
          <span className="text-pt-gold-light">Edital previsto: {site.concurso.previsaoEditalExibicao}</span>
        </p>

        <Brasao size={128} priority />

        <p className="pt-pill mt-7 uppercase">{cargo.nome} · PCMG</p>

        <h1 className="mt-5 max-w-4xl font-display uppercase leading-[0.92] tracking-[0.01em]">
          <span className="block text-[2rem] text-pt-silver sm:text-4xl lg:text-5xl">Plano Tático:</span>
          <span className="block text-[3.5rem] text-white sm:text-7xl lg:text-[6rem]">A sua vaga na PCMG</span>
          <span className="pt-gold block text-[3.5rem] sm:text-7xl lg:text-[6rem]">está chegando!</span>
        </h1>

        <Lead className="mt-7">{heroSub(cargo.nome)}</Lead>
        <SeloPreVenda className="mt-7" />

        <div className="mt-9 flex flex-col items-center">
          <p className="pt-drop-in pt-gold font-display text-8xl leading-none sm:text-9xl">{formatarNumero(cargo.vagas)}</p>
          <p className="pt-drop-in-late mt-3 max-w-md text-base text-pt-silver sm:text-lg">
            vagas autorizadas para {cargo.nome}.{' '}
            <span className="whitespace-nowrap font-semibold text-white">Prepare-se para ocupar uma delas.</span>
          </p>
        </div>

        <FaixaRemuneracao cargo={cargo} />

        <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
          <Cta />
          <a href="#apresentacao" className="pt-btn-ghost text-base">
            Assistir à apresentação
          </a>
        </div>

        <ol className="mt-16 grid w-full max-w-5xl gap-3 text-left md:grid-cols-3">
          {pilares.map((p, i) => (
            <li key={p.titulo}>
              <a
                href={p.ancora}
                className="pt-card pt-focus flex h-full items-start gap-4 rounded-xl p-5 transition-colors hover:border-pt-gold-light/80"
              >
                <span className="pt-gold font-display text-5xl leading-[0.85]">{n2(i)}</span>
                <span>
                  <span className="block font-display text-[1.6rem] uppercase leading-tight tracking-[0.02em] text-white">
                    {p.titulo}
                  </span>
                  <span className="mt-1 block text-base leading-relaxed text-pt-muted">{p.texto}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- Faixa de autoridade ---------- */

export function FaixaAutoridade() {
  const itens = ['Questões inéditas', 'Desempenho medido', 'Foco total na PCMG'];
  return (
    <div className="border-y border-pt-gold/25 bg-gradient-to-r from-pt-red-deep/40 via-[#140b09] to-pt-red-deep/40">
      <ul className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-2 px-5 py-5 font-display text-2xl uppercase tracking-[0.05em] text-white sm:flex-row sm:gap-0 sm:text-3xl">
        {itens.map((t, i) => (
          <li key={t} className="flex items-center">
            {i > 0 ? <span className="mx-6 hidden h-6 w-px bg-pt-gold/50 sm:block" aria-hidden /> : null}
            <span className={i === 1 ? 'pt-gold' : ''}>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Vídeo ---------- */

export function Apresentacao({ cargo }: { cargo: Cargo }) {
  return (
    <Secao id="apresentacao">
      <p className="text-center text-sm font-bold text-pt-gold-light">Apresentação · {cargo.nome} PCMG</p>
      <Titulo branco="A mentoria inteira" dourado="em poucos minutos" className="mt-3 text-6xl sm:text-7xl" />
      <Lead>
        Assista antes de escolher o seu plano. Em poucos minutos você conhece a didática, vê como as
        questões são comentadas, como funcionam os simulados e como é o acompanhamento.
      </Lead>

      <MolduraVideo url={cargo.videoUrl} className="mt-10" />

      <div className="mt-10 flex justify-center">
        <Cta>Ver planos e valores</Cta>
      </div>
    </Secao>
  );
}

/** Vídeo incorporado (YouTube/Vimeo) ou espaço reservado "em breve" quando ainda não há URL. */
export function MolduraVideo({ url, className = '' }: { url: string; className?: string }) {
  return (
    <div className={`pt-card relative mx-auto aspect-video w-full max-w-4xl overflow-hidden rounded-2xl ${className}`}>
      {url ? (
        <VideoYouTube url={url} titulo="Apresentação do Plano Tático" className="absolute inset-0 h-full w-full" />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(ellipse_at_center,rgba(139,30,15,0.28),transparent_70%)]">
          <PlayCircle className="h-16 w-16 text-pt-gold/80" strokeWidth={1.25} aria-hidden />
          <p className="font-display text-3xl uppercase tracking-[0.04em] text-white/90">Vídeo de apresentação</p>
          <p className="text-base text-pt-muted">em breve</p>
        </div>
      )}
    </div>
  );
}

/* ---------- Planos ---------- */

function CardPlano({ plano, cargo, destaque }: { plano: PlanoVigente; cargo: Cargo; destaque: boolean }) {
  // O link da Hotmart sempre existe; o WhatsApp é só reserva, se algum link faltar.
  const href =
    plano.checkoutUrl || whatsappUrl(`Olá! Quero o plano de ${plano.nome} da mentoria para ${cargo.nome} PCMG.`);

  const prazoDoAcesso = plano.acessoAte ? (
    <p className="mb-6 text-base text-white">
      Acesso imediato, válido até <strong className="text-pt-gold-light">{plano.acessoAte}</strong>
    </p>
  ) : null;

  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl p-7 sm:p-9 ${
        destaque ? 'pt-card shadow-[0_30px_80px_-30px_rgba(212,175,55,0.35)]' : 'pt-card-quiet'
      }`}
    >
      {plano.selo ? (
        <p className="absolute -top-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-pt-gold px-4 py-1.5 text-sm font-extrabold text-pt-base">
          {plano.selo}
        </p>
      ) : null}

      <h3 className="font-display text-5xl uppercase tracking-[0.02em]">
        <span className={destaque ? 'pt-gold' : 'text-white'}>{plano.nome}</span>
      </h3>
      <p className="mt-2 text-base text-pt-muted">{plano.resumo}</p>

      <div className="my-7 border-y border-white/[0.07] py-6">
        {avisoDePreco ? <p className="mb-3 text-base font-semibold text-white">{avisoDePreco}</p> : null}
        {plano.cupom ? (
          <>
            <p className="text-sm font-bold text-pt-gold-light">
              Com o cupom {preVenda.cupom} ({preVenda.desconto}%)
            </p>
            <p className="mt-1 text-base text-pt-muted">≈ {plano.parcelamento?.vezes ?? 12}x sem juros de</p>
            <p className="font-display text-7xl leading-none text-white">{formatarBRL(plano.cupom.parcela)}</p>
            <p className="mt-3 text-base text-pt-muted">ou ≈ {formatarBRL(plano.cupom.vista)} à vista</p>
            <p className="mt-2 text-sm text-pt-muted">Valor aproximado: a Hotmart calcula o total no pagamento.</p>
            {plano.parcelamento && plano.precoVista ? (
              <p className="mt-4 border-t border-white/[0.07] pt-4 text-base text-pt-silver">
                <span className="font-semibold text-white">Preço cheio:</span> {plano.parcelamento.vezes}x sem juros de{' '}
                {formatarBRL(plano.parcelamento.valorParcela)}, ou {formatarBRL(plano.precoVista)} à vista
              </p>
            ) : null}
          </>
        ) : plano.parcelamento ? (
          <>
            <p className="text-base text-pt-muted">{plano.parcelamento.vezes}x sem juros de</p>
            <p className="font-display text-7xl leading-none text-white">{formatarBRL(plano.parcelamento.valorParcela)}</p>
            {plano.precoVista ? <p className="mt-3 text-base text-pt-muted">ou {formatarBRL(plano.precoVista)} à vista</p> : null}
          </>
        ) : (
          <p className="font-display text-6xl leading-none text-white/80">
            R$ —<SeloPendente>valor em breve</SeloPendente>
          </p>
        )}
      </div>

      {plano.id === '6m' ? (
        <SoNaCortesia depois={prazoDoAcesso}>
          <div className="mb-6">
            <p className="flex items-start gap-2.5 rounded-xl bg-pt-gold px-4 py-3 text-base font-extrabold leading-snug text-pt-base">
              <Gift className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
              <span>Cortesia de lançamento: acesso até {cortesia.acessoAte}</span>
            </p>
            <p className="mt-3 text-base leading-relaxed text-white">
              Somente no plano de 6 meses, para compras aprovadas até {cortesia.compraAte}.
            </p>
          </div>
        </SoNaCortesia>
      ) : (
        prazoDoAcesso
      )}

      {plano.cupom ? (
        <div className="mb-5">
          <CupomPreVenda />
        </div>
      ) : null}

      <LinkCompra
        href={href}
        className={`${destaque ? 'pt-btn' : 'pt-btn-ghost'} mt-auto w-full text-lg`}
        dadosEvento={
          plano.checkoutUrl
            ? {
                content_name: `Mentoria ${cargo.nome} PCMG: ${plano.nome}`,
                content_category: 'mentoria-pcmg',
                content_ids: [`${cargo.slug}-${plano.id}`],
                content_type: 'product',
                currency: 'BRL',
                ...((plano.cupom?.vista ?? plano.precoVista) != null ? { value: plano.cupom?.vista ?? plano.precoVista } : {}),
              }
            : undefined
        }
      >
        <span className="whitespace-nowrap">
          Quero minha vaga<span className="sr-only"> ({plano.meses} meses)</span>
        </span>{' '}
        <ArrowUpRight className="h-5 w-5" aria-hidden />
      </LinkCompra>
      <p className="mt-3 text-center text-sm leading-relaxed text-pt-muted">
        Compre com um e-mail que você acesse: o acesso e o link de senha vão para ele.
      </p>
    </div>
  );
}

export function Planos({ cargo }: { cargo: Cargo }) {
  const fase = faseDaPreVenda();
  const planos = planosVigentes(cargo.slug, fase);
  return (
    <Secao id="planos" alternada>
      <div className="flex flex-col items-center">
        <p className="pt-pill uppercase">Planos · {cargo.nome}</p>
        <Titulo branco="Escolha o seu" dourado="tempo de acesso" className="mt-5 text-6xl sm:text-7xl" />
        <Lead>O conteúdo é o mesmo nos dois planos. Muda só por quanto tempo você fica com tudo liberado.</Lead>
        {fase !== 'encerrada' ? (
          <>
            <p className="mt-5 text-center text-base font-bold text-pt-gold-light">{chamadaDaPreVenda(fase)}</p>
            <p className="mx-auto mt-2 max-w-2xl text-center text-base leading-relaxed text-white">
              Desconto de {preVenda.desconto}% na pré-venda: digite o cupom{' '}
              <strong className="text-pt-gold-light">{preVenda.cupom}</strong> no campo “Cupom de desconto” na hora do
              pagamento. Válido até {preVenda.ultimoDiaCompleto}.
            </p>
            <p className="mx-auto mt-3 max-w-2xl text-center text-base leading-relaxed text-pt-silver">{explicacaoPreVenda}</p>
          </>
        ) : null}
      </div>

      <SoNaCortesia>
        <div className="pt-card mx-auto mt-10 max-w-4xl rounded-2xl p-6 text-center sm:p-8">
          <h3 className="font-display text-4xl uppercase leading-tight tracking-[0.02em] text-white sm:text-5xl">
            Compre o plano de 6 meses e estude até {cortesia.acessoAte}
          </h3>
          <p className="mx-auto mt-3 max-w-2xl text-lg leading-relaxed text-pt-silver">
            Oferta exclusiva do plano de 6 meses, para compras aprovadas até {cortesia.compraAte}. São 5 meses de
            cortesia, já incluídos, sem código e sem custo adicional. O acesso começa assim que a compra é aprovada.
          </p>
        </div>
      </SoNaCortesia>

      <div className="mx-auto mt-16 grid max-w-4xl gap-6 md:grid-cols-2">
        {planos.map((p) => (
          <CardPlano key={p.id} plano={p} cargo={cargo} destaque={!!p.selo} />
        ))}
      </div>

      <p className="mx-auto mt-6 max-w-4xl text-center text-base leading-relaxed text-pt-silver">
        Cada plano libera só a mentoria de {cargo.nome}: não é combo com os outros cargos. Parcelamento em até 12x sem juros no cartão.
      </p>

      <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-white/[0.07] bg-black/30 p-6 sm:p-8">
        <p className="font-display text-3xl uppercase tracking-[0.03em] text-white">Nos dois planos você recebe</p>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2">
          {inclusoEmTodos.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed text-white/85">
              <Check className="mt-1 h-5 w-5 shrink-0 text-pt-gold" strokeWidth={3} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-5 border-t border-white/[0.07] pt-4 text-base text-pt-silver">{avisoVideoaulas}</p>
        {fase !== 'encerrada' ? (
          <p className="mt-3 text-base text-pt-silver">
            Na pré-venda a plataforma está em construção e melhorias e fica completa em {preVenda.inicioCompleto}.{' '}
            <a href="#cronograma" className="text-pt-gold-light underline underline-offset-4">
              Ver o cronograma
            </a>
          </p>
        ) : null}
      </div>
    </Secao>
  );
}

/* ---------- Raio-X da carreira ---------- */

export function RaioX({ cargo }: { cargo: Cargo }) {
  const c = cargo.carreira;
  const b = beneficios;
  const total = c.vencimentoInicial + b.totalMensal;

  const linhas = [
    { rotulo: 'Vencimento inicial (bruto)', valor: formatarBRL(c.vencimentoInicial) },
    { rotulo: 'Vale-alimentação (valor máximo)', valor: `+ ${formatarBRL(b.valeAlimentacao)}` },
    { rotulo: 'Fardamento (média por mês)', valor: `+ ${formatarBRL(b.fardamentoMensal)}` },
  ];

  const cards = [
    {
      titulo: 'Vale-alimentação',
      valor: `até ${formatarBRL(b.valeAlimentacao)}/mês`,
      texto: 'Varia com os dias trabalhados e o cumprimento de metas.',
    },
    {
      titulo: 'Auxílio-fardamento',
      valor: `${formatarBRL(b.fardamentoAnual)}/ano`,
      texto: `Depositado em ${b.fardamentoParcelas} vezes de ${formatarBRL(b.fardamentoParcela)} ao longo do ano.`,
    },
    ...(c.teto
      ? [{ titulo: 'Topo da carreira', valor: `até ${formatarBRL(c.teto)}`, texto: 'Valor bruto no último nível, alcançado com as progressões.' }]
      : []),
    ...b.outros.map((o) => ({ titulo: o.titulo, valor: '', texto: o.texto })),
  ];

  return (
    <Secao id="carreira">
      <p className="text-center text-sm font-bold text-pt-gold-light">Raio-X da carreira</p>
      <Titulo branco="O que a aprovação" dourado="coloca na sua conta" className="mt-3 text-6xl sm:text-7xl" />
      <Lead>{raioXIntro(cargo.nome, formatarNumero(cargo.vagas))}</Lead>

      <div className="mx-auto mt-14 grid max-w-5xl items-stretch gap-4 lg:grid-cols-[1.25fr_1fr]">
        {/* Simulação do contracheque */}
        <div className="pt-card-quiet rounded-2xl p-6 sm:p-8">
          <p className="font-display text-2xl uppercase tracking-[0.03em] text-white">Simulação do contracheque</p>
          <dl className="mt-5 divide-y divide-white/[0.07]">
            {linhas.map((l) => (
              <div key={l.rotulo} className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="text-base text-pt-silver">{l.rotulo}</dt>
                <dd className="font-display text-3xl leading-none text-white">{l.valor}</dd>
              </div>
            ))}
            <div className="flex items-baseline justify-between gap-4 py-3.5">
              <dt className="text-base font-semibold text-pt-gold-light">Benefícios no mês</dt>
              <dd className="pt-gold font-display text-3xl leading-none">+ {formatarBRL(b.totalMensal)}</dd>
            </div>
          </dl>
          <p className="mt-4 text-sm leading-relaxed text-pt-muted">{c.vencimentoNota}. O fardamento cai em {b.fardamentoParcelas} depósitos por ano; aqui ele aparece dividido por 12 para dar para comparar com o salário.</p>
        </div>

        {/* O valor se ajusta à largura do cartão (container query): R$ 19.438,25 não cabia em 96px na coluna estreita. */}
        <div
          className="pt-card relative flex flex-col justify-center overflow-hidden rounded-2xl p-8 text-center"
          style={{ containerType: 'inline-size' }}
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(139,30,15,0.45),transparent_70%)]" aria-hidden />
          <p className="relative text-base font-semibold text-pt-silver">Pode chegar a</p>
          <p
            className="pt-gold relative mt-2 whitespace-nowrap font-display text-6xl leading-none sm:text-7xl"
            style={{ fontSize: 'min(6rem, 19cqw)' }}
          >
            {formatarBRL(total)}
          </p>
          <p className="relative mt-2 text-base text-white">por mês</p>
          <p className="relative mt-5 text-sm text-pt-muted">+ 13º salário · aposentadoria diferenciada</p>
        </div>
      </div>

      <ul className="mx-auto mt-4 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <li key={card.titulo} className="pt-card rounded-2xl p-6">
            <p className="flex items-center gap-2 text-base font-semibold text-white">
              <ShieldCheck className="h-5 w-5 shrink-0 text-pt-gold" aria-hidden />
              {card.titulo}
            </p>
            {card.valor ? <p className="pt-gold mt-2 font-display text-4xl leading-none">{card.valor}</p> : null}
            <p className="mt-2 text-base leading-relaxed text-pt-muted">{card.texto}</p>
          </li>
        ))}
      </ul>

      <div className="mt-12 flex justify-center">
        <Cta>Quero essa vaga</Cta>
      </div>
    </Secao>
  );
}

/* ---------- Transparência ---------- */

export function Transparencia() {
  return (
    <div className="px-5 sm:px-8">
      <div className="mx-auto flex max-w-4xl flex-col gap-3 rounded-2xl border border-dashed border-white/15 p-6 text-base leading-relaxed text-pt-muted sm:flex-row sm:items-start sm:gap-5">
        <FileText className="h-6 w-6 shrink-0 text-pt-gold" aria-hidden />
        <div className="space-y-2">
          <p>
            <span className="font-semibold text-white">Sem letra miúda.</span> O parcelamento é feito no cartão e
            não é uma assinatura: não existe cobrança mensal recorrente nem renovação automática.
          </p>
          <p>
            Valores de remuneração e benefícios são referências públicas da carreira e podem mudar com o novo
            edital. Ao comprar, você concorda com os{' '}
            {site.links.termosDeUso ? (
              <a href={site.links.termosDeUso} className="text-pt-gold-light underline underline-offset-4">
                Termos de Uso
              </a>
            ) : (
              <span className="text-white/80">Termos de Uso</span>
            )}
            .
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- O que é + diferenciais ---------- */

const icones = {
  calendar: CalendarClock,
  book: BookOpen,
  play: PlayCircle,
  sparkles: Sparkles,
  target: Target,
  chart: BarChart3,
  list: ListChecks,
  message: MessageCircle,
} as const;

export function Diferenciais() {
  return (
    <Secao id="recursos" alternada>
      <Titulo branco="Seis frentes" dourado="trabalhando por você" className="text-6xl sm:text-7xl" />
      <Lead>{oQueE.intro}</Lead>
      <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {diferenciais.map((d) => {
          const Icone = icones[d.icone as keyof typeof icones];
          return (
            <article key={d.titulo} className="pt-card-quiet rounded-2xl p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-pt-gold/40 bg-pt-gold/[0.07]">
                <Icone className="h-6 w-6 text-pt-gold-light" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-3xl uppercase leading-tight tracking-[0.02em] text-white">{d.titulo}</h3>
              <p className="mt-2 text-base leading-relaxed text-pt-muted">{d.texto}</p>
            </article>
          );
        })}
      </div>
      <div className="mt-12 flex justify-center">
        <Cta>Quero ter tudo isso</Cta>
      </div>
    </Secao>
  );
}

/* ---------- Para quem é + objeções ---------- */

export function ParaQuem() {
  return (
    <Secao alternada>
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <Titulo branco="Você se reconhece" dourado="em algum destes?" align="left" className="text-6xl sm:text-7xl" />
          <ul className="mt-8 space-y-1">
            {publico.map((p, i) => (
              <li key={p} className="flex gap-4 border-b border-white/[0.06] py-3.5 text-lg text-white/90">
                <span className="pt-gold w-8 shrink-0 font-display text-2xl leading-7">{n2(i)}</span>
                {p}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-8">
          {objecoes.map((o) => (
            <div key={o.pergunta}>
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-[#262626] px-5 py-3 text-base font-semibold text-white">
                “{o.pergunta}”
              </p>
              <div className="pt-card mt-3 max-w-[94%] rounded-2xl rounded-bl-sm px-6 py-5">
                <p className="font-display text-2xl uppercase tracking-[0.02em] text-pt-gold-light">{o.titulo}</p>
                <p className="mt-1 text-base leading-relaxed text-white/85">{o.resposta}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-14 flex justify-center">
        <Cta>Esse sou eu</Cta>
      </div>
    </Secao>
  );
}

/* ---------- Rotina ---------- */

export function Rotina() {
  return (
    <Secao>
      <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <Titulo branco={rotina.titulo} dourado={rotina.tituloDourado} align="left" className="text-6xl sm:text-7xl" />
          <div className="mt-7 space-y-5 text-lg leading-relaxed text-pt-silver">
            {rotina.narrativa.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <ol className="space-y-3">
          {rotina.passos.map((p, i) => (
            <li key={p.titulo} className="pt-card flex items-start gap-5 rounded-2xl p-6">
              <span className="pt-gold font-display text-6xl leading-[0.8]">{n2(i)}</span>
              <div>
                <p className="font-display text-3xl uppercase tracking-[0.02em] text-white">{p.titulo}</p>
                <p className="mt-1 text-base text-pt-muted">{p.texto}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-12 flex justify-center">
        <a href="#plataforma" className="pt-btn-ghost text-base">
          Ver a plataforma <ArrowDown className="h-5 w-5" aria-hidden />
        </a>
      </div>
    </Secao>
  );
}

/* ---------- Resumo ---------- */

export function Resumo({ cargo }: { cargo: Cargo }) {
  return (
    <div className="px-5 py-6 sm:px-8">
      <div className="pt-card mx-auto max-w-4xl rounded-2xl p-8 text-center sm:p-12">
        <Titulo branco="Um painel, um plano," dourado="uma meta: a sua vaga" className="text-5xl sm:text-6xl" />
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pt-silver">{resumo(cargo.nome)}</p>
        <div className="mt-8 flex justify-center">
          <Cta>Ver os planos</Cta>
        </div>
      </div>
    </div>
  );
}

/* ---------- Manifesto + método + garantia ---------- */

export function Metodo() {
  return (
    <Secao id="metodo">
      <div className="mx-auto max-w-3xl text-center">
        <Titulo branco={manifesto.titulo} dourado={manifesto.tituloDourado} className="text-6xl sm:text-7xl" />
        <p className="mt-6 text-lg leading-relaxed text-pt-silver">{manifesto.texto}</p>
      </div>
      <ol className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-3">
        {metodo.map((m, i) => (
          <li key={m.titulo} className="pt-card rounded-2xl p-7">
            <span className="pt-gold font-display text-6xl leading-none">{n2(i)}</span>
            <p className="mt-3 font-display text-3xl uppercase tracking-[0.02em] text-white">{m.titulo}</p>
            <p className="mt-2 text-base leading-relaxed text-pt-muted">{m.texto}</p>
          </li>
        ))}
      </ol>
      <div className="mt-12 flex justify-center">
        <Cta>Quero estudar assim</Cta>
      </div>
    </Secao>
  );
}

export function Garantia() {
  return (
    <Secao alternada>
      <div className="pt-card relative mx-auto grid max-w-5xl items-center gap-8 overflow-hidden rounded-3xl p-8 sm:p-12 md:grid-cols-[auto_1fr]">
        <div className="pointer-events-none absolute -left-16 -top-16 h-64 w-64 rounded-full bg-pt-red/30 blur-3xl" aria-hidden />
        <div className="relative text-center md:text-left">
          <p className="pt-gold font-display text-[9rem] leading-[0.8]">7</p>
          <p className="font-display text-4xl uppercase leading-none tracking-[0.02em] text-white">dias de garantia</p>
        </div>
        <div className="relative">
          <p className="font-display text-3xl uppercase tracking-[0.02em] text-pt-gold-light">Teste na prática, sem risco</p>
          <p className="mt-3 text-lg leading-relaxed text-pt-silver">
            Entre, resolva as primeiras questões, leia os comentários e fale com o mentor. Se perceber que não
            é para você, peça o reembolso pela Hotmart em até 7 dias da compra, sem precisar justificar.
          </p>
        </div>
      </div>
    </Secao>
  );
}

/* ---------- Material ---------- */

export function Material({ cargo }: { cargo: Cargo }) {
  return (
    <Secao id="material" alternada>
      <Titulo branco="O arsenal" dourado="da sua preparação" className="text-6xl sm:text-7xl" />
      <Lead>Tudo o que você precisa para a prova de {cargo.nome}, organizado por disciplina e pelos tópicos do edital.</Lead>
      {faseDaPreVenda() !== 'encerrada' ? (
        <p className="mt-4 text-center text-base font-semibold text-pt-gold-light">
          Na pré-venda a plataforma está em construção e melhorias e fica completa em {preVenda.inicioCompleto}, com revisão contínua conforme a legislação.
        </p>
      ) : null}

      <div className="mx-auto mt-14 grid max-w-5xl gap-10 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="font-display text-3xl uppercase tracking-[0.02em] text-white">Formatos</p>
          <ul className="mt-5 space-y-3">
            {formatosMaterial.map((f) => (
              <li key={f} className="flex gap-3 text-lg text-white/90">
                <Check className="mt-1 h-5 w-5 shrink-0 text-pt-gold" strokeWidth={3} aria-hidden />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-display text-3xl uppercase tracking-[0.02em] text-white">
            Disciplinas
            {!cargo.materiasConfirmadas ? <SeloPendente>prévia · atualiza com o edital</SeloPendente> : null}
          </p>
          <ol className="mt-5 grid gap-2 sm:grid-cols-2">
            {cargo.materias.map((m, i) => (
              <li key={m} className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-black/30 px-4 py-3 text-base text-white/90">
                <span className="pt-gold w-7 shrink-0 font-display text-2xl leading-none">{n2(i)}</span>
                {m}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <div className="mt-12 flex justify-center">
        <Cta>Quero esse material</Cta>
      </div>
    </Secao>
  );
}

/* ---------- Etapas do concurso ---------- */

export function Etapas({ cargo }: { cargo: Cargo }) {
  if (!cargo.etapas.length) return null;
  return (
    <Secao alternada className="border-t border-white/[0.06]">
      <Titulo branco="Cada fase" dourado="tem estratégia" className="text-6xl sm:text-7xl" />
      <Lead>A prova objetiva é só o começo. Você recebe orientação para cada fase do concurso de {cargo.nome}.</Lead>
      <ol className="mx-auto mt-14 max-w-3xl space-y-3">
        {cargo.etapas.map((e, i) => (
          <li key={e.titulo} className="pt-card-quiet flex items-start gap-5 rounded-2xl p-6">
            <span className="pt-gold w-10 shrink-0 font-display text-5xl leading-[0.85]">{n2(i)}</span>
            <div>
              <p className="font-display text-3xl uppercase tracking-[0.02em] text-white">{e.titulo}</p>
              <p className="mt-1 text-base text-pt-muted">{e.texto}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-pt-muted">
        Fases conforme o último edital. O novo pode trazer mudanças, e a orientação acompanha.
      </p>
    </Secao>
  );
}

/* ---------- Objeções extras ---------- */

export function Duvidas({ cargo }: { cargo: Cargo }) {
  return (
    <Secao>
      <Titulo branco="Três dúvidas" dourado="antes de começar" className="text-6xl sm:text-7xl" />
      <div className="mx-auto mt-14 grid max-w-6xl gap-4 lg:grid-cols-3">
        {objecoesExtras.map((o) => (
          <article key={o.pergunta} className="pt-card flex flex-col rounded-2xl p-7">
            <p className="font-display text-4xl uppercase leading-none tracking-[0.02em] text-white">{o.pergunta}</p>
            {o.contagem ? (
              <p className="mt-4 rounded-xl border border-pt-red/50 bg-pt-red-deep/30 px-4 py-3 text-base text-white">
                Faltam{' '}
                <DiasAteEdital data={site.concurso.previsaoEdital} className="pt-gold font-display text-3xl leading-none" /> para
                o edital previsto ({site.concurso.previsaoEditalExibicao}).
              </p>
            ) : null}
            <p className="mt-4 flex-1 text-base leading-relaxed text-pt-silver">{o.resposta}</p>
            <a
              href={o.href ?? whatsappUrl(`Olá! ${o.pergunta} Quero saber mais sobre a mentoria para ${cargo.nome} PCMG.`)}
              {...(o.href ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
              className="pt-btn-ghost mt-6 w-full text-base"
            >
              {o.cta} <ArrowUpRight className="h-5 w-5" aria-hidden />
            </a>
          </article>
        ))}
      </div>
    </Secao>
  );
}

/* ---------- Qualificação ---------- */

export function Qualificacao() {
  return (
    <Secao alternada>
      <Titulo branco="Combina" dourado="com você?" className="text-6xl sm:text-7xl" />
      <div className="mx-auto mt-14 grid max-w-5xl gap-4 md:grid-cols-2">
        <div className="pt-card-quiet rounded-2xl p-7">
          <p className="font-display text-3xl uppercase tracking-[0.02em] text-[#e0a59c]">Vai se frustrar se…</p>
          <ul className="mt-5 space-y-3">
            {naoEPraVoce.map((t) => (
              <li key={t} className="flex gap-3 text-base text-pt-silver">
                <X className="mt-0.5 h-5 w-5 shrink-0 text-[#c0503f]" strokeWidth={3} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="pt-card rounded-2xl p-7">
          <p className="pt-gold font-display text-3xl uppercase tracking-[0.02em]">Vai render se…</p>
          <ul className="mt-5 space-y-3">
            {ePraVoce.map((t) => (
              <li key={t} className="flex gap-3 text-base text-white/90">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-pt-gold" strokeWidth={3} aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mt-12 flex justify-center">
        <Cta>Estou pronto</Cta>
      </div>
    </Secao>
  );
}

/* ---------- FAQ ---------- */

export function Faq({ cargo }: { cargo: Cargo }) {
  return (
    <ListaFaq
      itens={[...faqPreVenda(faseDaPreVenda()), ...faqCortesia, ...faq(cargo.nome, site.concurso.previsaoEditalExibicao)]}
    />
  );
}

function ItemDaLista({ pergunta, resposta }: { pergunta: string; resposta: string }) {
  return (
    <details className="pt-faq group">
      <summary className="pt-focus flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-left text-lg font-semibold text-white">
        {pergunta}
        <Plus className="pt-faq-icon h-6 w-6 shrink-0 text-pt-gold transition-transform duration-200" aria-hidden />
      </summary>
      <p className="pb-6 pr-10 text-base leading-relaxed text-pt-silver">{resposta}</p>
    </details>
  );
}

export function ListaFaq({
  itens,
  alternada = true,
}: {
  itens: ItemFaq[];
  alternada?: boolean;
}) {
  return (
    <Secao id="faq" alternada={alternada}>
      <Titulo branco="Perguntas" dourado="frequentes" className="text-6xl sm:text-7xl" />
      <div className="mx-auto mt-12 max-w-3xl divide-y divide-white/[0.07] border-y border-white/[0.07]">
        {itens.map((f) =>
          f.cortesia ? (
            <SoNaCortesia
              key={f.pergunta}
              depois={f.cortesia.depois ? <ItemDaLista pergunta={f.pergunta} resposta={f.cortesia.depois} /> : null}
            >
              <ItemDaLista pergunta={f.pergunta} resposta={f.resposta} />
            </SoNaCortesia>
          ) : (
            <ItemDaLista key={f.pergunta} pergunta={f.pergunta} resposta={f.resposta} />
          ),
        )}
      </div>
    </Secao>
  );
}

export function ChamadaFinal({ cargo }: { cargo: Cargo }) {
  return (
    <section className="relative overflow-hidden px-5 py-28 sm:px-8">
      <div className="pt-glow pointer-events-none absolute inset-0 rotate-180" aria-hidden />
      <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
        <Titulo branco="A prova não espera." dourado="O seu plano começa hoje." className="text-6xl sm:text-7xl" />
        <p className="mt-6 max-w-xl text-lg text-pt-silver">
          {formatarNumero(cargo.vagas)} vagas de {cargo.nome}. Edital previsto para {site.concurso.previsaoEditalExibicao}. Cada semana
          de estudo agora é uma semana a menos de correria depois.
        </p>
        <div className="mt-10">
          <Cta />
        </div>
      </div>
    </section>
  );
}
