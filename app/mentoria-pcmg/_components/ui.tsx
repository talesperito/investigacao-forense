import Image from 'next/image';
import { MessageCircle } from 'lucide-react';
import { site, whatsappUrl } from '../_data/site';
import PreferenciasCookies from './PreferenciasCookies';

export function Brasao({ size = 160, priority = false }: { size?: number; priority?: boolean }) {
  // brasao.png: 566 × 640
  return (
    <Image
      src="/planotatico/brasao.png"
      alt="Brasão do Plano Tático"
      width={size}
      height={Math.round((size * 640) / 566)}
      priority={priority}
      style={{ width: size, height: 'auto' }}
      className="drop-shadow-[0_12px_40px_rgba(139,30,15,0.55)]"
    />
  );
}

// Título padrão da marca: primeira linha branca, linha de impacto em dourado.
export function Titulo({
  branco,
  dourado,
  as: Tag = 'h2',
  className = '',
  align = 'center',
}: {
  branco: string;
  dourado?: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  align?: 'center' | 'left';
}) {
  return (
    <Tag
      className={`font-display uppercase leading-[0.92] tracking-[0.01em] ${
        align === 'center' ? 'text-center' : 'text-left'
      } ${className}`}
    >
      <span className="block text-white">{branco}</span>
      {dourado ? <span className="pt-gold block">{dourado}</span> : null}
    </Tag>
  );
}

export function Secao({
  id,
  children,
  className = '',
  alternada = false,
}: {
  id?: string;
  children: React.ReactNode;
  className?: string;
  alternada?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative px-5 py-20 sm:px-8 md:py-28 ${alternada ? 'bg-[#111111]' : ''} ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function RodapeMarca({ frase }: { frase: string }) {
  return (
    <footer className="border-t border-white/5 px-5 pb-28 pt-16 sm:px-8">
      <div className="mx-auto max-w-3xl text-center">
        <p className="pt-rule font-display text-2xl uppercase tracking-[0.04em] text-pt-gold sm:text-3xl">
          <span className="shrink-0">{frase}</span>
        </p>
        <p className="mt-3 text-base font-medium text-white">{site.handle}</p>
        <p className="mx-auto mt-10 max-w-xl text-sm leading-relaxed text-pt-muted">
          O Plano Tático é uma mentoria independente de preparação para concursos e não tem
          vínculo com a Polícia Civil de Minas Gerais. Valores de remuneração e benefícios são
          referências públicas da carreira e podem mudar com o novo edital.
        </p>
        <p className="mt-6 flex justify-center gap-5 text-sm">
          <a href={site.links.termosDeUso} className="pt-focus rounded text-pt-silver underline-offset-4 hover:text-white hover:underline">
            Termos de uso
          </a>
          <a href={site.links.privacidade} className="pt-focus rounded text-pt-silver underline-offset-4 hover:text-white hover:underline">
            Política de privacidade
          </a>
          <PreferenciasCookies />
        </p>
        <p className="mt-4 text-sm text-pt-muted/70">
          © {new Date().getFullYear()} {site.marca} · {site.dominio}
        </p>
      </div>
    </footer>
  );
}

export function WhatsAppFlutuante({ mensagem }: { mensagem?: string }) {
  return (
    <a
      href={whatsappUrl(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Falar no WhatsApp: ${site.whatsapp.exibicao}`}
      className="pt-focus fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full border border-pt-gold/50 bg-[#141414]/95 p-2 text-sm font-semibold text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,0.9)] backdrop-blur transition-colors hover:border-pt-gold-light sm:bottom-5 sm:right-5 sm:py-3 sm:pl-3 sm:pr-4"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25D366] text-[#0a0a0a] sm:h-8 sm:w-8">
        <MessageCircle className="h-5 w-5 sm:h-[18px] sm:w-[18px]" strokeWidth={2.5} aria-hidden />
      </span>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

export function SeloPendente({ children = 'a confirmar' }: { children?: React.ReactNode }) {
  return (
    <span className="ml-2 inline-block rounded-full border border-dashed border-pt-gold/50 px-2 py-0.5 align-middle font-sans text-[11px] font-semibold normal-case tracking-wide text-pt-gold/80">
      {children}
    </span>
  );
}
