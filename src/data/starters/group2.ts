import type { Question } from '../../types';

export const STARTER_GROUP_2: Question[] = [
  // ==========================================================
  // 5. SISTEMA DE SEGURANÇA PÚBLICA E CRIME ORGANIZADO (20 questões)
  // ==========================================================
  {
    id: 'starter-ssp-1',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Básico',
    enunciado:
      'De acordo com o art. 144 da Constituição Federal de 1988, a segurança pública é exercida para a preservação da ordem pública e da incolumidade das pessoas e do patrimônio pelos seguintes órgãos, EXCETO:',
    alternativas: [
      'Polícia Federal e Polícia Rodoviária Federal.',
      'Polícias Civis e Polícias Militares.',
      'Empresas privadas de vigilância patrimonial.',
      'Polícias Penais federal, estaduais e distrital.',
    ],
    correta: 2,
    justificativa:
      'As empresas de vigilância pertencem à segurança privada, que tem natureza complementar e não integra os órgãos estatais do art. 144 da CF.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-2',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual é a principal atribuição constitucional das Polícias Militares nos Estados e no Distrito Federal?',
    alternativas: [
      'Exercer as funções de polícia judiciária da União.',
      'Realizar o policiamento ostensivo e a preservação da ordem pública.',
      'Fiscalizar fronteiras marítimas e emitir passaportes.',
      'Julgar crimes dolosos contra a vida.',
    ],
    correta: 1,
    justificativa:
      'Às Polícias Militares cabem a polícia ostensiva e a preservação da ordem pública; às Polícias Civis cabem as funções de polícia judiciária estadual.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-3',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Intermediário',
    enunciado:
      'No enfrentamento ao crime organizado, como o vigilante patrimonial deve atuar ao notar movimentações atípicas (como veículos observando rotinas de carro-forte ou acessos por dias seguidos)?',
    alternativas: [
      'Abordar sozinho os ocupantes do veículo em via pública armado.',
      'Registrar características (placa, modelo, horários), reforçar a prevenção interna e informar imediatamente a supervisão e a polícia.',
      'Ignorar o fato enquanto não houver invasão física ao muro.',
      'Divulgar fotos dos suspeitos em grupos abertos de mensagens.',
    ],
    correta: 1,
    justificativa:
      'A segurança privada atua como inteligência preventiva observacional, subsidiando as forças públicas sem expor o profissional a confrontos externos.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-4',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Avançado',
    enunciado:
      'Segundo a Lei nº 12.850/2013, considera-se organização criminosa a associação de quantas ou mais pessoas estruturalmente ordenada e caracterizada pela divisão de tarefas para obter vantagem mediante infrações graves?',
    alternativas: [
      '2 (duas) ou mais pessoas.',
      '3 (três) ou mais pessoas.',
      '4 (quatro) ou mais pessoas.',
      '10 (dez) ou mais pessoas.',
    ],
    correta: 2,
    justificativa:
      'O art. 1º, § 1º da Lei nº 12.850/2013 define organização criminosa como a associação de 4 ou mais pessoas com estrutura ordenada e divisão de tarefas.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-5',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Básico',
    enunciado:
      'Qual força policial detém competência constitucional para apurar infrações penais contra a ordem política e social, bens e serviços da União, além de prevenir o tráfico ilícito de entorpecentes e o contrabando?',
    alternativas: [
      'Guarda Municipal.',
      'Polícia Federal.',
      'Corpo de Bombeiros Militar.',
      'Polícia Penal.',
    ],
    correta: 1,
    justificativa:
      'A Polícia Federal exerce atribuições de polícia judiciária da União, polícia marítima, aeroportuária, de fronteiras e controle da segurança privada.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-6',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Básico',
    enunciado:
      'Nos termos da Constituição Federal (art. 144, § 4º), às Polícias Civis, dirigidas por delegados de polícia de carreira, incumbem:',
    alternativas: [
      'O policiamento ostensivo fardado nas ruas e estradas.',
      'As funções de polícia judiciária e a apuração de infrações penais, ressalvada a competência da União e exceto as militares.',
      'Atividades exclusivamente de defesa civil e combate a incêndios.',
      'A guarda exclusiva de presídios federais.',
    ],
    correta: 1,
    justificativa:
      'A Polícia Civil exerce a polícia judiciária investigativa nos Estados e no DF.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-7',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual órgão constitucionalmente previsto no art. 144 tem como missão a execução de atividades de defesa civil além de missões operacionais estaduais de salvamento e combate a sinistros?',
    alternativas: [
      'Polícia Ferroviária Federal.',
      'Corpo de Bombeiros Militar.',
      'Polícia Científica particular.',
      'Receita Federal.',
    ],
    correta: 1,
    justificativa:
      'Os Corpos de Bombeiros Militares integram a segurança pública estadual com foco em combate a incêndios, salvamento e defesa civil.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-8',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual é o papel das Guardas Municipais segundo a Constituição Federal (art. 144, § 8º) e seu estatuto geral?',
    alternativas: [
      'Substituir a Polícia Federal na fiscalização de empresas de vigilância.',
      'Proteção de bens, serviços e instalações municipais, além de atuação preventiva comunitária nos limites legais.',
      'Investigar crimes internacionais e lavagem de dinheiro.',
      'Presidir inquéritos policiais estaduais.',
    ],
    correta: 1,
    justificativa:
      'As Guardas Municipais atuam na proteção municipal preventiva de bens, serviços, logradouros públicos e instalações do município.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-9',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Avançado',
    enunciado:
      'Sobre a modalidade criminosa conhecida como "Novo Cangaço" ou "Domínio de Cidades", contra agências bancárias e bases de valores, qual medida preventiva fortalece a proteção da unidade?',
    alternativas: [
      'Desativar câmeras externas para economizar armazenamento.',
      'Manter sigilo rigoroso de rotinas operacionais, monitorar movimentações suspeitas prévias (levantamento de alvo) e acionar imediatamente os planos de contingência policial.',
      'Confrontar sozinho um grupo fortemente armado na via pública.',
      'Manter todas as portas do cofre destrancadas à noite.',
    ],
    correta: 1,
    justificativa:
      'A prevenção contra ações de crime organizado baseia-se em inteligência prévia, sigilo, proteção perimetral e articulação com forças públicas.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-10',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Básico',
    enunciado:
      'Segundo o art. 144 da Constituição Federal, a segurança pública é dever do Estado, mas também constitui:',
    alternativas: [
      'Atividade exclusiva das empresas de vigilância.',
      'Direito e responsabilidade de todos.',
      'Competência apenas do Poder Judiciário.',
      'Obrigação facultativa dos municípios.',
    ],
    correta: 1,
    justificativa:
      'O texto constitucional afirma expressamente: "A segurança pública, dever do Estado, direito e responsabilidade de todos".',
    isStarter: true,
  },
  {
    id: 'starter-ssp-11',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual órgão constitucionalmente previsto é responsável pelo patrulhamento ostensivo das rodovias federais?',
    alternativas: [
      'Polícia Civil.',
      'Polícia Rodoviária Federal (PRF).',
      'Guarda Portuária.',
      'Polícia Penal.',
    ],
    correta: 1,
    justificativa:
      'A PRF realiza o patrulhamento ostensivo das rodovias federais, combatendo também o tráfico de armas, drogas e roubo de cargas.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-12',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Intermediário',
    enunciado:
      'O recrutamento interno ("olheiro" ou informante) por quadrilhas para facilitar roubo de cargas ou invasão de condomínios ilustra a importância de:',
    alternativas: [
      'Compartilhar senhas e escalas abertamente com terceiros.',
      'Sigilo profissional, controle de acesso rigoroso e atenção a abordagens suspeitas por estranhos buscando informações sobre o posto.',
      'Desativar o controle de visitantes conhecidos.',
      'Evitar registrar entradas de prestadores.',
    ],
    correta: 1,
    justificativa:
      'Organizações criminosas frequentemente tentam cooptar ou extrair informações de trabalhadores do posto; a discrição neutraliza essa tática.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-13',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Avançado',
    enunciado:
      'De acordo com a Lei nº 14.967/2024 e o Decreto nº 13.012/2026, como se dá a integração entre segurança privada e segurança pública?',
    alternativas: [
      'Por subordinação hierárquica do delegado ao vigilante.',
      'Por atuação complementar da segurança privada, cooperação informacional e observância do controle exercido pela Polícia Federal.',
      'Por permissão para vigilantes emitirem mandados de prisão.',
      'Por substituição das polícias estaduais em eventos públicos.',
    ],
    correta: 1,
    justificativa:
      'A segurança privada coopera com as forças estatais mantendo clara separação de competências legais.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-14',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Básico',
    enunciado:
      'Às Polícias Penais (incluídas no art. 144 da CF pela Emenda Constitucional nº 104/2019) cabe:',
    alternativas: [
      'A segurança dos estabelecimentos penais.',
      'A fiscalização de empresas de segurança privada.',
      'O policiamento de fronteiras aéreas.',
      'A investigação de crimes tributários.',
    ],
    correta: 0,
    justificativa:
      'As Polícias Penais federal, estaduais e distrital são responsáveis pela segurança dos estabelecimentos prisionais.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-15',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual prática ilícita consiste em ocultar ou dissimular a natureza, origem, localização ou propriedade de bens e valores provenientes de infrações penais, frequentemente combatida no controle do crime organizado?',
    alternativas: [
      'Prevenção de perdas.',
      'Lavagem de dinheiro (Lei nº 9.613/1998).',
      'Auditoria patrimonial lícita.',
      'Transporte regular de valores.',
    ],
    correta: 1,
    justificativa:
      'A lavagem de capitais busca dar aparência lícita a recursos originados de crimes como tráfico, roubos e corrupção.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-16',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Básico',
    enunciado:
      'Quais são os telefones nacionais de emergência para acionar respectivamente a Polícia Militar, o SAMU e o Corpo de Bombeiros?',
    alternativas: [
      '100, 181 e 199.',
      '190, 192 e 193.',
      '191, 194 e 197.',
      '153, 180 e 198.',
    ],
    correta: 1,
    justificativa:
      '190 aciona a Polícia Militar, 192 aciona o SAMU (atendimento médico pré-hospitalar) e 193 aciona o Corpo de Bombeiros.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-17',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Intermediário',
    enunciado:
      'A "engenharia social" aplicada por criminosos para invadir empresas ou condomínios consiste em:',
    alternativas: [
      'Quebrar o muro com ferramentas hidráulicas pesadas.',
      'Manipular psicologicamente porteiros, vigilantes ou funcionários (fingindo ser técnico, entregador ou parente) para obter acesso ou informações sem autorização.',
      'Utilizar bloqueador de sinal de satélite.',
      'Cortar a rede elétrica da rua.',
    ],
    correta: 1,
    justificativa:
      'A engenharia social explora a boa-fé ou pressa humana; confirmar sempre a autorização com o responsável interno bloqueia esse golpe.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-18',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Avançado',
    enunciado:
      'Em caso de abordagem de criminosos contra veículo de transporte de carga acompanhado por escolta armada, a doutrina operacional visa prioritariamente:',
    alternativas: [
      'Abandonar a carga imediatamente sem acionar a central.',
      'Preservar vidas, manter comunicação e rastreamento com a central/PRF/PM e executar evasão ou defesa técnica conforme treinamento específico.',
      'Realizar perseguição solitária dentro de áreas residenciais sem aviso.',
      'Desligar todos os rastreadores do veículo.',
    ],
    correta: 1,
    justificativa:
      'A integração com centrais de monitoramento e forças policiais de rodovia (PRF/PM) é decisiva contra quadrilhas de roubo de cargas.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-19',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Básico',
    enunciado:
      'O SUSP (Sistema Único de Segurança Pública — Lei nº 13.675/2018) tem como finalidade:',
    alternativas: [
      'Extinção das polícias estaduais.',
      'Promover a preservação da ordem pública e a proteção das pessoas por meio da atuação conjunta, coordenada, sistêmica e integrada dos órgãos de segurança e defesa social.',
      'Privatizar todas as delegacias de polícia.',
      'Transferir o controle de armas da PF para empresas privadas.',
    ],
    correta: 1,
    justificativa:
      'O SUSP integra União, Estados, DF e Municípios para planejamento, inteligência e ações coordenadas de segurança pública.',
    isStarter: true,
  },
  {
    id: 'starter-ssp-20',
    ownerId: 'starter',
    disciplina: 'Sistema de Segurança Pública e Crime Organizado',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao identificar crime cibernético ou tentativa de golpe envolvendo fraudes na portaria (ex.: falso boleto, clonagem de tag/controle ou invasão de sistema), o vigilante deve:',
    alternativas: [
      'Apagar todos os registros de câmera do dia.',
      'Preservar os logs e imagens do CFTV, registrar o ocorrido e orientar o responsável legal a registrar boletim de ocorrência na Polícia Civil.',
      'Tentar invadir o dispositivo do suspeito por conta própria.',
      'Ignorar por não se tratar de arrombamento físico.',
    ],
    correta: 1,
    justificativa:
      'Registros eletrônicos e imagens preservadas são provas essenciais para investigação policial de fraudes e crimes digitais.',
    isStarter: true,
  },

  // ==========================================================
  // 6. PREVENÇÃO E COMBATE A INCÊNDIO (20 questões)
  // ==========================================================
  {
    id: 'starter-pci-1',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Básico',
    enunciado:
      'Incêndios envolvendo equipamentos elétricos energizados (como painéis de força, transformadores e computadores ligados) pertencem a qual classe de incêndio?',
    alternativas: ['Classe A.', 'Classe B.', 'Classe C.', 'Classe D.'],
    correta: 2,
    justificativa:
      'A Classe C compreende equipamentos elétricos energizados, exigindo agentes extintores não condutores como CO2 ou Pó Químico Seco.',
    isStarter: true,
  },
  {
    id: 'starter-pci-2',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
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
      'O Triângulo do Fogo é formado por combustível, comburente (oxigênio) e calor; o combate visa eliminar ao menos um desses elementos.',
    isStarter: true,
  },
  {
    id: 'starter-pci-3',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'Em caso de princípio de incêndio em líquidos inflamáveis (Classe B, como gasolina ou óleo), por que NÃO se deve utilizar jato pleno de água pressurizada?',
    alternativas: [
      'Porque a água resfria demais o ambiente e danifica o piso.',
      'Porque o líquido inflamável geralmente flutua na água, podendo espalhar as chamas.',
      'Porque a água gera oxigênio puro em contato com derivados de petróleo.',
      'Porque extintores de água só funcionam em ambientes abertos.',
    ],
    correta: 1,
    justificativa:
      'A água em jato pleno pode projetar e espalhar o combustível líquido em chamas, ampliando o foco de incêndio.',
    isStarter: true,
  },
  {
    id: 'starter-pci-4',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual método de extinção de incêndio consiste em retirar ou reduzir a concentração de oxigênio (comburente) em torno do material em chamas?',
    alternativas: [
      'Resfriamento.',
      'Abafamento.',
      'Isolamento.',
      'Quebra da reação em cadeia por água.',
    ],
    correta: 1,
    justificativa:
      'O abafamento impede o contato do combustível com o oxigênio do ar, interrompendo a combustão.',
    isStarter: true,
  },
  {
    id: 'starter-pci-5',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Avançado',
    enunciado:
      'Durante uma ronda preventiva no prédio, qual irregularidade em equipamentos de combate a incêndio o vigilante deve registrar e comunicar imediatamente?',
    alternativas: [
      'Extintores despressurizados, lacre rompido, validade vencida ou saídas de emergência obstruídas.',
      'Presença de luz de emergência acesa após queda de energia.',
      'Sinalização fotoluminescente visível acima dos hidrantes.',
      'Portas corta-fogo mantidas fechadas sem cadeado.',
    ],
    correta: 0,
    justificativa:
      'Rotas de fuga obstruídas ou extintores inoperantes colocam em risco toda a edificação e exigem registro e correção imediatos.',
    isStarter: true,
  },
  {
    id: 'starter-pci-6',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Básico',
    enunciado:
      'Os incêndios que ocorrem em materiais sólidos combustíveis comuns que deixam resíduos/brasas (como madeira, papel, tecido e borracha) pertencem à:',
    alternativas: ['Classe A.', 'Classe B.', 'Classe C.', 'Classe K.'],
    correta: 0,
    justificativa:
      'A Classe A engloba combustíveis sólidos que queimam em superfície e profundidade, deixando brasas e cinzas.',
    isStarter: true,
  },
  {
    id: 'starter-pci-7',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'No Tetraedro do Fogo, além de combustível, comburente e calor, qual é o quarto elemento adicionado pela teoria moderna da combustão?',
    alternativas: [
      'Umidade relativa.',
      'Reação em cadeia.',
      'Pressão atmosférica.',
      'Iluminação artificial.',
    ],
    correta: 1,
    justificativa:
      'A reação em cadeia mantém a combustão autossustentada; agentes como o Pó Químico Seco atuam também quebrando essa reação.',
    isStarter: true,
  },
  {
    id: 'starter-pci-8',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Básico',
    enunciado:
      'Qual agente extintor atua principalmente por RESFRIAMENTO e é o mais indicado para incêndios Classe A (papel, madeira, tecidos)?',
    alternativas: [
      'Água pressurizada (AP).',
      'Gás carbônico (CO2) exclusivamente em áreas abertas com vento forte.',
      'Areia seca apenas.',
      'Álcool etílico.',
    ],
    correta: 0,
    justificativa:
      'A água absorve calor com alta eficiência, reduzindo a temperatura abaixo do ponto de combustão dos materiais sólidos Classe A.',
    isStarter: true,
  },
  {
    id: 'starter-pci-9',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao utilizar um extintor de Gás Carbônico (CO2) para combater um princípio de incêndio em equipamento elétrico, qual cuidado físico de segurança o operador deve ter ao segurar o difusor?',
    alternativas: [
      'Segurar diretamente na parte metálica do bocal congelante.',
      'Segurar sempre pela empunhadura isolada (punho plástico) do difusor para evitar queimaduras por frio extremo (-78 °C).',
      'Apontar o jato contra o rosto de colegas próximos.',
      'Usar em sala totalmente fechada sem sair após a extinção.',
    ],
    correta: 1,
    justificativa:
      'O CO2 expande em altíssima velocidade e resfria drasticamente o difusor, podendo causar queimadura térmica por congelamento se segurado fora do punho isolante.',
    isStarter: true,
  },
  {
    id: 'starter-pci-10',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Avançado',
    enunciado:
      'Qual classe de incêndio envolve metais pirofóricos combustíveis (como magnésio, titânio, sódio e potássio) e exige agentes especiais secos?',
    alternativas: ['Classe A.', 'Classe B.', 'Classe D.', 'Classe K.'],
    correta: 2,
    justificativa:
      'Metais combustíveis pertencem à Classe D; água ou CO2 comuns podem reagir violentamente com eles.',
    isStarter: true,
  },
  {
    id: 'starter-pci-11',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'Incêndios em óleos e gorduras vegetais ou animais utilizados em cozinhas industriais pertencem à:',
    alternativas: ['Classe A.', 'Classe C.', 'Classe D.', 'Classe K.'],
    correta: 3,
    justificativa:
      'A Classe K envolve óleos e gorduras de cozinha em altas temperaturas, exigindo extintores específicos (acetato de potássio) por saponificação e resfriamento.',
    isStarter: true,
  },
  {
    id: 'starter-pci-12',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Básico',
    enunciado:
      'Quais são os três processos básicos de propagação do calor durante um incêndio em edificações?',
    alternativas: [
      'Evaporação, congelamento e fissão.',
      'Condução, convecção e irradiação.',
      'Compressão, filtração e decantação.',
      'Reflexão, refração e difração.',
    ],
    correta: 1,
    justificativa:
      'O calor se propaga através de sólidos (condução), massas de ar/fumaça aquecida ascendentes (convecção) e ondas eletromagnéticas (irradiação).',
    isStarter: true,
  },
  {
    id: 'starter-pci-13',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'O método de extinção denominado ISOLAMENTO (ou retirada do material) consiste em:',
    alternativas: [
      'Jogar água fria sobre o foco principal.',
      'Retirar o material combustível próximo às chamas ou fechar a válvula de gás que alimenta o fogo.',
      'Cobrir a chama com manta úmida.',
      'Ventilar o ambiente abrindo todas as janelas.',
    ],
    correta: 1,
    justificativa:
      'Isolar significa separar ou interromper o suprimento de combustível para impedir que o fogo continue ou se alastre.',
    isStarter: true,
  },
  {
    id: 'starter-pci-14',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Básico',
    enunciado:
      'Ao checar um extintor de Pó Químico Seco (PQS ABC) durante a inspeção de rotina, o ponteiro do manômetro deve estar apontando para qual faixa?',
    alternativas: [
      'Faixa vermelha (descarregado).',
      'Faixa verde (pressão adequada de operação).',
      'Faixa preta (excesso crítico).',
      'Fora da escala.',
    ],
    correta: 1,
    justificativa:
      'O ponteiro na faixa verde indica pressão operacional normal do gás propelente no cilindro.',
    isStarter: true,
  },
  {
    id: 'starter-pci-15',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Avançado',
    enunciado:
      'Ao acionar um extintor portátil frente a um foco inicial de incêndio, o vigilante deve posicionar-se:',
    alternativas: [
      'De costas para a saída de emergência e contra o vento/fumaça.',
      'A favor do vento (com o vento pelas costas), mantendo uma rota de fuga livre atrás de si e direcionando o jato à base das chamas em movimento de leque.',
      'Exatamente dentro da nuvem densa de fumaça tóxica.',
      'A menos de 30 centímetros do combustível líquido.',
    ],
    correta: 1,
    justificativa:
      'Manter vento pelas costas e rota de escape livre protege o operador contra fumaça e eventual avanço rápido do fogo.',
    isStarter: true,
  },
  {
    id: 'starter-pci-16',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'Por que o ponto de fulgor é diferente do ponto de combustão de um líquido inflamável?',
    alternativas: [
      'No ponto de fulgor, os vapores geram apenas um lampejo momentâneo com fonte externa de calor e se apagam sem sustentação; no ponto de combustão, a queima torna-se contínua.',
      'São exatamente a mesma temperatura para qualquer substância.',
      'O ponto de combustão é sempre menor que o ponto de fulgor.',
      'O ponto de fulgor ocorre sem a presença de oxigênio.',
    ],
    correta: 0,
    justificativa:
      'Compreender pontos de fulgor, combustão e ignição explica por que líquidos voláteis (como gasolina) inflamam com mínima faísca.',
    isStarter: true,
  },
  {
    id: 'starter-pci-17',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Básico',
    enunciado:
      'Qual a função da Porta Corta-Fogo (PCF) instalada nas escadas de emergência de edifícios?',
    alternativas: [
      'Permanecer trancada com cadeado e corrente para impedir passagem.',
      'Compartimentar fumaça, calor e chamas por tempo normatizado, mantendo a escada segura para evacuação.',
      'Substituir os detectores de fumaça.',
      'Servir de depósito de caixas e materiais de limpeza.',
    ],
    correta: 1,
    justificativa:
      'Portas corta-fogo nunca devem ser trancadas com cadeados nem calçadas abertas; precisam fechar automaticamente sem obstruções.',
    isStarter: true,
  },
  {
    id: 'starter-pci-18',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Intermediário',
    enunciado:
      'Em um ambiente tomado por fumaça densa durante incêndio, qual técnica favorece a saída com menor inalação de gases tóxicos?',
    alternativas: [
      'Caminhar totalmente ereto inspirando profundamente.',
      'Deslocar-se agachado próximo ao piso (onde o ar tende a estar mais limpo e menos quente), protegendo nariz e boca.',
      'Correr de volta para pegar elevadores.',
      'Abrir todas as portas internas sem testar a temperatura da maçaneta.',
    ],
    correta: 1,
    justificativa:
      'Fumaça e gases quentes acumulam-se na parte superior do ambiente; deslocar-se próximo ao solo aumenta visibilidade e oxigenação.',
    isStarter: true,
  },
  {
    id: 'starter-pci-19',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Avançado',
    enunciado:
      'Qual é o extintor mais versátil para guaritas e escritórios por atuar com eficiência em incêndios das classes A (sólidos), B (líquidos) e C (elétricos)?',
    alternativas: [
      'Água pressurizada (AP).',
      'Pó Químico Seco multipropósito (PQS ABC).',
      'Espuma mecânica exclusivamente.',
      'Balde de água salgada.',
    ],
    correta: 1,
    justificativa:
      'O pó ABC (à base de fosfato monoamônico) combate sólidos, líquidos inflamáveis e equipamentos energizados com segurança.',
    isStarter: true,
  },
  {
    id: 'starter-pci-20',
    ownerId: 'starter',
    disciplina: 'Prevenção e Combate a Incêndio',
    dificuldade: 'Básico',
    enunciado:
      'Ao detectar cheiro forte de gás liquefeito de petróleo (GLP) vazando em uma copa ou cozinha fechada do prédio, o que NÃO se deve fazer em hipótese alguma?',
    alternativas: [
      'Fechar o registro do gás e abrir portas e janelas para ventilar.',
      'Acionar interruptores de luz elétrica, acender fósforos ou utilizar celular no local saturado de gás.',
      'Afastar pessoas do ambiente e acionar o Corpo de Bombeiros (193) se persistir.',
      'Interromper a energia no quadro geral externo se seguro.',
    ],
    correta: 1,
    justificativa:
      'Qualquer centelha elétrica (inclusive ao ligar ou desligar interruptor de lâmpada) pode detonar a mistura gás-ar confinada.',
    isStarter: true,
  },

  // ==========================================================
  // 7. PRIMEIROS SOCORROS (20 questões)
  // ==========================================================
  {
    id: 'starter-ps-1',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao prestar primeiros socorros a uma vítima de acidente com suspeita de trauma na coluna cervical, qual deve ser a conduta prioritária do vigilante?',
    alternativas: [
      'Sentar a vítima imediatamente e oferecer água.',
      'Retirar a vítima do local carregando-a pelos braços.',
      'Sinalizar a área, acionar o socorro especializado (192/193) e não movimentar a vítima, salvo risco iminente.',
      'Remover capacete ou acessórios apertados com movimentos rápidos.',
    ],
    correta: 2,
    justificativa:
      'Movimentar vítima com suspeita de lesão medular pode agravar irreversivelmente o quadro; estabilização e acionamento do resgate são prioritários.',
    isStarter: true,
  },
  {
    id: 'starter-ps-2',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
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
      'Na parada cardiorrespiratória, compressões torácicas de alta qualidade e acionamento precoce do resgate aumentam decisivamente a chance de sobrevida.',
    isStarter: true,
  },
  {
    id: 'starter-ps-3',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Básico',
    enunciado:
      'Qual é o procedimento inicial mais indicado e seguro para conter uma hemorragia externa em um membro (braço ou perna)?',
    alternativas: [
      'Lavar o ferimento com álcool e aplicar pó de café.',
      'Realizar compressão direta firme sobre o ferimento utilizando pano limpo ou gaze estéril e luvas de proteção.',
      'Retirar objetos encravados no corte antes de chamar socorro.',
      'Aplicar gelo diretamente dentro da ferida aberta.',
    ],
    correta: 1,
    justificativa:
      'A compressão direta com proteção (luvas e curativo limpo) é o método padrão inicial para controle de sangramentos externos.',
    isStarter: true,
  },
  {
    id: 'starter-ps-4',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Básico',
    enunciado:
      'Em caso de queimadura térmica recente de primeiro ou segundo grau em área pequena da pele, qual a medida correta de primeiros socorros?',
    alternativas: [
      'Aplicar pasta de dente, manteiga ou óleo sobre a lesão.',
      'Resfriar o local com água corrente em temperatura ambiente/fria por alguns minutos e cobrir com pano limpo sem estourar bolhas.',
      'Perfurar todas as bolhas com agulha para secar mais rápido.',
      'Colocar gelo diretamente sobre a pele queimada.',
    ],
    correta: 1,
    justificativa:
      'Água corrente limpa reduz o calor residual nos tecidos; pomadas caseiras contaminam e agravam a queimadura.',
    isStarter: true,
  },
  {
    id: 'starter-ps-5',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao identificar uma pessoa consciente sofrendo engasgo grave (obstrução total de vias aéreas, incapaz de falar ou tossir), qual manobra de desobstrução deve ser aplicada em adultos?',
    alternativas: [
      'Oferecer um copo de água para ajudar a descer.',
      'Manobra de Heimlich (compressões abdominais para dentro e para cima).',
      'Deitar a pessoa de barriga para cima e massagear os pés.',
      'Introduzir os dedos às cegas na garganta da vítima.',
    ],
    correta: 1,
    justificativa:
      'As compressões abdominais (manobra de Heimlich) geram pressão positiva capaz de expelir o corpo estranho das vias aéreas.',
    isStarter: true,
  },
  {
    id: 'starter-ps-6',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Básico',
    enunciado:
      'Antes de aproximar-se de qualquer vítima de acidente (como choque elétrico, atropelamento ou queda), qual é o PRIMEIRO passo obrigatório da avaliação inicial?',
    alternativas: [
      'Iniciar respiração boca a boca imediatamente.',
      'Avaliar a segurança da cena para não se tornar uma segunda vítima.',
      'Remover o calçado da vítima.',
      'Pedir documentos da vítima para o livro de ocorrências.',
    ],
    correta: 1,
    justificativa:
      'A segurança do socorrista e da cena vem sempre em primeiro lugar (ex.: desligar energia antes de tocar vítima eletrocutada).',
    isStarter: true,
  },
  {
    id: 'starter-ps-7',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Intermediário',
    enunciado:
      'Durante uma crise convulsiva (epiléptica) presenciada no posto de serviço, qual conduta está CORRETA?',
    alternativas: [
      'Colocar colher, dedos ou pano à força dentro da boca da vítima para segurar a língua.',
      'Proteger a cabeça da vítima contra choques no solo, afastar objetos ao redor, afrouxar roupas apertadas, não conter os movimentos e colocá-la de lado após cessarem os abalos.',
      'Jogar água fria no rosto e tentar sentar a pessoa à força.',
      'Oferecer medicação oral durante a convulsão.',
    ],
    correta: 1,
    justificativa:
      'Nunca se deve introduzir objetos na boca nem segurar os membros; proteger a cabeça e aguardar a crise passar com segurança é o protocolo.',
    isStarter: true,
  },
  {
    id: 'starter-ps-8',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Básico',
    enunciado:
      'Qual a frequência e profundidade recomendadas para as compressões torácicas (RCP) em adultos segundo as diretrizes atuais de atendimento pré-hospitalar?',
    alternativas: [
      '20 a 30 compressões por minuto, bem superficiais.',
      '100 a 120 compressões por minuto, com profundidade de 5 a 6 cm, permitindo o retorno completo do tórax.',
      '200 compressões por minuto sem retorno do tórax.',
      '10 compressões por minuto intercaladas com água.',
    ],
    correta: 1,
    justificativa:
      'A cadência de 100 a 120/min com profundidade adequada garante perfusão cerebral e coronariana mínima até a chegada do socorro.',
    isStarter: true,
  },
  {
    id: 'starter-ps-9',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Intermediário',
    enunciado:
      'Diante de uma vítima com fratura exposta (osso rompendo a pele) em um membro, o vigilante deve:',
    alternativas: [
      'Empurrar o osso de volta para dentro do ferimento e amarrar com força.',
      'Não tentar recolocar o osso no lugar; cobrir o ferimento com pano estéril/limpo, imobilizar na posição encontrada se possível e acionar o SAMU/Bombeiros.',
      'Lavar com solvente químico.',
      'Fazer a vítima caminhar até a guarita.',
    ],
    correta: 1,
    justificativa:
      'Tentar reduzir fratura exposta agrava lesões vasculares e nervosas e aumenta o risco de infecção grave.',
    isStarter: true,
  },
  {
    id: 'starter-ps-10',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Avançado',
    enunciado:
      'Qual é a função do Desfibrilador Externo Automático (DEA) disponível em shoppings, aeroportos e grandes empresas?',
    alternativas: [
      'Aplicar choque indiscriminado em qualquer pessoa desmaiada.',
      'Analisar automaticamente o ritmo cardíaco da vítima em parada cardiorrespiratória e orientar por voz se há indicação segura de choque.',
      'Medir a glicemia e a pressão arterial apenas.',
      'Substituir as compressões torácicas desde o início sem ligar o aparelho.',
    ],
    correta: 1,
    justificativa:
      'O DEA é seguro e projetado para uso por socorristas treinados ou leigos: só libera descarga elétrica se detectar ritmo chocável.',
    isStarter: true,
  },
  {
    id: 'starter-ps-11',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Básico',
    enunciado:
      'Em caso de desmaio (síncope) simples em local abafado, sem suspeita de trauma, após verificar que a pessoa respira normalmente, recomenda-se:',
    alternativas: [
      'Levantar a vítima rapidamente em pé.',
      'Deitar a vítima em local ventilado, afrouxar roupas junto ao pescoço e elevar ligeiramente suas pernas (cerca de 30 cm) para facilitar o retorno sanguíneo cerebral.',
      'Dar tapas fortes no rosto e oferecer álcool para cheirar.',
      'Dar líquidos imediatamente enquanto ainda estiver desacordada.',
    ],
    correta: 1,
    justificativa:
      'A posição de decúbito dorsal com leve elevação dos membros inferiores restabelece o fluxo sanguíneo cerebral sem risco de queda.',
    isStarter: true,
  },
  {
    id: 'starter-ps-12',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Intermediário',
    enunciado:
      'Quando uma vítima apresenta sangramento nasal (epistaxe) sem trauma craniano grave, qual é a posição correta da cabeça?',
    alternativas: [
      'Inclinar a cabeça totalmente para trás para o sangue descer pela garganta.',
      'Manter a vítima sentada com a cabeça levemente inclinada PARA FRENTE e comprimir a parte macia do nariz por alguns minutos.',
      'Deitar a vítima de barriga para cima sem comprimir.',
      'Introduzir algodão seco em excesso com força na garganta.',
    ],
    correta: 1,
    justificativa:
      'Inclinar para frente evita deglutição ou aspiração de sangue para as vias aéreas.',
    isStarter: true,
  },
  {
    id: 'starter-ps-13',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual equipamento de proteção individual (EPI) básico o vigilante deve utilizar sempre que tiver contato potencial com sangue ou fluidos corporais ao prestar socorro?',
    alternativas: [
      'Apenas boné e coturno.',
      'Luvas descartáveis de procedimento (látex/nitrílica) e, se aplicável, máscara/óculos.',
      'Protetor auricular de tiro apenas.',
      'Nenhum EPI é necessário em primeiros socorros.',
    ],
    correta: 1,
    justificativa:
      'A biossegurança protege o socorrista e a vítima contra transmissão de agentes infecciosos.',
    isStarter: true,
  },
  {
    id: 'starter-ps-14',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Avançado',
    enunciado:
      'Em hemorragia arterial grave e incontrolável em extremidade (jato pulsátil intenso) quando a compressão direta falha ou em cenário de múltiplas vítimas/risco crítico, qual recurso pode ser aplicado por socorrista capacitado?',
    alternativas: [
      'Compressão frouxa com papel higiênico.',
      'Torniquete tático comercial posicionado corretamente acima do ferimento (entre o corte e o tronco), registrando o horário de aplicação.',
      'Cauterização com ferro quente.',
      'Amarrar barbante fino diretamente no pescoço.',
    ],
    correta: 1,
    justificativa:
      'O torniquete comercial bem aplicado e com horário registrado salva vidas em hemorragias exsanguinantes de membros.',
    isStarter: true,
  },
  {
    id: 'starter-ps-15',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Básico',
    enunciado:
      'Qual sinal clássico pode indicar um Acidente Vascular Cerebral (AVC / derrame) em evolução — regra mnemônica SAMU (Sorriso, Abraço, Música, Urgência)?',
    alternativas: [
      'Apenas sede leve após corrida.',
      'Assimetria súbita no sorriso/boca torta, perda de força em um lado do corpo (braço caído) e fala enrolada ou confusa.',
      'Coceira na palma da mão esquerda apenas.',
      'Dor leve no tornozelo após entorse.',
    ],
    correta: 1,
    justificativa:
      'Reconhecer boca torta, fraqueza unilateral e fala alterada permite acionar o 192 dentro da janela crítica de tratamento.',
    isStarter: true,
  },
  {
    id: 'starter-ps-16',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Intermediário',
    enunciado:
      'Se um objeto cortante (como uma faca ou pedaço de vidro) estiver encravado no abdômen ou tórax da vítima, o socorrista deve:',
    alternativas: [
      'Arrancar o objeto imediatamente para limpar o local.',
      'NÃO retirar o objeto; estabilizá-lo com curativos ao redor para evitar movimentação e acionar emergência imediatamente.',
      'Empurrar o objeto mais fundo para estancar o sangue.',
      'Oferecer água e alimento.',
    ],
    correta: 1,
    justificativa:
      'O objeto encravado pode estar tamponando vasos sanguíneos internos; retirá-lo sem ambiente cirúrgico pode provocar hemorragia fatal.',
    isStarter: true,
  },
  {
    id: 'starter-ps-17',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Básico',
    enunciado:
      'Em uma vítima inconsciente que RESPIRA normalmente e NÃO possui suspeita de trauma na coluna, qual postura reduz o risco de obstrução pela língua ou aspiração de vômito?',
    alternativas: [
      'Deitada de bruços com o rosto pressionado no chão.',
      'Posição Lateral de Segurança (PLS).',
      'Sentada com a cabeça caída para frente.',
      'De pé apoiada na parede.',
    ],
    correta: 1,
    justificativa:
      'A Posição Lateral de Segurança mantém a via aérea pérvia e permite drenagem natural de secreções enquanto aguarda o resgate.',
    isStarter: true,
  },
  {
    id: 'starter-ps-18',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao acionar o serviço de emergência médica (SAMU 192) por telefone, quais informações objetivas aceleram o envio da ambulância?',
    alternativas: [
      'Apenas gritar "venham rápido" e desligar a chamada.',
      'Endereço exato com ponto de referência, número de vítimas, estado aparente (consciência/respiração/sangramento) e telefone de contato.',
      'Opinião pessoal sobre quem foi o culpado pelo acidente.',
      'Histórico escolar da vítima.',
    ],
    correta: 1,
    justificativa:
      'Localização precisa e triagem clara permitem à central médica enviar a unidade adequada (básica ou avançada) sem atraso.',
    isStarter: true,
  },
  {
    id: 'starter-ps-19',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Avançado',
    enunciado:
      'Em caso de acidente com substância química corrosiva líquida atingindo os olhos de um trabalhador na indústria, a conduta imediata é:',
    alternativas: [
      'Pingar colírio anestésico ou vinagre.',
      'Lavar imediatamente o olho afetado com água corrente limpa em abundância (de dentro para fora, sem contaminar o olho são) por pelo menos 15 minutos e encaminhar ao socorro médico.',
      'Esfregar os olhos com pano seco.',
      'Cobrir com pomada hidratante.',
    ],
    correta: 1,
    justificativa:
      'A irrigação contínua imediata dilui e remove o agente químico, reduzindo o risco de cegueira permanente.',
    isStarter: true,
  },
  {
    id: 'starter-ps-20',
    ownerId: 'starter',
    disciplina: 'Primeiros Socorros',
    dificuldade: 'Básico',
    enunciado:
      'Qual conjunto descreve sinais clássicos de estado de choque hipovolêmico (perda severa de sangue ou líquidos)?',
    alternativas: [
      'Pele corada, quente e pressão arterial elevada.',
      'Pele pálida, fria e pegajosa, suor frio, pulso rápido e fraco, respiração acelerada e confusão ou tontura.',
      'Sono tranquilo e temperatura estável.',
      'Aumento súbito da força muscular.',
    ],
    correta: 1,
    justificativa:
      'Reconhecer os sinais precoces de choque exige acionar resgate imediato (192/193), conter sangramentos e proteger a vítima contra perda de calor.',
    isStarter: true,
  },

  // ==========================================================
  // 8. EDUCAÇÃO FÍSICA (20 questões)
  // ==========================================================
  {
    id: 'starter-ef-1',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Básico',
    enunciado:
      'Por que o condicionamento físico regular e o alongamento são recomendados na preparação e rotina do vigilante?',
    alternativas: [
      'Para substituir o uso de equipamentos de proteção individual no posto.',
      'Para prevenir lesões musculoesqueléticas, combater o sedentarismo em longas jornadas em pé e manter prontidão para emergências.',
      'Apenas para estética do uniforme durante o expediente.',
      'Para dispensar exames médicos periódicos exigidos por lei.',
    ],
    correta: 1,
    justificativa:
      'A atividade física melhora resistência cardiorrespiratória, postura e capacidade de resposta física em situações críticas.',
    isStarter: true,
  },
  {
    id: 'starter-ef-2',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Básico',
    enunciado:
      'Em postos de serviço onde o vigilante permanece longos períodos em pé (posição ortostática), qual cuidado ergonômico auxilia na redução da fadiga e dores lombares?',
    alternativas: [
      'Manter os joelhos totalmente travados e o tronco curvado para frente.',
      'Alternar discretamente o apoio do peso entre os pés, manter a coluna alinhada e usar calçado adequado.',
      'Carregar o cinto de guarnição excessivamente frouxo sobre os quadris.',
      'Evitar beber água durante todo o turno de 12 horas.',
    ],
    correta: 1,
    justificativa:
      'Boa postura, alternância de apoio e calçado apropriado reduzem sobrecarga circulatória e articular durante o turno.',
    isStarter: true,
  },
  {
    id: 'starter-ef-3',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual componente da aptidão física é mais exigido quando o vigilante precisa percorrer rapidamente um grande perímetro ou subir vários lances de escada em uma ocorrência real?',
    alternativas: [
      'Flexibilidade passiva exclusiva.',
      'Resistência aeróbica e capacidade cardiorrespiratória.',
      'Força máxima isométrica de punho apenas.',
      'Equilíbrio estático em superfície reduzida.',
    ],
    correta: 1,
    justificativa:
      'A resistência cardiorrespiratória permite deslocamentos rápidos sem perda imediata de lucidez, coordenação motora e controle da respiração.',
    isStarter: true,
  },
  {
    id: 'starter-ef-4',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Intermediário',
    enunciado:
      'Antes de iniciar exercícios intensos ou práticas de defesa pessoal na instrução, a realização de aquecimento adequado tem como objetivo:',
    alternativas: [
      'Esgotar a energia muscular antes do treino principal.',
      'Elevar gradualmente a temperatura corporal, lubrificar articulações e preparar o sistema cardiovascular, reduzindo risco de estiramentos.',
      'Substituir a hidratação após a atividade.',
      'Aumentar a rigidez dos tendões para evitar movimentos rápidos.',
    ],
    correta: 1,
    justificativa:
      'O aquecimento prepara músculos, tendões e coração para esforços súbitos, prevenindo lesões agudas.',
    isStarter: true,
  },
  {
    id: 'starter-ef-5',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Avançado',
    enunciado:
      'Para o vigilante que atua em escalas noturnas (ex.: 12x36), qual hábito contribui para preservar a saúde ocupacional e o desempenho físico?',
    alternativas: [
      'Consumir grandes quantidades de cafeína ao término do turno para dormir melhor.',
      'Manter rotina regular de sono em ambiente escuro, alimentação equilibrada e hidratação contínua.',
      'Realizar refeições muito pesadas e gordurosas imediatamente antes da ronda noturna.',
      'Dormir menos de 4 horas entre plantões para ganhar produtividade.',
    ],
    correta: 1,
    justificativa:
      'A higiene do sono e a alimentação leve evitam sonolência crítica na madrugada e reduzem o desgaste metabólico do trabalho em turnos.',
    isStarter: true,
  },
  {
    id: 'starter-ef-6',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Básico',
    enunciado:
      'Ao precisar erguer um objeto pesado do chão (como uma caixa de suprimentos ou cone pesado) no posto, qual a postura correta para proteger a coluna vertebral?',
    alternativas: [
      'Curvar totalmente as costas mantendo as pernas esticadas e travadas.',
      'Flexionar os joelhos, manter a coluna reta/neutra, aproximar a carga do corpo e usar a força das pernas para levantar.',
      'Torcer o tronco bruscamente enquanto levanta com um único braço.',
      'Puxar com impulso rápido da região lombar.',
    ],
    correta: 1,
    justificativa:
      'Usar a musculatura das coxas e manter a coluna alinhada evita hérnias de disco e lombalgias agudas.',
    isStarter: true,
  },
  {
    id: 'starter-ef-7',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Básico',
    enunciado:
      'Qual papel desempenha o alongamento leve realizado durante pausas ou após a jornada de trabalho do vigilante?',
    alternativas: [
      'Aumentar a rigidez muscular e dores nos ombros.',
      'Aliviar tensões musculares acumuladas, melhorar a amplitude articular e estimular a circulação periférica.',
      'Substituir completamente o exame médico anual.',
      'Causar fadiga imediata antes da ronda.',
    ],
    correta: 1,
    justificativa:
      'Alongamentos regulares combatem encurtamentos musculares provocados por longas horas em postura fixa na guarita ou portaria.',
    isStarter: true,
  },
  {
    id: 'starter-ef-8',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Intermediário',
    enunciado:
      'O fortalecimento da musculatura do "core" (abdômen, lombar e quadris) é especialmente importante para o vigilante porque:',
    alternativas: [
      'Serve apenas para competições de fisiculturismo.',
      'Estabiliza a coluna vertebral, melhora o equilíbrio em deslocamentos e absorve melhor o peso do colete balístico e do cinto de guarnição.',
      'Impede a respiração diafragmática.',
      'Aumenta a chance de torções no tornozelo.',
    ],
    correta: 1,
    justificativa:
      'O porte contínuo de colete e cinturão sobrecarrega a região lombar; um core forte protege a postura e o equilíbrio.',
    isStarter: true,
  },
  {
    id: 'starter-ef-9',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Intermediário',
    enunciado:
      'Em dias de calor intenso durante rondas em pátios abertos, qual medida previne desidratação e intermação (insolação)?',
    alternativas: [
      'Beber água apenas quando sentir sede extrema no fim do turno.',
      'Ingerir água regularmente ao longo do expediente, usar cobertura/proteção recomendada e buscar sombra nos pontos de observação sempre que possível.',
      'Substituir água por refrigerantes açucarados ou bebidas energéticas em excesso.',
      'Vestir camadas extras de agasalho térmico.',
    ],
    correta: 1,
    justificativa:
      'Quando a sede aparece, o organismo já iniciou déficit hídrico; hidratação fracionada mantém atenção cognitiva e termorregulação.',
    isStarter: true,
  },
  {
    id: 'starter-ef-10',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Avançado',
    enunciado:
      'Durante situações de estresse agudo (descarga de adrenalina), o controle respiratório (respiração tática ou diafragmática) ajuda o vigilante a:',
    alternativas: [
      'Acelerar ainda mais os batimentos cardíacos até perder a visão periférica.',
      'Reduzir a frequência cardíaca excessiva, recuperar o controle da coordenação motora fina e tomar decisões mais lúcidas.',
      'Interromper a oxigenação cerebral.',
      'Paralisar os movimentos dos membros superiores.',
    ],
    correta: 1,
    justificativa:
      'A respiração controlada reduz o efeito da visão em túnel e preserva a precisão no manuseio de equipamentos e na verbalização.',
    isStarter: true,
  },
  {
    id: 'starter-ef-11',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Básico',
    enunciado:
      'Para o vigilante que permanece sentado em central de monitoramento (CFTV) por várias horas, qual ajuste ergonômico previne lesões?',
    alternativas: [
      'Manter a cadeira muito baixa com o monitor bem abaixo da linha dos olhos.',
      'Apoiar os pés no chão, manter a lombar apoiada no encosto, monitor na altura dos olhos e realizar breves pausas de alongamento e movimentação.',
      'Trabalhar reclinado quase deitado.',
      'Cruzar as pernas ininterruptamente durante 8 horas.',
    ],
    correta: 1,
    justificativa:
      'Ergonomia adequada no posto sentado previne cervicalgias, LER/DORT e queda no nível de atenção.',
    isStarter: true,
  },
  {
    id: 'starter-ef-12',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual benefício direto a prática regular de exercícios aeróbicos (caminhada rápida, corrida, ciclismo ou natação) traz à saúde cardiovascular do vigilante?',
    alternativas: [
      'Eleva permanentemente a pressão arterial em repouso.',
      'Fortalece o miocárdio, ajuda a controlar pressão arterial, colesterol e peso corporal, reduzindo risco de infarto e fadiga precoce.',
      'Enfraquece a capacidade pulmonar.',
      'Substitui a necessidade de sono reparador.',
    ],
    correta: 1,
    justificativa:
      'Doenças cardiovasculares são riscos relevantes em profissões com trabalho em turnos; o exercício aeróbico é fator protetor comprovado.',
    isStarter: true,
  },
  {
    id: 'starter-ef-13',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Básico',
    enunciado:
      'Por que a inspeção médica prévia antes de iniciar programas intensos de condicionamento físico é fundamental?',
    alternativas: [
      'Apenas por burocracia escolar.',
      'Para identificar eventuais restrições cardíacas, articulares ou metabólicas e orientar a intensidade segura dos exercícios.',
      'Para impedir a prática de qualquer atividade física.',
      'Para substituir a alimentação diária.',
    ],
    correta: 1,
    justificativa:
      'A avaliação clínica prévia garante segurança na progressão de cargas e exercícios durante a formação e ao longo da carreira.',
    isStarter: true,
  },
  {
    id: 'starter-ef-14',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual valência física permite ao vigilante mudar rapidamente de direção ao desviar de um obstáculo ou de uma agressão súbita sem perder o equilíbrio?',
    alternativas: ['Sedentarismo.', 'Agilidade e coordenação motora.', 'Imobilidade estática.', 'Desidratação.'],
    correta: 1,
    justificativa:
      'Agilidade combina velocidade, equilíbrio dinâmico e coordenação para respostas corporais rápidas e seguras.',
    isStarter: true,
  },
  {
    id: 'starter-ef-15',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Avançado',
    enunciado:
      'Na adaptação ao uso diário do colete balístico, qual prática ajuda a minimizar desconforto musculoesquelético e assaduras sem comprometer a proteção?',
    alternativas: [
      'Retirar as placas balísticas da capa protetora.',
      'Ajustar corretamente as tiras laterais e de ombro, usar camiseta respirável por baixo e manter fortalecimento postural de ombros e dorso.',
      'Deixar o colete aberto lateralmente sem velcro.',
      'Usar o colete por cima da cabeça como capacete.',
    ],
    correta: 1,
    justificativa:
      'Ajuste justo (sem folga excessiva nem compressão respiratória) aliado a condicionamento dorsal preserva conforto e proteção balística.',
    isStarter: true,
  },
  {
    id: 'starter-ef-16',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Básico',
    enunciado:
      'O que deve ser feito ao término de uma sessão intensa de treino físico ou corrida durante o curso de formação?',
    alternativas: [
      'Sentar-se bruscamente no chão gelado sem caminhar.',
      'Realizar desaquecimento (volta à calma) com caminhada leve, respiração profunda e alongamento suave, além de hidratar-se.',
      'Ingerir bebida alcoólica imediatamente.',
      'Ficar sem beber água por 3 horas.',
    ],
    correta: 1,
    justificativa:
      'A volta à calma facilita a normalização gradual da frequência cardíaca e previne tonturas pós-esforço.',
    isStarter: true,
  },
  {
    id: 'starter-ef-17',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Intermediário',
    enunciado:
      'Como o excesso de peso acentuado (obesidade) e o sedentarismo impactam diretamente o trabalho operacional do vigilante?',
    alternativas: [
      'Aumentam a velocidade em escadas e reduzem o desgaste articular.',
      'Aceleram a fadiga em rondas, sobrecarregam joelhos e coluna, aumentam risco cardiovascular e reduzem a agilidade em situações de autodefesa.',
      'Melhoram a resistência ao calor.',
      'Eliminam a necessidade de condicionamento.',
    ],
    correta: 1,
    justificativa:
      'Manter composição corporal saudável e rotina ativa garante longevidade profissional e prontidão operacional.',
    isStarter: true,
  },
  {
    id: 'starter-ef-18',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Básico',
    enunciado:
      'Na escolha e uso das meias e do calçado tático/coturno para longas jornadas de ronda a pé, recomenda-se:',
    alternativas: [
      'Usar calçado apertado ou gasto sem palmilha.',
      'Calçado no tamanho correto, bem ajustado, com solado antiderrapante e meias adequadas que absorvam umidade para evitar bolhas e escorregões.',
      'Andar com cadarços completamente desamarrados.',
      'Usar chinelos durante a ronda noturna.',
    ],
    correta: 1,
    justificativa:
      'Pés protegidos e estáveis evitam entorses, quedas em pisos molhados e lesões incapacitantes durante o plantão.',
    isStarter: true,
  },
  {
    id: 'starter-ef-19',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual cuidado postural ajuda a evitar sobrecarga unilateral ao portar equipamentos no cinto de guarnição (coldre, rádio, lanterna, tonfa)?',
    alternativas: [
      'Pendurar todos os equipamentos pesados exclusivamente do lado esquerdo.',
      'Distribuir o peso de forma equilibrada ao redor da cintura e ajustar a largura do cinto ao quadril.',
      'Carregar o cinto apenas sobre o ombro.',
      'Remover a fivela de travamento.',
    ],
    correta: 1,
    justificativa:
      'A distribuição simétrica no cinturão evita inclinação pélvica e dores ciáticas ou lombares ao longo dos anos.',
    isStarter: true,
  },
  {
    id: 'starter-ef-20',
    ownerId: 'starter',
    disciplina: 'Educação Física',
    dificuldade: 'Avançado',
    enunciado:
      'Segundo a Portaria nº 22/2026 PF, a disciplina de Educação Física integra a grade do CFVG com foco em:',
    alternativas: [
      'Formação exclusiva de atletas olímpicos.',
      'Desenvolver resistência, força funcional, agilidade e hábitos saudáveis compatíveis com a rotina operacional do vigilante.',
      'Substituir as aulas de legislação aplicada.',
      'Treinar manobras acrobáticas sem finalidade preventiva.',
    ],
    correta: 1,
    justificativa:
      'A preparação física funcional sustenta todas as demais demandas operacionais, desde rondas prolongadas até técnicas defensivas.',
    isStarter: true,
  },
];
