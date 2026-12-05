'use client';

import { useState } from 'react';
import { ArrowUpRight, Check, MessageSquareText, RotateCcw, X } from 'lucide-react';
import { simulado } from '../_data/simulado';

export default function MiniSimulado() {
  const [respostas, setRespostas] = useState<Record<number, string>>({});
  const respondidas = Object.keys(respostas).length;
  const acertos = simulado.filter((q, i) => respostas[i] === q.correta).length;
  const terminou = respondidas === simulado.length;
  const paraRevisar = simulado.filter((q, i) => respostas[i] && respostas[i] !== q.correta).map((q) => q.assunto);

  return (
    <div className="mx-auto max-w-3xl">
      <div className="mb-6 flex items-center justify-between text-base">
        <span className="text-pt-silver">
          {respondidas} de {simulado.length} respondidas
        </span>
        {respondidas > 0 ? (
          <button
            type="button"
            onClick={() => setRespostas({})}
            className="pt-focus inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-semibold text-pt-muted transition-colors hover:text-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Recomeçar
          </button>
        ) : null}
      </div>

      <ol className="space-y-5">
        {simulado.map((q, i) => {
          const marcada = respostas[i];
          const alt = q.alternativas.find((a) => a.letra === marcada);
          const acertou = marcada === q.correta;
          return (
            <li key={q.enunciado} className="pt-card-quiet rounded-2xl p-6 sm:p-7">
              <p className="text-sm font-bold text-pt-gold-light">
                Questão {i + 1} · {q.disciplina}
              </p>
              <p className="mt-2 text-lg font-semibold leading-relaxed text-white">{q.enunciado}</p>

              <fieldset className="mt-4 space-y-2" disabled={!!marcada}>
                <legend className="sr-only">Alternativas da questão {i + 1}</legend>
                {q.alternativas.map((a) => {
                  const escolhida = marcada === a.letra;
                  const certa = !!marcada && a.letra === q.correta;
                  const estado = certa
                    ? 'border-pt-gold bg-pt-gold/[0.08]'
                    : escolhida
                      ? 'border-[#c0503f] bg-[#8b1e0f]/20'
                      : 'border-white/[0.08] bg-black/30 enabled:hover:border-white/25';
                  return (
                    <button
                      key={a.letra}
                      type="button"
                      onClick={() => setRespostas((r) => ({ ...r, [i]: a.letra }))}
                      aria-pressed={escolhida}
                      className={`pt-focus flex w-full items-start gap-3 rounded-xl border px-4 py-3 text-left text-base transition-colors disabled:cursor-default ${estado}`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md border text-sm font-bold ${
                          certa ? 'border-pt-gold bg-pt-gold text-pt-base' : escolhida ? 'border-[#c0503f] bg-[#c0503f] text-white' : 'border-white/25 text-pt-silver'
                        }`}
                      >
                        {certa ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden /> : escolhida ? <X className="h-4 w-4" strokeWidth={3} aria-hidden /> : a.letra}
                      </span>
                      <span className="text-white/90">{a.texto}</span>
                    </button>
                  );
                })}
              </fieldset>

              {alt ? (
                <div
                  role="status"
                  className={`mt-4 rounded-xl border p-4 ${acertou ? 'border-pt-gold/40 bg-pt-gold/[0.05]' : 'border-pt-gold/35 bg-gradient-to-b from-[#1d1a12] to-[#141414]'}`}
                >
                  <p className="mb-1 inline-flex items-center gap-2 text-sm font-bold text-pt-gold-light">
                    <MessageSquareText className="h-4 w-4" aria-hidden />
                    {acertou ? 'Você acertou' : `Por que a ${marcada} está errada`}
                  </p>
                  <p className="text-base leading-relaxed text-white/85">{alt.explicacao}</p>
                  {!acertou ? (
                    <p className="mt-2 text-base leading-relaxed text-white/85">
                      <span className="font-semibold text-pt-gold-light">Gabarito {q.correta}: </span>
                      {q.alternativas.find((a) => a.letra === q.correta)?.explicacao}
                    </p>
                  ) : null}
                </div>
              ) : null}
            </li>
          );
        })}
      </ol>

      {terminou ? (
        <div className="pt-card mt-8 rounded-2xl p-7 text-center" role="status">
          <p className="text-base text-pt-silver">Resultado</p>
          <p className="pt-gold font-display text-7xl leading-none">
            {acertos}/{simulado.length}
          </p>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-white/90">
            {paraRevisar.length
              ? `Na plataforma, ${paraRevisar.join(', ')} apareceria${paraRevisar.length > 1 ? 'm' : ''} como ponto fraco no seu desempenho por disciplina.`
              : 'Gabaritou. Na plataforma, o seu desempenho por disciplina mostraria esse resultado.'}{' '}
            E todas as questões vêm com esse comentário em cada alternativa.
          </p>
          <a href="#planos" className="pt-btn mt-6 text-lg">
            Quero treinar assim <ArrowUpRight className="h-5 w-5" aria-hidden />
          </a>
        </div>
      ) : null}
    </div>
  );
}
