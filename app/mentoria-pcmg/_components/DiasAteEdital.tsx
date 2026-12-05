'use client';

import { useSyncExternalStore } from 'react';

// Dias até a data prevista do edital, calculados no navegador
// (a página é estática; calcular no build deixaria o número velho).

const nada = () => () => {};

function diasAte(isoData: string) {
  const alvo = new Date(`${isoData}T00:00:00-03:00`).getTime();
  const dias = Math.ceil((alvo - Date.now()) / 86_400_000);
  return Math.max(dias, 0);
}

export default function DiasAteEdital({
  data,
  className = '',
  sufixo = true,
}: {
  data: string;
  className?: string;
  sufixo?: boolean;
}) {
  const dias = useSyncExternalStore(nada, () => diasAte(data), () => null);
  if (dias === null) return null;
  return (
    <span className={className}>
      {dias.toLocaleString('pt-BR')}
      {sufixo ? (dias === 1 ? ' dia' : ' dias') : null}
    </span>
  );
}
