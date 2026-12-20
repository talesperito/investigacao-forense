// Consentimento e envio de eventos de medição da LP do Plano Tático.
// Nada aqui carrega sozinho: os scripts do Meta Pixel e do Google Tag Manager só entram na página
// depois do "Aceitar" (ver Rastreamento.tsx). Sem aceite, `evento()` não faz nada.

export const CHAVE_CONSENTIMENTO = 'pt-consent';
export type Consentimento = 'all' | 'essential';

type Fila = (() => void)[];
type JanelaRastreio = Window & {
  fbq?: (...args: unknown[]) => void;
  dataLayer?: unknown[];
  __ptFila?: Fila;
};

export function lerConsentimento(): Consentimento | null {
  try {
    const v = localStorage.getItem(CHAVE_CONSENTIMENTO);
    return v === 'all' || v === 'essential' ? v : null;
  } catch {
    return null;
  }
}

export function gravarConsentimento(valor: Consentimento) {
  try {
    localStorage.setItem(CHAVE_CONSENTIMENTO, valor);
    localStorage.setItem(`${CHAVE_CONSENTIMENTO}-date`, new Date().toISOString());
  } catch {
    // Navegador sem armazenamento: a escolha vale só até recarregar a página.
  }
}

/**
 * Envia um evento padrão do Meta (ex.: ViewContent, InitiateCheckout) e o repete no dataLayer do GTM.
 * Só age se o visitante aceitou. Se o pixel ainda não carregou, o evento espera na fila e é enviado
 * assim que o script do pixel é iniciado.
 */
export function evento(nome: string, params?: Record<string, unknown>) {
  if (typeof window === 'undefined' || lerConsentimento() !== 'all') return;
  const w = window as JanelaRastreio;
  const enviar = () => {
    w.fbq?.('track', nome, params);
    w.dataLayer?.push({ event: `pt_${nome}`, ...params });
  };
  if (w.fbq) enviar();
  else (w.__ptFila ??= []).push(enviar);
}

const COOKIES_DE_MEDICAO = /^(_fbp|_fbc|_ga.*|_gid|_gat.*|_gcl.*)$/;

function apagarCookiesDeMedicao() {
  const host = location.hostname;
  const partes = host.split('.');
  const dominios = [undefined, host, `.${host}`, partes.length > 2 ? `.${partes.slice(-2).join('.')}` : undefined];
  const nomes = document.cookie
    .split(';')
    .map((c) => c.split('=')[0].trim())
    .filter((n) => COOKIES_DE_MEDICAO.test(n));
  for (const nome of nomes) {
    for (const dominio of dominios) {
      document.cookie = `${nome}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${dominio ? `; domain=${dominio}` : ''}`;
    }
  }
}

/** "Preferências de cookies" do rodapé: apaga a escolha e os cookies de medição e recarrega a página. */
export function revogarConsentimento() {
  try {
    localStorage.removeItem(CHAVE_CONSENTIMENTO);
    localStorage.removeItem(`${CHAVE_CONSENTIMENTO}-date`);
  } catch {
    // sem armazenamento: nada a apagar
  }
  apagarCookiesDeMedicao();
  location.reload();
}
