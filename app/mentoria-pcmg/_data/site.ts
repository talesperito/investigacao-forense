// Dados gerais da marca Plano Tático. Links vazios ('') aparecem na página como "em breve".

// Plataforma do aluno (projeto separado, VPS). Vazio enquanto o domínio não existe.
// TODO: 'https://planotatico.investigacaoforense.com' (preencher quando a plataforma estiver no ar)
const APP_URL = 'https://planotatico.investigacaoforense.com';
const BASE = '/mentoria-pcmg';

export const site = {
  marca: 'Plano Tático',
  assinatura: 'Mentorias Policiais',
  handle: '@plano.tatico',
  // A LP mora no site principal; a plataforma do aluno é que usa o subdomínio planotatico.
  dominio: 'investigacaoforense.com/mentoria-pcmg',
  urlBase: 'https://www.investigacaoforense.com',
  base: BASE,

  // Liberar a LP no Google/Bing (Hub, páginas de cargo, termos e privacidade). /obrigado fica sempre fora.
  indexar: true,

  // Troque para false enquanto a mentoria não estiver vendendo: o Hub passa a dizer "em breve".
  turmasAbertas: true,

  whatsapp: {
    numero: '5531992419000',
    exibicao: '(31) 99241-9000',
    mensagemPadrao: 'Olá! Quero saber mais sobre a mentoria Plano Tático.',
  },

  // Vídeo da página de entrada (/mentoria-pcmg): apresentação geral da mentoria.
  // URL de embed (YouTube/Vimeo). Vazio = espaço reservado "em breve".
  videoApresentacao: 'https://www.youtube.com/embed/Xj0_-isKXa8',

  // Medição da LP. Só carrega depois que o visitante aceita o aviso de cookies (ver _components/Rastreamento.tsx).
  rastreamento: {
    // Meta Pixel (conjunto de dados "Plano Tático", portfólio "Plano Tático | Concursos Policiais"), criado em 20/12/2026.
    metaPixelId: '2398735794221997',
    // Mesmo contêiner do site principal (variável NEXT_PUBLIC_GTM_ID). Vazio = sem Google.
    gtmId: process.env.NEXT_PUBLIC_GTM_ID || '',
  },

  links: {
    instagram: 'https://www.instagram.com/plano.tatico/',
    youtube: '', // TODO: canal do YouTube
    areaAluno: APP_URL ? `${APP_URL}/entrar` : '',
    primeiroAcesso: APP_URL ? `${APP_URL}/primeiro-acesso` : '',
    grupoEstudos: '', // TODO: link do grupo de estudos
    termosDeUso: `${BASE}/termos`,
    privacidade: `${BASE}/privacidade`,
  },

  // Mentor: preencha para ativar a seção de autoridade. Vazio = espaço reservado "em breve".
  mentor: {
    nome: 'Tales Vieira',
    cargo: 'Perito Criminal da Polícia Civil de Minas Gerais',
    // Foto original em novo/IMG_5490.jpeg; versão da página sem metadados (EXIF/GPS).
    foto: '/planotatico/mentor-tales.webp',
    fotoAlt: 'Tales Vieira, perito criminal da PCMG, em frente a uma viatura da Perícia Criminal da Polícia Civil',
    credenciais: [
      { valor: '22 anos', rotulo: 'como perito criminal da PCMG' },
      { valor: '23 anos', rotulo: 'como professor universitário' },
      { valor: 'Doutor', rotulo: 'em Química' },
      { valor: 'Pós-doc', rotulo: 'em Ciência da Computação' },
    ] as { valor: string; rotulo: string }[],
    // Destaque principal da seção (aprovação de 2003). Números informados pelo Tales em 05/12/2026.
    destaque: {
      numero: '42',
      linha: 'aprovados para 135 vagas',
      texto: 'Concurso para Perito Criminal da PCMG de 2003: só 42 passaram, todos foram nomeados e sobraram vagas. Tales foi um deles.',
    } as { numero: string; linha: string; texto: string } | null,
    // Três frentes da trajetória, lado a lado abaixo da foto no computador.
    bio: [
      {
        titulo: 'Na perícia',
        texto:
          'Perito criminal da Polícia Civil de Minas Gerais há 22 anos. Entrou pelo concurso de 2003, um dos mais difíceis da história da perícia mineira: eram 135 vagas e só 42 candidatos passaram. Todos foram nomeados, e ainda sobraram vagas. Também foi aprovado em outros concursos da área, entre eles o de Perito Criminal Federal.',
      },
      {
        titulo: 'Em sala de aula',
        texto:
          'Professor universitário há 23 anos, 20 deles nos cursos de graduação do Unilavras. Fez graduação e mestrado em Química na UFMG, doutorado em Química e pós-doutorado em Ciência da Computação na UFLA.',
      },
      {
        titulo: 'Na sua preparação',
        texto:
          'Você leva as duas experiências: a de quem foi aprovado em um concurso em que sobraram vagas e a de quem passou mais de duas décadas em sala de aula transformando conteúdo difícil em algo que o aluno entende e lembra na hora da prova.',
      },
    ] as { titulo: string; texto: string }[],
  },


  // Dados dos termos e da política de privacidade. Vazio = destaque "[preencher]" na página.
  legal: {
    responsavel: 'Tales Giuliano Vieira', // pessoa física; CPF não é publicado (decisão do Tales)
    email: 'mentoriaplanotatico@gmail.com',
    atualizacao: '24 de dezembro de 2026', // termos de uso; atualize ao mexer neles
    atualizacaoPrivacidade: '31 de dezembro de 2026', // política de privacidade; atualize ao mexer nela
    hospedagemPlataforma: 'Hostinger (servidor no Brasil)',
  },

  concurso: {
    vagasTotais: 3000,
    autorizacao: 'Concurso autorizado no fim de 2026',
    previsaoEdital: '2027-03-31', // ISO, usado na contagem regressiva
    previsaoEditalExibicao: '31/03/2027',
  },
} as const;

export function whatsappUrl(mensagem: string = site.whatsapp.mensagemPadrao) {
  return `https://wa.me/${site.whatsapp.numero}?text=${encodeURIComponent(mensagem)}`;
}
