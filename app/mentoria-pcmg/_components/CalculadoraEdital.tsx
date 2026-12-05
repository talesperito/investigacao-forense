'use client';

import { useId, useState, useSyncExternalStore } from 'react';

// Calculadora "quanto tempo você tem até o edital". Só faz conta com a data prevista
// e as horas informadas; não promete resultado.

const nada = () => () => {};

function diasAte(isoData: string) {
  const alvo = new Date(`${isoData}T00:00:00-03:00`).getTime();
  return Math.max(Math.ceil((alvo - Date.now()) / 86_400_000), 0);
}

const fmtHoras = (h: number) => `${Math.round(h).toLocaleString('pt-BR')} h`;

// Número grande em Bebas com a unidade em fonte normal (a Bebas não tem minúsculas).
function Horas({ valor }: { valor: number | null }) {
  if (valor === null) return <>—</>;
  return (
    <>
      {Math.round(valor).toLocaleString('pt-BR')}
      <span className="ml-1.5 font-sans text-[0.32em] font-semibold tracking-normal">horas</span>
    </>
  );
}

export default function CalculadoraEdital({
  dataEdital,
  dataEditalExibicao,
  disciplinas,
}: {
  dataEdital: string;
  dataEditalExibicao: string;
  disciplinas: number;
}) {
  const id = useId();
  const [horasDia, setHorasDia] = useState(1.5);
  const [diasSemana, setDiasSemana] = useState(6);
  const dias = useSyncExternalStore(nada, () => diasAte(dataEdital), () => null);

  const horasSemana = horasDia * diasSemana;
  const total = dias === null ? null : (dias / 7) * horasSemana;
  const porDisciplina = total === null ? null : total / disciplinas;
  const horasRotulo = horasDia.toLocaleString('pt-BR', { minimumFractionDigits: horasDia % 1 ? 1 : 0 });

  return (
    <div className="pt-card mx-auto grid max-w-5xl overflow-hidden rounded-2xl lg:grid-cols-[1fr_1.15fr]">
      {/* Entradas */}
      <div className="space-y-8 border-b border-white/[0.07] bg-[#121212] p-6 sm:p-8 lg:border-b-0 lg:border-r">
        <div>
          <label htmlFor={`${id}-horas`} className="flex items-baseline justify-between text-base font-semibold text-white">
            Horas de estudo por dia
            <span className="pt-gold font-display text-4xl leading-none">
              {horasRotulo}
              <span className="ml-1 font-sans text-base font-semibold">h/dia</span>
            </span>
          </label>
          <input
            id={`${id}-horas`}
            type="range"
            min={1}
            max={6}
            step={0.5}
            value={horasDia}
            onChange={(e) => setHorasDia(Number(e.target.value))}
            className="pt-focus mt-4 w-full accent-[#d4af37]"
          />
          <div className="mt-1 flex justify-between text-sm text-pt-muted">
            <span>1h</span>
            <span>6h</span>
          </div>
        </div>

        <fieldset>
          <legend className="text-base font-semibold text-white">Dias de estudo por semana</legend>
          <div className="mt-3 grid grid-cols-3 gap-2">
            {[5, 6, 7].map((d) => (
              <button
                key={d}
                type="button"
                aria-pressed={diasSemana === d}
                onClick={() => setDiasSemana(d)}
                className={`pt-focus rounded-xl border py-3 text-base font-bold transition-colors ${
                  diasSemana === d ? 'border-pt-gold bg-pt-gold text-pt-base' : 'border-white/15 text-pt-silver hover:border-white/35'
                }`}
              >
                {d} dias
              </button>
            ))}
          </div>
        </fieldset>

        <p className="text-sm leading-relaxed text-pt-muted">
          Conta feita até a data prevista do edital ({dataEditalExibicao}). A prova costuma vir semanas depois, então o seu
          tempo real é ainda maior.
        </p>
      </div>

      {/* Resultado */}
      <div className="p-6 sm:p-8" aria-live="polite">
        <p className="text-base text-pt-silver">Até o edital você tem</p>
        <p className="pt-gold mt-1 font-display text-8xl leading-none">
          <Horas valor={total} />
        </p>
        <p className="mt-1 text-base text-white">de estudo{dias !== null ? ` em ${dias.toLocaleString('pt-BR')} dias` : ''}</p>

        <dl className="mt-7 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-white/[0.08] bg-black/30 p-4">
            <dt className="text-sm text-pt-muted">Por disciplina, em média</dt>
            <dd className="mt-1 font-display text-5xl leading-none text-white">
              <Horas valor={porDisciplina} />
            </dd>
            <dd className="mt-1 text-sm text-pt-muted">divididas entre {disciplinas} disciplinas</dd>
          </div>
          <div className="rounded-xl border border-pt-red/50 bg-pt-red-deep/30 p-4">
            <dt className="text-sm text-pt-silver">Cada semana adiada custa</dt>
            <dd className="mt-1 font-display text-5xl leading-none text-white">
              <Horas valor={horasSemana} />
            </dd>
            <dd className="mt-1 text-sm text-pt-muted">que não voltam mais</dd>
          </div>
        </dl>

        <p className="mt-6 text-lg leading-relaxed text-white/90">
          Esperar o edital para começar é abrir mão de{' '}
          <span className="font-semibold text-pt-gold-light">{total === null ? 'todas essas horas' : fmtHoras(total)}</span>. O Plano
          Tático ajuda a transformar essas horas em questões resolvidas e comentadas.
        </p>
      </div>
    </div>
  );
}
