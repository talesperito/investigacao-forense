'use client';

import Script from 'next/script';
import { useSyncExternalStore } from 'react';
import { site } from '../_data/site';
import { gravarConsentimento, lerConsentimento, type Consentimento } from './rastreio';

// Aviso de cookies + carregamento do Meta Pixel e do Google Tag Manager.
// Os dois só são carregados depois do "Aceitar" (LGPD). Quem recusa não é medido.
// O consentimento fica no navegador (localStorage) e pode ser refeito em "Preferências de cookies", no rodapé.

const { metaPixelId, gtmId } = site.rastreamento;

const SNIPPET_PIXEL = `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${metaPixelId}');
fbq('track', 'PageView');
(window.__ptFila||[]).splice(0).forEach(function(f){f()});
`;

const SNIPPET_GTM = `
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${gtmId}');
`;

// A escolha mora no localStorage; este "assinante" faz a tela refletir a gravação na mesma hora.
const ouvintes = new Set<() => void>();
function assinar(aviso: () => void) {
  ouvintes.add(aviso);
  return () => {
    ouvintes.delete(aviso);
  };
}

export default function Rastreamento() {
  // No servidor e na hidratação vale undefined (nada aparece, evitando piscar o aviso);
  // depois, null = sem escolha ainda.
  const consent = useSyncExternalStore<Consentimento | null | undefined>(assinar, lerConsentimento, () => undefined);

  function escolher(valor: Consentimento) {
    gravarConsentimento(valor);
    ouvintes.forEach((aviso) => aviso());
  }

  return (
    <>
      {consent === 'all' ? (
        <>
          {metaPixelId ? <Script id="pt-meta-pixel" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: SNIPPET_PIXEL }} /> : null}
          {gtmId ? <Script id="pt-gtm" strategy="afterInteractive" dangerouslySetInnerHTML={{ __html: SNIPPET_GTM }} /> : null}
        </>
      ) : null}

      {consent === null ? (
        <div
          role="dialog"
          aria-label="Aviso de cookies"
          className="fixed inset-x-0 bottom-0 z-[60] border-t border-pt-gold/30 bg-[#141414]/97 px-5 py-4 shadow-[0_-12px_40px_-12px_rgba(0,0,0,0.9)] backdrop-blur sm:px-8"
        >
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-4 md:flex-row md:items-center md:justify-between">
            <p className="max-w-3xl text-sm leading-relaxed text-pt-silver sm:text-base">
              Usamos cookies de medição e de anúncios (Google e Meta) para entender o uso da página e medir os nossos anúncios.
              Você pode recusar e continuar usando a página normalmente.{' '}
              <a href={site.links.privacidade} className="pt-focus rounded text-pt-gold-light underline underline-offset-4">
                Política de privacidade
              </a>
              .
            </p>
            <div className="flex w-full shrink-0 gap-3 md:w-auto">
              <button
                type="button"
                onClick={() => escolher('essential')}
                className="pt-focus flex-1 rounded-lg border border-white/30 px-5 py-2.5 text-base font-bold text-white transition-colors hover:border-white/60 md:flex-none"
              >
                Recusar
              </button>
              <button
                type="button"
                onClick={() => escolher('all')}
                className="pt-focus flex-1 rounded-lg bg-pt-gold px-5 py-2.5 text-base font-extrabold text-pt-base transition-colors hover:bg-pt-gold-light md:flex-none"
              >
                Aceitar
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
