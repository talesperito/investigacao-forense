'use client';

import { useEffect, useRef } from 'react';

// Player do YouTube SEM legendas (decisão do Tales, 19/12/2026).
// O vídeo tem faixas de legenda no YouTube (automática e o .srt enviado), e o player embutido as
// liga sozinho quando o navegador do visitante guardou a preferência "legendas ligadas". O parâmetro
// de URL não impede isso, por isso a página descarrega o módulo de legendas pela API do player
// sempre que o vídeo começa a tocar.

type PlayerYT = {
  unloadModule: (modulo: string) => void;
  setOption: (modulo: string, opcao: string, valor: unknown) => void;
};
type EventoYT = { target: PlayerYT; data?: number };
type ApiYT = {
  Player: new (
    elemento: HTMLIFrameElement,
    opcoes: { events: { onReady?: (e: EventoYT) => void; onStateChange?: (e: EventoYT) => void } },
  ) => PlayerYT;
};

declare global {
  interface Window {
    YT?: ApiYT;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let apiPromise: Promise<ApiYT> | null = null;

function carregarApi(): Promise<ApiYT> {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise((resolve) => {
    const anterior = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      anterior?.();
      if (window.YT) resolve(window.YT);
    };
    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    document.head.appendChild(script);
  });
  return apiPromise;
}

function desligarLegendas(player: PlayerYT) {
  try {
    player.setOption('captions', 'track', {});
    player.unloadModule('captions');
    player.unloadModule('cc');
  } catch {
    // Player ainda sem o módulo carregado: tenta de novo no próximo evento.
  }
}

// Estados do player: 1 = tocando, 3 = carregando.
const TOCANDO_OU_CARREGANDO = new Set([1, 3]);

/** Acrescenta à URL de embed os parâmetros da API e de legenda desligada. */
function urlComApi(url: string) {
  const u = new URL(url);
  u.searchParams.set('enablejsapi', '1');
  u.searchParams.set('cc_load_policy', '0');
  return u.toString();
}

export default function VideoYouTube({ url, titulo, className = '' }: { url: string; titulo: string; className?: string }) {
  const iframe = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    let ativo = true;
    carregarApi().then((YT) => {
      if (!ativo || !iframe.current) return;
      new YT.Player(iframe.current, {
        events: {
          onReady: (e) => desligarLegendas(e.target),
          onStateChange: (e) => {
            if (e.data !== undefined && TOCANDO_OU_CARREGANDO.has(e.data)) desligarLegendas(e.target);
          },
        },
      });
    });
    return () => {
      ativo = false;
    };
  }, []);

  return (
    <iframe
      ref={iframe}
      src={urlComApi(url)}
      title={titulo}
      className={className}
      allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
      loading="lazy"
    />
  );
}
