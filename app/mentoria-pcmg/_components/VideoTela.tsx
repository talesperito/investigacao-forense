'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

// Vídeo curto de uma tela da plataforma, para dentro da MolduraCelular: sem som, em repetição, sem controles.
// A página abre só com a capa (imagem com carregamento tardio). O <video> só entra no HTML, e o arquivo só
// é baixado, quando a tela aparece para o visitante; fora da tela ele pausa.
// Com prefers-reduced-motion, ou se o navegador bloquear a reprodução, fica só a capa.

export default function VideoTela({ src, capa, alt }: { src: string; capa: string; alt: string }) {
  const caixa = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [visivel, setVisivel] = useState(false);
  const [carregar, setCarregar] = useState(false);
  const [tocando, setTocando] = useState(false);

  useEffect(() => {
    const el = caixa.current;
    if (!el) return;
    const menosMovimento = window.matchMedia('(prefers-reduced-motion: reduce)');
    let observador: IntersectionObserver | undefined;

    const aplicar = () => {
      observador?.disconnect();
      if (menosMovimento.matches) {
        setVisivel(false);
        setCarregar(false);
        setTocando(false);
        return;
      }
      observador = new IntersectionObserver(
        ([entrada]) => {
          setVisivel(entrada.isIntersecting);
          if (entrada.isIntersecting) setCarregar(true);
        },
        { threshold: 0.25 },
      );
      observador.observe(el);
    };

    aplicar();
    menosMovimento.addEventListener('change', aplicar);
    return () => {
      observador?.disconnect();
      menosMovimento.removeEventListener('change', aplicar);
    };
  }, []);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (visivel) {
      v.muted = true; // exigido pelos navegadores para tocar sem clique
      v.play().catch(() => {}); // bloqueado (ex.: economia de bateria): a capa continua no lugar
    } else {
      v.pause();
    }
  }, [visivel, carregar]);

  return (
    <div ref={caixa} className="absolute inset-0">
      <Image src={capa} alt={alt} fill sizes="300px" className="object-cover object-top" />
      {carregar ? (
        <video
          ref={video}
          src={src}
          muted
          loop
          playsInline
          disablePictureInPicture
          preload="auto"
          tabIndex={-1}
          aria-hidden
          onPlaying={() => setTocando(true)}
          className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ${tocando ? 'opacity-100' : 'opacity-0'}`}
        />
      ) : null}
    </div>
  );
}
