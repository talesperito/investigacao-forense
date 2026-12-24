import Image from 'next/image';
import { ArrowUpRight, Check, Hammer, Info, Minus, MonitorSmartphone, ShieldCheck, UserRound } from 'lucide-react';
import type { Cargo } from '../_data/cargos';
import { comparativo, emBreve, origem, telasPlataforma, tutorIA } from '../_data/conteudo';
import { site } from '../_data/site';
import CalculadoraEdital from './CalculadoraEdital';
import MiniSimulado from './MiniSimulado';
import { Secao, SeloPendente, Titulo } from './ui';
import VideoTela from './VideoTela';

function Lead({ children }: { children: React.ReactNode }) {
  return <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-relaxed text-pt-silver">{children}</p>;
}

/* ---------- Comparativo ---------- */

export function Comparativo() {
  const { colunas, linhas } = comparativo;
  return (
    <Secao>
      <Titulo branco="Três caminhos" dourado="até a mesma prova" className="text-6xl sm:text-7xl" />
      <Lead>Todo candidato escolhe um deles, mesmo sem perceber. Veja o que muda em cada um.</Lead>

      {/* Tabela no computador */}
      <div className="mx-auto mt-14 hidden max-w-5xl overflow-hidden rounded-2xl border border-white/[0.08] md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              <th scope="col" className="w-[22%] bg-[#121212] p-5">
                <span className="sr-only">Critério</span>
              </th>
              {colunas.map((c, i) => (
                <th
                  key={c}
                  scope="col"
                  className={`p-5 font-display text-2xl uppercase tracking-[0.02em] ${
                    i === 2 ? 'bg-pt-gold/[0.1] text-pt-gold-light' : 'bg-[#121212] text-pt-silver'
                  }`}
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {linhas.map((l) => (
              <tr key={l.criterio} className="border-t border-white/[0.07]">
                <th scope="row" className="bg-[#121212] p-5 text-base font-semibold text-white">
                  {l.criterio}
                </th>
                {l.valores.map((v, i) => (
                  <td
                    key={v}
                    className={`p-5 text-base leading-relaxed ${i === 2 ? 'bg-pt-gold/[0.06] font-semibold text-white' : 'text-pt-muted'}`}
                  >
                    <span className="flex gap-2">
                      {i === 2 ? (
                        <Check className="mt-1 h-4 w-4 shrink-0 text-pt-gold" strokeWidth={3} aria-hidden />
                      ) : (
                        <Minus className="mt-1 h-4 w-4 shrink-0 text-white/25" aria-hidden />
                      )}
                      {v}
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Cartões no celular */}
      <ul className="mt-12 space-y-3 md:hidden">
        {linhas.map((l) => (
          <li key={l.criterio} className="pt-card-quiet rounded-2xl p-5">
            <p className="font-display text-2xl uppercase tracking-[0.02em] text-white">{l.criterio}</p>
            <dl className="mt-3 space-y-2">
              {l.valores.map((v, i) => (
                <div key={v} className={i === 2 ? 'rounded-xl border border-pt-gold/40 bg-pt-gold/[0.07] p-3' : 'px-3'}>
                  <dt className={`text-sm font-semibold ${i === 2 ? 'text-pt-gold-light' : 'text-pt-muted'}`}>{colunas[i]}</dt>
                  <dd className={`text-base ${i === 2 ? 'font-semibold text-white' : 'text-pt-silver'}`}>{v}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>

      <p className="mx-auto mt-5 max-w-3xl text-center text-sm text-pt-muted">
        Comparação geral entre formatos de preparação. Cada cursinho funciona de um jeito.
      </p>
    </Secao>
  );
}

/* ---------- Telas reais da plataforma ---------- */

function MolduraCelular({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative w-full max-w-[300px] rounded-[2.6rem] border border-pt-gold/40 bg-[#050505] p-2.5 shadow-[0_40px_80px_-40px_rgba(139,30,15,0.7)]">
      <div className="relative aspect-[9/17] overflow-hidden rounded-[2rem] bg-[#0f0f0f]">{children}</div>
      <span className="absolute left-1/2 top-4 h-1.5 w-16 -translate-x-1/2 rounded-full bg-black/80" aria-hidden />
    </div>
  );
}

function DestaqueTutor() {
  return (
    <div className="pt-card mx-auto mt-16 grid max-w-4xl items-center gap-10 rounded-2xl p-6 sm:p-10 md:grid-cols-[300px_1fr] md:gap-12">
      <div className="flex justify-center">
        <MolduraCelular>
          <VideoTela src={tutorIA.video} capa={tutorIA.capa} alt={tutorIA.alt} />
        </MolduraCelular>
      </div>
      <div>
        <p className="inline-block rounded-full bg-pt-gold px-4 py-1.5 text-sm font-extrabold text-pt-base">{tutorIA.selo}</p>
        <Titulo as="h3" branco={tutorIA.titulo} dourado={tutorIA.tituloDourado} align="left" className="mt-4 text-5xl sm:text-6xl" />
        <p className="mt-5 text-lg leading-relaxed text-pt-silver">{tutorIA.texto}</p>
        <ul className="mt-6 space-y-3">
          {tutorIA.itens.map((item) => (
            <li key={item} className="flex gap-3 text-base leading-relaxed text-white/90">
              <Check className="mt-1 h-5 w-5 shrink-0 text-pt-gold" strokeWidth={3} aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 border-t border-white/[0.07] pt-4 text-sm leading-relaxed text-pt-muted">{tutorIA.observacao}</p>
      </div>
    </div>
  );
}

export function Plataforma() {
  return (
    <Secao id="plataforma" alternada>
      <p className="text-center text-sm font-bold text-pt-gold-light">A plataforma por dentro</p>
      <Titulo branco="Onde o seu treino" dourado="acontece" className="mt-3 text-6xl sm:text-7xl" />
      <Lead>Telas reais da área do aluno. Você entra, continua de onde parou e acompanha a própria evolução.</Lead>

      <ul className="mx-auto mt-14 grid max-w-4xl gap-10 sm:grid-cols-2">
        {telasPlataforma.map((t) => (
          <li key={t.titulo}>
            <figure className="flex flex-col items-center text-center">
              {/* Moldura de celular: as capturas são mobile e mostram a página inteira; aparece o topo. */}
              <MolduraCelular>
                {t.src ? (
                  <Image
                    src={t.src}
                    alt={`${t.titulo} da área do aluno do Plano Tático`}
                    fill
                    sizes="300px"
                    className="object-cover object-top"
                  />
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 px-6 text-pt-muted">
                    <MonitorSmartphone className="h-12 w-12 text-pt-gold/50" strokeWidth={1.25} aria-hidden />
                    <p className="text-base">Tela em breve</p>
                  </div>
                )}
              </MolduraCelular>
              <figcaption className="mt-6 max-w-sm">
                <p className="font-display text-3xl uppercase tracking-[0.02em] text-white">{t.titulo}</p>
                <p className="mt-1 text-base leading-relaxed text-pt-muted">{t.texto}</p>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <DestaqueTutor />

      <p className="mx-auto mt-8 max-w-2xl text-center text-sm text-pt-muted">
        Capturas da área do aluno com dados de demonstração. O visual da plataforma é próprio e pode receber ajustes.
      </p>
    </Secao>
  );
}

/* ---------- Em desenvolvimento ---------- */

export function EmBreve() {
  return (
    <Secao>
      <p className="text-center text-sm font-bold text-pt-gold-light">Em desenvolvimento</p>
      <Titulo branco="O que está" dourado="sendo construído" className="mt-3 text-6xl sm:text-7xl" />
      <div className="mx-auto mt-10 flex max-w-3xl gap-3 rounded-2xl border border-pt-red/50 bg-pt-red-deep/25 p-5 text-base leading-relaxed text-white/90">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-pt-gold-light" aria-hidden />
        <p>{emBreve.aviso}</p>
      </div>
      <ul className="mx-auto mt-8 grid max-w-3xl gap-3 sm:grid-cols-2">
        {emBreve.itens.map((i) => (
          <li key={i.titulo} className="rounded-2xl border border-dashed border-white/15 p-6">
            <p className="inline-flex items-center gap-2 font-display text-2xl uppercase tracking-[0.02em] text-white/85">
              <Hammer className="h-5 w-5 text-pt-gold/70" aria-hidden />
              {i.titulo}
            </p>
            <p className="mt-2 text-base leading-relaxed text-pt-muted">{i.texto}</p>
          </li>
        ))}
      </ul>
    </Secao>
  );
}

/* ---------- Mini simulado ---------- */

export function SimuladoGratis({ alternada = false }: { alternada?: boolean }) {
  return (
    <Secao id="simulado" alternada={alternada}>
      <p className="text-center text-sm font-bold text-pt-gold-light">Teste grátis · 4 questões</p>
      <Titulo branco="Responda e veja" dourado="a correção na hora" className="mt-3 text-6xl sm:text-7xl" />
      <Lead>
        Marque uma alternativa em cada questão. Em vez de só dizer se você acertou, a correção explica o raciocínio por trás
        do erro. É assim em todas as questões da plataforma.
      </Lead>
      <div className="mt-12">
        <MiniSimulado />
      </div>
    </Secao>
  );
}

/* ---------- Calculadora ---------- */

export function Calculadora({ cargo }: { cargo: Cargo }) {
  return (
    <Secao id="calculadora" alternada>
      <p className="text-center text-sm font-bold text-pt-gold-light">Calculadora</p>
      <Titulo branco="Quanto tempo você tem" dourado="até o edital?" className="mt-3 text-6xl sm:text-7xl" />
      <Lead>Ajuste a sua rotina e veja quantas horas de estudo cabem até a data prevista do edital de {cargo.nome}.</Lead>
      <div className="mt-12">
        <CalculadoraEdital
          dataEdital={site.concurso.previsaoEdital}
          dataEditalExibicao={site.concurso.previsaoEditalExibicao}
          disciplinas={cargo.materias.length}
        />
      </div>
    </Secao>
  );
}

/* ---------- Mentor com autoridade ---------- */

export function Mentor({ cta = { href: '#planos', texto: 'Quero ser orientado por quem vive a área' } }: { cta?: { href: string; texto: string } }) {
  const m = site.mentor;
  const credenciais = m.credenciais.length
    ? m.credenciais
    : [
        { valor: '', rotulo: 'Atuação na área' },
        { valor: '', rotulo: 'Formação' },
        { valor: '', rotulo: 'Experiência com concursos' },
      ];

  const bio = m.bio.length ? m.bio : origem.map((texto) => ({ titulo: '', texto }));

  return (
    <Secao id="mentor">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1.15fr] md:gap-12">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-2xl border border-pt-gold/35 bg-[radial-gradient(ellipse_at_50%_100%,rgba(139,30,15,0.45),#121212_70%)] md:max-w-none">
          {m.foto ? (
            <Image
              src={m.foto}
              alt={m.fotoAlt || m.nome || 'Mentor do Plano Tático'}
              fill
              sizes="(min-width: 1152px) 520px, (min-width: 768px) 45vw, 384px"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-pt-muted">
              <UserRound className="h-20 w-20 text-pt-gold/50" strokeWidth={1} aria-hidden />
              <p className="text-base">Foto do mentor em breve</p>
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-bold text-pt-gold-light">Quem conduz a mentoria</p>
          <Titulo branco="Quem ensina" dourado="vive a área" align="left" className="mt-3 text-6xl sm:text-7xl" />
          <p className="mt-6 font-display text-4xl uppercase tracking-[0.02em] text-white">
            {m.nome || 'Nome do mentor'}
            {!m.nome ? <SeloPendente>em breve</SeloPendente> : null}
          </p>
          {m.cargo ? <p className="mt-1 text-lg text-pt-gold-light">{m.cargo}</p> : null}

          {m.destaque ? (
            <div className="relative mt-6 flex items-center gap-5 overflow-hidden rounded-2xl border border-pt-gold/55 bg-gradient-to-br from-pt-red-deep/50 via-[#161107] to-[#121212] p-5 sm:p-6">
              <p className="pt-gold shrink-0 font-display text-[5.5rem] leading-[0.8] sm:text-8xl">{m.destaque.numero}</p>
              <div>
                <p className="font-display text-2xl uppercase leading-tight tracking-[0.02em] text-white sm:text-3xl">
                  {m.destaque.linha}
                </p>
                <p className="mt-1 text-base leading-relaxed text-pt-silver">{m.destaque.texto}</p>
              </div>
            </div>
          ) : null}

          <ul className="mt-4 grid grid-cols-2 gap-3">
            {credenciais.map((c) => (
              <li key={c.rotulo} className={`rounded-xl p-4 ${c.valor ? 'pt-card' : 'border border-dashed border-white/15'}`}>
                <p className={`font-display text-3xl leading-none ${c.valor ? 'pt-gold' : 'text-white/30'}`}>{c.valor || '—'}</p>
                <p className="mt-1 text-sm text-pt-muted">{c.rotulo}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Trajetória em largura total: as três frentes lado a lado no computador */}
      <div className="mt-12 grid gap-8 border-t border-white/[0.08] pt-10 md:grid-cols-3 md:gap-10">
        {bio.map((b) => (
          <div key={b.texto}>
            {b.titulo ? <p className="font-display text-3xl uppercase tracking-[0.02em] text-pt-gold-light">{b.titulo}</p> : null}
            <p className="mt-2 text-base leading-relaxed text-pt-silver">{b.texto}</p>
          </div>
        ))}
      </div>
      {!m.destaque ? (
        <p className="mt-8 flex gap-3 rounded-xl border border-pt-gold/30 bg-pt-gold/[0.05] p-4 text-base text-white/90">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-pt-gold" aria-hidden />
          Aprender com quem conhece a rotina da carreira muda o que você estuda: você entende por que cada assunto cai e como
          ele aparece na prática.
        </p>
      ) : null}

      <div className="mt-10 flex justify-center">
        <a href={cta.href} className="pt-btn text-lg">
          {cta.texto} <ArrowUpRight className="h-5 w-5" aria-hidden />
        </a>
      </div>
    </Secao>
  );
}
