'use client';

import { useSyncExternalStore } from 'react';

// Mostra `children` até o prazo e `depois` a partir dele, conferindo o relógio no navegador.
// A página é estática (revalidada de hora em hora): o primeiro visitante depois do prazo ainda pode
// receber o HTML antigo em cache. Só use quando o servidor já decidiu que o prazo não passou.

const MAIOR_ESPERA = 2_147_483_647; // limite do setTimeout

export default function TrocaNoPrazo({
  prazo,
  children,
  depois = null,
}: {
  /** Primeiro instante FORA do prazo (ISO com fuso). */
  prazo: string;
  children: React.ReactNode;
  depois?: React.ReactNode;
}) {
  const fim = Date.parse(prazo);
  const dentro = useSyncExternalStore(
    // Aba deixada aberta: troca na hora em que o prazo vence.
    (avisar) => {
      const falta = fim - Date.now();
      const timer = falta > 0 ? setTimeout(avisar, Math.min(falta, MAIOR_ESPERA)) : undefined;
      return () => clearTimeout(timer);
    },
    () => Date.now() < fim,
    () => true,
  );
  return <>{dentro ? children : depois}</>;
}
