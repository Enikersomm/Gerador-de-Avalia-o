import type { Question } from '../types';

export const STARTER_QUESTIONS: Question[] = [
  // ==========================================================
  // 1. LEGISLAÇÃO APLICADA (5 questões - Lei 14.967/24 e Decreto 13.012/26)
  // ==========================================================
  {
    id: 'starter-leg-1',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Segundo o Estatuto da Segurança Privada (Lei nº 14.967/2024) e seu regulamento (Decreto nº 13.012/2026), qual é o requisito mínimo de idade para o exercício da profissão de vigilante?',
    alternativas: [
      '18 anos completos.',
      '21 anos completos.',
      '25 anos completos.',
      '19 anos completos.',
    ],
    correta: 1,
    justificativa:
      'A Lei nº 14.967/2024 mantém a exigência de idade mínima de 21 anos completos para o exercício da profissão de vigilante.',
    isStarter: true,
  },
  {
    id: 'starter-leg-2',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'À luz da Lei nº 14.967/2024 (Estatuto da Segurança Privada) e do Decreto nº 13.012/2026, a Carteira Nacional de Vigilante (CNV) é documento:',
    alternativas: [
      'Facultativo quando o vigilante atua sem arma de fogo.',
      'De porte obrigatório pelo vigilante quando em serviço.',
      'Substituível exclusivamente pelo crachá interno da empresa tomadora.',
      'Válido apenas no município onde o curso de formação foi realizado.',
    ],
    correta: 1,
    justificativa:
      'A CNV comprova a habilitação regular do vigilante perante a Polícia Federal e é de porte obrigatório durante o exercício da atividade.',
    isStarter: true,
  },
  {
    id: 'starter-leg-3',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Avançado',
    enunciado:
      'Em relação ao porte de arma de fogo pelo vigilante nos termos da Lei nº 14.967/2024 e do Decreto nº 13.012/2026, é correto afirmar que:',
    alternativas: [
      'O porte é autorizado exclusivamente dentro dos limites do posto ou serviço autorizado e durante o horário de trabalho.',
      'O vigilante pode portar a arma da empresa no trajeto residência-trabalho sem autorização adicional.',
      'O porte estende-se a qualquer local público do município onde a empresa é sediada.',
      'O porte institucional dispensa o controle e registro perante a Polícia Federal.',
    ],
    correta: 0,
    justificativa:
      'O armamento pertence à empresa autorizada e o porte funcional do vigilante restringe-se estritamente ao local e período de serviço.',
    isStarter: true,
  },
  {
    id: 'starter-leg-4',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Conforme a Lei nº 14.967/2024 e o Decreto nº 13.012/2026, qual órgão federal é responsável por autorizar, controlar e fiscalizar os serviços de segurança privada e as escolas de formação?',
    alternativas: [
      'Guarda Civil Municipal.',
      'Polícia Federal.',
      'Ministério do Trabalho (exclusivamente).',
      'Secretaria Estadual de Fazenda.',
    ],
    correta: 1,
    justificativa:
      'A Polícia Federal detém competência legal para autorizar, disciplinar, controlar e fiscalizar as empresas e escolas de formação de segurança privada.',
    isStarter: true,
  },
  {
    id: 'starter-leg-5',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Sobre o caráter da segurança privada estabelecido pela Lei nº 14.967/2024 e pelo Decreto nº 13.012/2026, a prestação desses serviços:',
    alternativas: [
      'Substitui as polícias militares no policiamento ostensivo das vias públicas.',
      'Tem caráter complementar às atividades de segurança pública, nos limites da lei e da autorização.',
      'Confere ao vigilante poder de investigação criminal equivalente ao de delegado de polícia.',
      'Dispensa autorização prévia da Polícia Federal quando contratada por empresas privadas.',
    ],
    correta: 1,
    justificativa:
      'O Estatuto da Segurança Privada estabelece que os serviços privados são complementares à segurança pública e dependem de autorização federal.',
    isStarter: true,
  },

  // ==========================================================
  // 2. ARMAMENTO E TIRO (5 questões)
  // ==========================================================
  {
    id: 'starter-arm-1',
    ownerId: 'starter',
    disciplina: 'Armamento e Tiro',
    dificuldade: 'Básico',
    enunciado:
      'Qual é a primeira regra fundamental de segurança no manuseio de qualquer arma de fogo ao recebê-la para inspeção ou instrução?',
    alternativas: [
      'Acionar o gatilho para verificar o funcionamento do cão.',
      'Tratar toda arma como se estivesse carregada e mantê-la apontada para uma direção segura.',
      'Retirar as travas externas antes de conferir o tambor ou carregador.',
      'Limpar o cano com pano seco antes de abrir o tambor.',
    ],
    correta: 1,
    justificativa:
      'Tratar toda arma como carregada e manter o cano em direção segura são princípios basilares para prevenir disparos acidentais.',
    isStarter: true,
  },
  {
    id: 'starter-arm-2',
    ownerId: 'starter',
    disciplina: 'Armamento e Tiro',
    dificuldade: 'Intermediário',
    enunciado:
      'Em um revólver calibre .38, durante o estande de tiro ou em serviço, onde o dedo indicador deve permanecer enquanto não houver decisão consciente de disparar?',
    alternativas: [
      'Apoiado levemente sobre o gatilho.',
      'Estendido ao longo da armação, fora do guarda-mato.',
      'Envolvendo o cão para evitar percussão acidental.',
      'Posicionado dentro do guarda-mato, sem pressionar o gatilho.',
    ],
    correta: 1,
    justificativa:
      'O dedo deve permanecer fora do guarda-mato e estendido ao longo da armação até o instante exato do disparo.',
    isStarter: true,
  },
  {
    id: 'starter-arm-3',
    ownerId: 'starter',
    disciplina: 'Armamento e Tiro',
    dificuldade: 'Intermediário',
    enunciado:
      'Em caso de "nega" (falha de ignição da munição após o acionamento do gatilho) durante instrução no estande de tiro, qual o procedimento imediato de segurança?',
    alternativas: [
      'Virar a arma imediatamente na direção do instrutor para mostrar o defeito.',
      'Abrir o tambor no mesmo instante para descartar o estojo.',
      'Manter a arma apontada para o alvo por cerca de 10 a 30 segundos antes de abrir ou sanar a pane.',
      'Bater no cão da arma para forçar a percussão da espoleta.',
    ],
    correta: 2,
    justificativa:
      'Em caso de nega, pode ocorrer retardamento da queima da pólvora ("fogo retardado"), exigindo manter a arma apontada para o alvo com segurança.',
    isStarter: true,
  },
  {
    id: 'starter-arm-4',
    ownerId: 'starter',
    disciplina: 'Armamento e Tiro',
    dificuldade: 'Básico',
    enunciado:
      'No revólver calibre .38 utilizado na vigilância patrimonial, quais são as peças principais responsáveis pela proteção do gatilho e pelo giro das câmaras de munição?',
    alternativas: [
      'Ferrolho e carregador.',
      'Guarda-mato e tambor.',
      'Câmara fixa e janela de ejeção.',
      'Retém do carregador e ferrolho.',
    ],
    correta: 1,
    justificativa:
      'O guarda-mato protege o gatilho contra acionamentos involuntários, enquanto o tambor aloja as munições em suas câmaras.',
    isStarter: true,
  },
  {
    id: 'starter-arm-5',
    ownerId: 'starter',
    disciplina: 'Armamento e Tiro',
    dificuldade: 'Avançado',
    enunciado:
      'Durante a passagem de plantão com armamento entre vigilantes no posto de serviço, a conferência da arma e das munições deve ocorrer:',
    alternativas: [
      'Em local reservado e seguro, com o cano apontado para direção segura (caixa de areia ou área sem pessoas).',
      'Na portaria principal em frente ao público, para demonstrar transparência.',
      'Com o dedo no gatilho para testar a resistência da mola real.',
      'Apenas verbalmente, dispensando inspeção visual quando o colega já for conhecido.',
    ],
    correta: 0,
    justificativa:
      'A conferência visual e física na troca de turno deve ser feita sempre em local seguro e com controle rigoroso da direção do cano.',
    isStarter: true,
  },

  // ==========================================================
  // 3. PRIMEIROS SOCORROS E INCÊNDIO (5 questões)
  // ==========================================================
  {
    id: 'starter-ps-1',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros e Incêndio',
    dificuldade: 'Básico',
    enunciado:
      'Incêndios envolvendo equipamentos elétricos energizados (como painéis de força, transformadores e computadores ligados) pertencem a qual classe de incêndio?',
    alternativas: [
      'Classe A.',
      'Classe B.',
      'Classe C.',
      'Classe D.',
    ],
    correta: 2,
    justificativa:
      'A Classe C compreende equipamentos elétricos energizados, exigindo agentes extintores não condutores de eletricidade, como CO2 ou Pó Químico Seco.',
    isStarter: true,
  },
  {
    id: 'starter-ps-2',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros e Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao prestar primeiros socorros a uma vítima de acidente com suspeita de trauma na coluna cervical, qual deve ser a conduta prioritária do vigilante?',
    alternativas: [
      'Sentar a vítima imediatamente e oferecer água.',
      'Retirar a vítima do local carregando-a pelos braços.',
      'Sinalizar a área, acionar o socorro especializado (SAMU/Bombeiros) e não movimentar a vítima, salvo risco iminente.',
      'Remover capacete ou acessórios apertados com movimentos rápidos.',
    ],
    correta: 2,
    justificativa:
      'Movimentar uma vítima com suspeita de lesão medular pode agravar irreversivelmente o quadro; a imobilização e o acionamento do resgate são prioritários.',
    isStarter: true,
  },
  {
    id: 'starter-ps-3',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros e Incêndio',
    dificuldade: 'Básico',
    enunciado:
      'Quais são os três elementos clássicos que compõem o Triângulo do Fogo?',
    alternativas: [
      'Combustível, água e faísca.',
      'Combustível, comburente (oxigênio) e calor.',
      'Calor, fumaça e monóxido de carbono.',
      'Comburente, nitrogênio e energia elétrica.',
    ],
    correta: 1,
    justificativa:
      'O Triângulo do Fogo é formado por combustível, comburente (oxigênio) e calor; a extinção ocorre ao eliminar qualquer um desses fatores.',
    isStarter: true,
  },
  {
    id: 'starter-ps-4',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros e Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'Em caso de princípio de incêndio em líquidos inflamáveis (Classe B, como gasolina ou óleo), por que NÃO se deve utilizar jato pleno de água pressurizada?',
    alternativas: [
      'Porque a água resfria demais o ambiente e danifica o piso.',
      'Porque o líquido inflamável é geralmente menos denso que a água, podendo flutuar e espalhar as chamas.',
      'Porque a água gera oxigênio puro em contato com derivados de petróleo.',
      'Porque extintores de água só funcionam em ambientes abertos.',
    ],
    correta: 1,
    justificativa:
      'A água em jato pleno pode projetar e espalhar o combustível líquido em chamas, ampliando o foco de incêndio.',
    isStarter: true,
  },
  {
    id: 'starter-ps-5',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros e Incêndio',
    dificuldade: 'Avançado',
    enunciado:
      'Diante de uma vítima adulta inconsciente, sem respiração e sem resposta a estímulos, após garantir a segurança da cena e solicitar ajuda com DEA (192/193), qual manobra deve ser iniciada imediatamente?',
    alternativas: [
      'Aplicação de torniquete no braço esquerdo.',
      'Compressões torácicas contínuas (Reanimação Cardiopulmonar — RCP) no centro do tórax.',
      'Administração de líquidos açucarados pela via oral.',
      'Colocação da vítima em pé para estimular a circulação.',
    ],
    correta: 1,
    justificativa:
      'Na parada cardiorrespiratória, compressões torácicas de alta qualidade e acionamento precoce do serviço de emergência aumentam decisivamente a chance de sobrevida.',
    isStarter: true,
  },

  // ==========================================================
  // 4. NOÇÕES DE SEGURANÇA PRIVADA (5 questões)
  // ==========================================================
  {
    id: 'starter-nsp-1',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Qual é o caráter principal da atuação do vigilante patrimonial em relação às forças de segurança pública?',
    alternativas: [
      'Substituir a Polícia Militar no policiamento ostensivo de vias públicas.',
      'Realizar investigação criminal e inquéritos policiais.',
      'Atuar de forma preventiva dentro dos limites do patrimônio protegido, com caráter complementar à segurança pública.',
      'Efetuar mandados de busca e apreensão fora do estabelecimento.',
    ],
    correta: 2,
    justificativa:
      'A segurança privada tem caráter preventivo e complementar, restrita aos limites estabelecidos em contrato e na legislação federal.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-2',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'O livro de ocorrências (ou sistema eletrônico equivalente) do posto de serviço tem como finalidade principal:',
    alternativas: [
      'Substituir o boletim de ocorrência policial em crimes graves.',
      'Registrar cronologicamente fatos relevantes, passagens de plantão, rondas e alterações no posto.',
      'Servir apenas para controle de horas extras da equipe.',
      'Arquivar documentos pessoais de visitantes sem consentimento.',
    ],
    correta: 1,
    justificativa:
      'O registro fidedigno no livro de ocorrências garante rastreabilidade operacional, continuidade entre turnos e respaldo jurídico ao posto e ao vigilante.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-3',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'No controle de acesso de uma portaria corporativa ou condomínio, qual procedimento garante maior segurança física e rastreabilidade?',
    alternativas: [
      'Liberar a entrada de conhecidos sem identificação para agilizar o fluxo.',
      'Identificar o visitante, confirmar a autorização com o setor/responsável interno e registrar entrada e saída.',
      'Reter o documento original de identidade do visitante durante toda a permanência.',
      'Permitir acesso livre a prestadores de serviço fora do horário comercial sem registro.',
    ],
    correta: 1,
    justificativa:
      'A retenção de documento original é vedada por lei; o procedimento correto envolve conferência, autorização prévia e registro completo.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-4',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Durante a ronda perimetral noturna em uma planta industrial, o vigilante deve:',
    alternativas: [
      'Fazer sempre o mesmo trajeto no mesmo minuto para facilitar o controle do relógio.',
      'Variar horários e sentidos de ronda quando possível, observando pontos vulneráveis, fechaduras, cercas e iluminação.',
      'Desligar o rádio comunicador para economizar bateria durante o percurso.',
      'Abandonar o posto sem comunicação caso ouça um ruído externo na rua.',
    ],
    correta: 1,
    justificativa:
      'Evitar previsibilidade e inspecionar pontos críticos com comunicação ativa fortalece a prevenção de invasões e sinistros.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-5',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Avançado',
    enunciado:
      'Ao identificar um pacote ou volume suspeito abandonado em área de grande circulação dentro do empreendimento, qual a conduta técnica adequada?',
    alternativas: [
      'Abrir o pacote rapidamente para conferir o conteúdo.',
      'Chutar o objeto para fora da portaria.',
      'Não tocar no objeto, isolar e evacuar o perímetro imediato, restringir o uso de rádios próximo ao artefato e acionar as autoridades competentes.',
      'Guardar o pacote dentro da guarita até o final do turno.',
    ],
    correta: 2,
    justificativa:
      'Em suspeita de artefato suspeito, o protocolo exige isolamento imediato, não manipulação e acionamento das forças policiais especializadas.',
    isStarter: true,
  },

  // ==========================================================
  // 5. USO PROGRESSIVO DA FORÇA E DIREITOS HUMANOS (5 questões)
  // ==========================================================
  {
    id: 'starter-upfdh-1',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força e Direitos Humanos',
    dificuldade: 'Básico',
    enunciado:
      'Quais são os princípios fundamentais que regem o Uso Progressivo (ou Diferenciado) da Força na atividade de segurança?',
    alternativas: [
      'Rapidez, surpresa e letalidade máxima.',
      'Legalidade, necessidade, proporcionalidade e moderação/conveniência.',
      'Intimidação, força máxima inicial e sigilo.',
      'Retaliação, superioridade numérica e punição.',
    ],
    correta: 1,
    justificativa:
      'Toda intervenção com força deve ser amparada por lei, estritamente necessária e proporcional à resistência ou ameaça apresentada.',
    isStarter: true,
  },
  {
    id: 'starter-upfdh-2',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força e Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'Na escala do uso diferenciado da força, qual representa o primeiro nível de intervenção diante de uma ocorrência sem agressão física?',
    alternativas: [
      'Técnicas de controle físico e imobilização.',
      'Presença física do vigilante devidamente uniformizado e postura preventiva.',
      'Uso de agente químico ou bastão tonfa.',
      'Saque preventivo de arma de fogo.',
    ],
    correta: 1,
    justificativa:
      'A presença ostensiva e uniforme do vigilante, seguida pela verbalização, compõe os primeiros degraus da escalada proporcional.',
    isStarter: true,
  },
  {
    id: 'starter-upfdh-3',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força e Direitos Humanos',
    dificuldade: 'Avançado',
    enunciado:
      'Quando é juridicamente admitido o emprego de força letal (arma de fogo) pelo vigilante em serviço?',
    alternativas: [
      'Para impedir a fuga de alguém que cometeu furto simples sem ameaça a vidas.',
      'Como disparo de advertência para dispersar aglomeração.',
      'Somente em legítima defesa própria ou de terceiros contra agressão injusta, atual ou iminente, com risco real à vida ou integridade física grave, esgotados os meios menos letais.',
      'Sempre que um visitante se recusar a apresentar documento na portaria.',
    ],
    correta: 2,
    justificativa:
      'O uso de arma de fogo é medida extrema, restrita à legítima defesa diante de ameaça letal atual ou iminente, vedados disparos de advertência.',
    isStarter: true,
  },
  {
    id: 'starter-upfdh-4',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força e Direitos Humanos',
    dificuldade: 'Básico',
    enunciado:
      'Conforme a Constituição Federal de 1988 e os princípios de Direitos Humanos aplicados à segurança privada, a abordagem a qualquer cidadão deve pautar-se por:',
    alternativas: [
      'Tratamento diferenciado conforme vestimenta ou condição social.',
      'Respeito à dignidade da pessoa humana, urbanidade, imparcialidade e ausência de discriminação.',
      'Exigência de revista íntima pelo vigilante em qualquer suspeita subjetiva.',
      'Uso imediato de contenção física para demonstração de autoridade.',
    ],
    correta: 1,
    justificativa:
      'O vigilante deve agir com urbanidade, legalidade e respeito irrestrito à dignidade humana, sem qualquer forma de preconceito ou abuso.',
    isStarter: true,
  },
  {
    id: 'starter-upfdh-5',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força e Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'Sobre a prisão em flagrante efetuada por qualquer do povo (art. 301 do Código de Processo Penal), aplica-se ao vigilante que:',
    alternativas: [
      'O vigilante tem o dever legal exclusivo de investigar suspeitos após o fato.',
      'Qualquer cidadão, incluindo o vigilante, pode prender quem quer que seja encontrado em flagrante delito, acionando imediatamente a autoridade policial.',
      'O vigilante pode manter o detido em sala fechada por até 24 horas antes de chamar a polícia.',
      'O vigilante não pode conter ninguém em flagrante delito dentro do posto.',
    ],
    correta: 1,
    justificativa:
      'O art. 301 do CPP faculta a qualquer do povo prender em flagrante delito, devendo a autoridade policial ser acionada de imediato para condução legal.',
    isStarter: true,
  },
];
