// ARQUIVO DE EXEMPLO — este vai para o GitHub, então NÃO coloque nada da surpresa aqui.
//
// O conteúdo de verdade fica em src/conteudo.ts, que está no .gitignore e só existe na
// sua máquina. Se ele não existir, `npm run dev` cria uma cópia deste exemplo.
//
// Tudo marcado com TROCAR é provisório: pergunta, quiz, legendas e carta precisam dos
// seus textos e das histórias reais de vocês.
import type { Conteudo } from './tipos'

export const conteudo: Conteudo = {
  nomes: { apelido: 'Apelido', eu: 'Seu nome' }, // TROCAR
  inicioNamoro: '2026-01-01', // TROCAR: AAAA-MM-DD

  flores: {
    legenda: 'Mais uma flor no buquê',
    rotuloLegenda: '{n} de {total}',
  },
  voltar: 'voltar',

  abertura: {
    kicker: 'Para você',
    linha: 'Achou que tinha acabado,',
    nome: 'Apelido?',
    paragrafos: [
      'Ainda não. Antes da última surpresa, você vai ter que cumprir umas missões.',
      'Cada uma vale uma flor. Quando o buquê estiver completo, você descobre o resto.',
    ],
    botao: 'Começar',
  },

  identidade: {
    kicker: 'Verificação de segurança',
    titulo: 'Primeiro, prove que é você mesma.',
    // TROCAR por uma pergunta que só ela sabe responder
    pergunta: 'Quem é o namorado mais lindo do mundo?',
    opcoes: [
      { texto: 'Eu', correta: true, resposta: 'Identidade confirmada. Pode entrar.' },
      { texto: 'Não sei', correta: false, resposta: 'Sabe sim. Tenta de novo.' },
      { texto: 'Eu, óbvio', correta: true, resposta: 'Resposta perfeita. Pode entrar.' },
    ],
    botao: 'Entrar',
  },

  beijos: {
    kicker: 'Missão nº 1',
    titulo: 'Três beijinhos no namorado.',
    texto: 'Ele está do seu lado. Não tem como fugir dessa.',
    botaoFeito: 'Pronto, dei',
    carimbo: 'Aprovado',
    concluido: 'Missão cumprida.',
    botao: 'Continuar',
  },

  quiz: {
    kicker: 'Missão nº 2',
    titulo: 'Três perguntas rápidas.',
    // Não existe resposta errada: cada opção só tem a sua réplica. Troque à vontade.
    perguntas: [
      {
        pergunta: 'Qual o jeito perfeito de passar o aniversário?',
        opcoes: [
          { texto: 'Saindo pra comemorar', resposta: 'Anotado. Você escolhe o lugar.' },
          { texto: 'Em casa, sem pressa', resposta: 'Também vale. O dia é seu.' },
          { texto: 'Comendo muito', resposta: 'Essa é fácil de resolver.' },
        ],
      },
      {
        pergunta: 'Quem demora mais pra escolher o que vai comer?',
        opcoes: [
          { texto: 'Eu', resposta: 'Sem comentários. Te amo.' },
          { texto: 'Você', resposta: 'Discordo, mas aceito.' },
        ],
      },
      {
        pergunta: 'A melhor parte do aniversário é…',
        opcoes: [
          { texto: 'O bolo', resposta: 'O bolo é sagrado mesmo.' },
          { texto: 'Os presentes', resposta: 'Calma. Ainda tem coisa vindo.' },
          { texto: 'Os parabéns', resposta: 'Então se prepara, que vão ser muitos.' },
        ],
      },
    ],
    botaoProxima: 'Próxima',
    fechamento: 'Missão cumprida.',
    botao: 'Continuar',
  },

  abraco: {
    kicker: 'Missão nº 3',
    titulo: 'Um abraço bem apertado.',
    texto: 'Segure o botão enquanto me abraça. Se soltar antes, começa de novo.',
    segundos: 10,
    rotulo: 'Segure aqui',
    soltou: [
      'Soltou! Abraço de verdade não tem pressa. De novo.',
      'Quase. Mais apertado dessa vez.',
      'Faltou pouco. Dez segundos inteiros.',
    ],
    concluido: 'Esse valeu.',
    botao: 'Continuar',
  },

  memorias: {
    kicker: 'Algumas memórias',
    instrucao: 'Toque na foto para revelar. Arraste para o lado para ver a próxima.',
    // TROCAR: rode `npm run fotos` e cole aqui o que ele imprimir
    fotos: [
      { alt: 'Foto 1', legenda: 'Legenda da foto 1' },
      { alt: 'Foto 2', legenda: 'Legenda da foto 2' },
      { alt: 'Foto 3', legenda: 'Legenda da foto 3' },
      { alt: 'Foto 4', legenda: 'Legenda da foto 4' },
    ],
    botaoRevelar: 'Revelar',
    botaoProxima: 'Próxima foto',
    fechamento: '{dias} dias desde [a data]. E contando.', // TROCAR
    botao: 'Continuar',
  },

  carta: {
    kicker: 'Uma carta',
    titulo: 'Pra você ler com calma.',
    instrucao: 'Toque para abrir',
    saudacao: 'Apelido,',
    // TROCAR: rascunho. Os trechos entre colchetes são seus.
    paragrafos: [
      'Hoje o dia é seu, e eu queria aproveitar pra dizer umas coisas que nem sempre eu falo em voz alta.',
      '[O que você admira nela: o jeito dela, uma qualidade que você vê todo dia, algo que ela faz e te marca.]',
      '[Um momento de vocês que você não esquece, contado do seu jeito.]',
      'Que esse novo ano da sua vida venha leve, cheio de coisa boa, e que você consiga tudo o que anda sonhando. Eu vou estar do seu lado pra ver acontecer.',
    ],
    despedida: 'Feliz aniversário. Te amo muito.',
    assinatura: 'Seu nome',
    botao: 'Continuar',
  },

  revelacao: {
    kicker: 'O buquê está completo',
    titulo: 'Agora sim.',
    texto: 'Tem uma última coisa aqui dentro.',
    instrucaoSelo: 'Segure o selo para abrir',
    monograma: 'A',
    vale: {
      rotulo: 'Vale-presente',
      para: 'Apelido',
      de: 'Seu nome',
      // TROCAR em src/conteudo.ts (nunca aqui)
      finalidade: 'Seu presente',
      valor: 'R$ 0,00',
      instrucaoRaspar: 'Raspe a parte dourada',
      rotuloRaspar: 'raspe aqui',
    },
    // TROCAR em src/conteudo.ts (nunca aqui)
    mensagem: ['Mensagem sobre o presente.'],
    botaoMensagem: 'Continuar',
    final: {
      linha: 'Feliz aniversário,',
      nome: 'Apelido',
      despedida: 'Te amo.',
      assinatura: 'Seu nome',
    },
    recomecar: 'Ver tudo de novo',
  },
}
