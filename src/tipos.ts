export type OpcaoIdentidade = {
  texto: string
  correta: boolean
  /** O que aparece quando ela escolhe esta opção */
  resposta: string
}

export type OpcaoQuiz = {
  texto: string
  /** Sua réplica quando ela escolhe esta opção */
  resposta: string
}

export type PerguntaQuiz = {
  pergunta: string
  opcoes: OpcaoQuiz[]
}

export type Foto = {
  /** Nome gerado pelo `npm run fotos` (sem extensão). Sem arquivo, aparece um espaço reservado. */
  arquivo?: string
  /** Descrição curta da foto, para leitores de tela */
  alt: string
  legenda: string
  /** Enquadramento do recorte, como em CSS object-position. Ex.: '50% 30%' sobe o recorte. */
  posicao?: string
}

export type Conteudo = {
  nomes: { apelido: string; eu: string }
  /** Início do namoro, no formato AAAA-MM-DD */
  inicioNamoro: string
  flores: {
    /** Use {n} e {total} */
    legenda: string
    rotuloLegenda: string
  }
  voltar: string
  abertura: {
    kicker: string
    linha: string
    nome: string
    paragrafos: string[]
    botao: string
  }
  identidade: {
    kicker: string
    titulo: string
    pergunta: string
    opcoes: OpcaoIdentidade[]
    botao: string
  }
  beijos: {
    kicker: string
    titulo: string
    texto: string
    botaoFeito: string
    fiscal: {
      aviso: string
      kicker: string
      pergunta: string
      aprovar: string
      bis: string
      respostasBis: string[]
      botaoBisFeito: string
      semMaisBis: string
      carimbo: string
    }
    concluido: string
    botao: string
  }
  quiz: {
    kicker: string
    titulo: string
    perguntas: PerguntaQuiz[]
    botaoProxima: string
    fechamento: string
    botao: string
  }
  abraco: {
    kicker: string
    titulo: string
    texto: string
    segundos: number
    rotulo: string
    soltou: string[]
    concluido: string
    botao: string
  }
  memorias: {
    kicker: string
    instrucao: string
    fotos: Foto[]
    botaoRevelar: string
    botaoProxima: string
    /** Use {dias} para o número de dias desde o início do namoro */
    fechamento: string
    botao: string
  }
  carta: {
    kicker: string
    titulo: string
    instrucao: string
    saudacao: string
    paragrafos: string[]
    despedida: string
    assinatura: string
    botao: string
  }
  revelacao: {
    kicker: string
    titulo: string
    texto: string
    instrucaoSelo: string
    monograma: string
    vale: {
      rotulo: string
      para: string
      de: string
      finalidade: string
      valor: string
      instrucaoRaspar: string
      rotuloRaspar: string
    }
    mensagem: string[]
    botaoMensagem: string
    final: {
      linha: string
      nome: string
      despedida: string
      assinatura: string
    }
    recomecar: string
  }
}
