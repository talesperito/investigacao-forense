import { cortesia, cortesiaAtiva } from '../_data/preVenda';
import TrocaNoPrazo from './TrocaNoPrazo';

// Tudo o que só vale enquanto a cortesia do plano de 6 meses está no ar passa por aqui.
// O servidor decide na regeneração da página; o navegador confere de novo por causa do cache.
export default function SoNaCortesia({ children, depois = null }: { children: React.ReactNode; depois?: React.ReactNode }) {
  if (!cortesiaAtiva()) return <>{depois}</>;
  return (
    <TrocaNoPrazo prazo={cortesia.fim} depois={depois}>
      {children}
    </TrocaNoPrazo>
  );
}
