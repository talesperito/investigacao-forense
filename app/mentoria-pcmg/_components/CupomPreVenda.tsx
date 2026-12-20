'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { explicacaoPreVenda, instrucaoCupom, preVenda } from '../_data/preVenda';

// Cupom da pré-venda: o comprador DIGITA o código no checkout da Hotmart (o link não o aplica).
// O botão copia o código para colar lá. Texto, código e validade vêm de _data/preVenda.ts.
// O botão de copiar não dispara evento de medição (só o clique de compra e a visualização da página disparam).

async function copiarTexto(texto: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(texto);
    return true;
  } catch {
    // Navegadores sem Clipboard API (ou sem permissão): cai no método antigo.
    try {
      const campo = document.createElement('textarea');
      campo.value = texto;
      campo.setAttribute('readonly', '');
      campo.style.position = 'fixed';
      campo.style.opacity = '0';
      document.body.appendChild(campo);
      campo.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(campo);
      return ok;
    } catch {
      return false;
    }
  }
}

export default function CupomPreVenda({ variante = 'card' }: { variante?: 'card' | 'bloco' }) {
  const [estado, setEstado] = useState<'pronto' | 'copiado' | 'falhou'>('pronto');
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copiar() {
    const ok = await copiarTexto(preVenda.cupom);
    setEstado(ok ? 'copiado' : 'falhou');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setEstado('pronto'), 3000);
  }

  const grande = variante === 'bloco';

  return (
    <div
      className={`rounded-xl border border-dashed border-pt-gold/70 bg-pt-gold/[0.07] ${grande ? 'p-5 sm:p-6' : 'p-4'}`}
    >
      <p className={`font-bold text-pt-gold-light ${grande ? 'text-base' : 'text-sm'}`}>
        {preVenda.desconto}% de desconto na pré-venda
      </p>
      <p className={`mt-1 text-white ${grande ? 'text-lg leading-relaxed' : 'text-sm leading-relaxed'}`}>{instrucaoCupom}</p>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <code
          className={`select-all rounded-lg border border-pt-gold/40 bg-black/60 px-4 py-1.5 font-display tracking-[0.1em] text-pt-gold-light ${
            grande ? 'text-4xl' : 'text-3xl'
          }`}
        >
          {preVenda.cupom}
        </code>
        <button
          type="button"
          onClick={copiar}
          className="pt-btn-ghost min-h-11 px-4 py-2 text-sm"
          aria-label={`Copiar o código do cupom ${preVenda.cupom}`}
        >
          {estado === 'copiado' ? (
            <>
              <Check className="h-4 w-4" aria-hidden /> Código copiado
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden /> Copiar código
            </>
          )}
        </button>
      </div>

      {/* Anúncio para leitores de tela; no visual o próprio botão já muda de texto. */}
      <p className="sr-only" role="status" aria-live="polite">
        {estado === 'copiado' ? `Código ${preVenda.cupom} copiado.` : ''}
      </p>
      {estado === 'falhou' ? (
        <p className="mt-2 text-sm text-white" role="status">
          Não foi possível copiar. Selecione o código e copie manualmente: {preVenda.cupom}.
        </p>
      ) : null}

      <p className={`mt-3 text-pt-silver ${grande ? 'text-sm' : 'text-xs'} leading-relaxed`}>{explicacaoPreVenda}</p>

      <p className={`mt-2 text-pt-muted ${grande ? 'text-sm' : 'text-xs'} leading-relaxed`}>
        Válido até {preVenda.ultimoDiaCompleto}, em todos os planos. O botão de compra não aplica o cupom sozinho: é preciso digitá-lo na
        página de pagamento.
      </p>
    </div>
  );
}
