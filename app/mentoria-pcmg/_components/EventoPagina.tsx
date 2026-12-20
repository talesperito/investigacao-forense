'use client';

import { useEffect } from 'react';
import { evento } from './rastreio';

/** Dispara um evento do Meta quando a página abre (só com consentimento). Não desenha nada. */
export default function EventoPagina({ nome, params }: { nome: string; params?: Record<string, unknown> }) {
  useEffect(() => {
    evento(nome, params);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- dispara uma vez por abertura de página
  }, []);
  return null;
}
