'use client';

import { evento } from './rastreio';

// Botão de compra: abre o checkout da Hotmart e avisa o Meta (InitiateCheckout) se o visitante aceitou os cookies.
// A compra em si (Purchase) é medida pela Hotmart, que tem o pixel configurado em cada produto.

export default function LinkCompra({
  href,
  className,
  children,
  dadosEvento,
}: {
  href: string;
  className: string;
  children: React.ReactNode;
  /** Parâmetros do evento. Sem isto (link de reserva do WhatsApp), nada é enviado. */
  dadosEvento?: Record<string, unknown>;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={dadosEvento ? () => evento('InitiateCheckout', dadosEvento) : undefined}
    >
      {children}
    </a>
  );
}
