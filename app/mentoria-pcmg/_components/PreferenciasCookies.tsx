'use client';

import { revogarConsentimento } from './rastreio';

/** Link do rodapé para refazer a escolha de cookies (apaga a escolha, os cookies de medição e recarrega). */
export default function PreferenciasCookies() {
  return (
    <button
      type="button"
      onClick={revogarConsentimento}
      className="pt-focus rounded text-pt-silver underline-offset-4 hover:text-white hover:underline"
    >
      Preferências de cookies
    </button>
  );
}
