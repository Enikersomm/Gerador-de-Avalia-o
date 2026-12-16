import type { Question } from '../types';

export const STARTER_QUESTIONS: Question[] = [
  // ==========================================================
  // 1. NOÇÕES DE SEGURANÇA PRIVADA (5 questões)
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
      'A segurança privada tem caráter preventivo e complementar à segurança pública, restrita aos limites legais e contratuais do posto.',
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
      'Arquivar documentos pessoais originais de visitantes.',
    ],
    correta: 1,
    justificativa:
      'O registro fidedigno no livro de ocorrências garante rastreabilidade operacional, continuidade entre turnos e respaldo jurídico.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-3',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'No controle de acesso de uma portaria corporativa ou condomínio, qual procedimento garante maior segurança física e conformidade legal?',
    alternativas: [
      'Liberar a entrada de conhecidos sem identificação para agilizar o fluxo.',
      'Identificar o visitante, confirmar a autorização com o responsável interno e registrar entrada e saída sem reter o documento original.',
      'Reter o documento original de identidade do visitante durante toda a permanência.',
      'Permitir acesso livre a prestadores de serviço fora do horário comercial sem registro.',
    ],
    correta: 1,
    justificativa:
      'A retenção de documento original é vedada por lei; o controle correto exige identificação, autorização prévia e registro completo.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-4',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Conforme a Portaria nº 22/2026 PF e a Lei nº 14.967/2024, qual requisito de escolaridade mínima passou a ser exigido para ingressar no Curso de Formação de Vigilante (CFVG)?',
    alternativas: [
      'Apenas alfabetização básica.',
      'Ensino Fundamental completo (9º ano).',
      'Ensino Superior completo.',
      'Curso técnico em eletrônica.',
    ],
    correta: 1,
    justificativa:
      'A Portaria nº 22/2026 PF e o Estatuto da Segurança Privada passaram a exigir o Ensino Fundamental completo para formação do vigilante.',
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
      'Em suspeita de artefato explosivo ou volume suspeito, o protocolo exige isolamento imediato, não manipulação e acionamento policial.',
    isStarter: true,
  },

  // ==========================================================
  // 2. LEGISLAÇÃO APLICADA (5 questões)
  // ==========================================================
  {
    id: 'starter-leg-1',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Segundo o Estatuto da Segurança Privada (Lei nº 14.967/2024) e seu regulamento (Decreto nº 13.012/2026), qual é a idade mínima para o exercício da profissão de vigilante?',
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
      'À luz da Lei nº 14.967/2024 e do Decreto nº 13.012/2026, a Carteira Nacional de Vigilante (CNV) é documento:',
    alternativas: [
      'Facultativo quando o vigilante atua sem arma de fogo.',
      'De porte obrigatório pelo vigilante quando em efetivo serviço.',
      'Substituível exclusivamente pelo crachá interno da empresa contratante.',
      'Válido apenas no município onde o curso de formação foi realizado.',
    ],
    correta: 1,
    justificativa:
      'A CNV comprova a habilitação regular perante a Polícia Federal e é de porte obrigatório durante o exercício da atividade.',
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
      'Conforme a Lei nº 14.967/2024, o Decreto nº 13.012/2026 e a Portaria nº 22/2026, qual órgão federal é responsável por autorizar, controlar e fiscalizar os serviços de segurança privada e as escolas de formação?',
    alternativas: [
      'Guarda Civil Municipal.',
      'Polícia Federal.',
      'Ministério do Trabalho (exclusivamente).',
      'Secretaria Estadual de Fazenda.',
    ],
    correta: 1,
    justificativa:
      'A Polícia Federal detém competência legal para autorizar, disciplinar, controlar e fiscalizar empresas e escolas de formação de segurança privada.',
    isStarter: true,
  },
  {
    id: 'starter-leg-5',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Sobre a prisão em flagrante efetuada por qualquer do povo (art. 301 do Código de Processo Penal), aplica-se ao vigilante que:',
    alternativas: [
      'O vigilante tem o dever legal exclusivo de instaurar inquérito policial.',
      'Qualquer cidadão, incluindo o vigilante, pode prender quem quer que seja encontrado em flagrante delito, acionando imediatamente a autoridade policial.',
      'O vigilante pode manter o detido em sala fechada por até 24 horas antes de chamar a polícia.',
      'O vigilante nunca pode conter alguém em flagrante delito dentro do posto.',
    ],
    correta: 1,
    justificativa:
      'O art. 301 do CPP faculta a qualquer do povo prender em flagrante delito, devendo a autoridade policial ser acionada de imediato.',
    isStarter: true,
  },

  // ==========================================================
  // 3. DIREITOS HUMANOS (5 questões)
  // ==========================================================
  {
    id: 'starter-dh-1',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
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
    id: 'starter-dh-2',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'De acordo com o ordenamento jurídico brasileiro e tratados internacionais de Direitos Humanos ratificados pelo Brasil, a prática de tortura ou tratamento degradante contra pessoa detida em flagrante:',
    alternativas: [
      'É tolerada em situações de tentativa de fuga ou desacato.',
      'É terminantemente proibida e constitui crime inafiançável e insuscetível de graça ou anistia.',
      'Pode ser aplicada pelo vigilante até a chegada da viatura policial.',
      'Depende apenas de autorização da chefia do posto de serviço.',
    ],
    correta: 1,
    justificativa:
      'A Constituição Federal (art. 5º, III e XLIII) veda absolutamente a tortura e o tratamento desumano ou degradante em qualquer circunstância.',
    isStarter: true,
  },
  {
    id: 'starter-dh-3',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Básico',
    enunciado:
      'Ao atender pessoas com deficiência, idosos ou gestantes em um estabelecimento protegido, a postura ética do vigilante em consonância com os Direitos Humanos consiste em:',
    alternativas: [
      'Impedir a entrada caso estejam desacompanhados.',
      'Garantir atendimento prioritário, acessível, cortês e livre de barreiras discriminatórias.',
      'Exigir laudo médico original para permitir o acesso ao saguão.',
      'Ignorar solicitações de auxílio para não deixar o posto fixo.',
    ],
    correta: 1,
    justificativa:
      'A inclusão e a proteção prioritária de grupos vulneráveis são deveres legais e éticos alinhados à cidadania e aos Direitos Humanos.',
    isStarter: true,
  },
  {
    id: 'starter-dh-4',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'Em relação ao direito à privacidade e proteção de dados pessoais (LGPD) no controle de acesso de visitantes e colaboradores:',
    alternativas: [
      'O vigilante pode fotografar documentos de visitantes em seu celular particular.',
      'Os dados coletados devem limitar-se ao estritamente necessário para a segurança, sendo vedado seu compartilhamento indevido.',
      'Listagens de entrada podem ser divulgadas livremente em redes sociais.',
      'Visitantes não têm direito de saber por que sua identificação está sendo solicitada.',
    ],
    correta: 1,
    justificativa:
      'O respeito à intimidade e à finalidade legítima no tratamento de dados pessoais protege cidadãos e evita responsabilidade civil e penal.',
    isStarter: true,
  },
  {
    id: 'starter-dh-5',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Avançado',
    enunciado:
      'Em caso de contenção legítima de um indivíduo em flagrante delito de furto ou agressão dentro do posto, quais direitos básicos devem ser preservados até a entrega à autoridade policial?',
    alternativas: [
      'Integridade física e moral do detido, vedada exposição humilhante ou filmagem vexatória.',
      'Confisco definitivo de seus pertences pessoais pela empresa contratante.',
      'Interrogatório sob pressão psicológica para obter confissão escrita.',
      'Exposição do suspeito no pátio para servir de exemplo ao público.',
    ],
    correta: 0,
    justificativa:
      'Mesmo em flagrante delito, o cidadão mantém intactos os direitos à integridade física, moral e à não exposição vexatória.',
    isStarter: true,
  },

  // ==========================================================
  // 4. RELAÇÕES HUMANAS NO TRABALHO (5 questões)
  // ==========================================================
  {
    id: 'starter-rht-1',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Básico',
    enunciado:
      'No atendimento ao público em portarias e recepções, a comunicação assertiva e cortês do vigilante contribui diretamente para:',
    alternativas: [
      'Demonstrar fragilidade operacional diante de visitantes.',
      'Prevenir conflitos, transmitir segurança institucional e melhorar o clima organizacional.',
      'Dispensar os procedimentos de identificação previstos nas normas do posto.',
      'Substituir a necessidade de rondas periódicas.',
    ],
    correta: 1,
    justificativa:
      'Postura profissional, empatia e clareza na comunicação reduzem atritos e fortalecem a imagem de autoridade legítima do vigilante.',
    isStarter: true,
  },
  {
    id: 'starter-rht-2',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Intermediário',
    enunciado:
      'Diante de um cliente ou usuário exaltado que reclama em voz alta na entrada do estabelecimento, qual a melhor técnica de relacionamento interpessoal?',
    alternativas: [
      'Elevar o tom de voz acima do interlocutor para impor respeito.',
      'Manter a calma, praticar escuta ativa, não reagir a provocações pessoais e orientar de forma objetiva e respeitosa.',
      'Dar as costas imediatamente e encerrar o diálogo sem orientação.',
      'Ameaçar o visitante com detenção por desacato ao vigilante.',
    ],
    correta: 1,
    justificativa:
      'A inteligência emocional e a escuta ativa desarmam a escalada verbal e mantêm o controle profissional da situação.',
    isStarter: true,
  },
  {
    id: 'starter-rht-3',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Básico',
    enunciado:
      'Sobre o trabalho em equipe e a ética entre colegas na troca de turno do posto de vigilância:',
    alternativas: [
      'Atrasos frequentes na rendição são aceitáveis sem aviso prévio.',
      'Pontualidade, repasse transparente de ocorrências e respeito mútuo são essenciais à continuidade da segurança.',
      'Fofocas internas sobre falhas de colegas fortalecem a disciplina da equipe.',
      'Cada vigilante deve ocultar problemas do equipamento para evitar cobranças da supervisão.',
    ],
    correta: 1,
    justificativa:
      'A confiança entre pares na rendição garante que vulnerabilidades e ocorrências não passem despercebidas entre turnos.',
    isStarter: true,
  },
  {
    id: 'starter-rht-4',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Intermediário',
    enunciado:
      'A discrição profissional do vigilante em relação às rotinas internas da empresa cliente significa que ele deve:',
    alternativas: [
      'Compartilhar horários de transporte de valores e rotinas de diretoria com familiares.',
      'Guardar sigilo sobre informações estratégicas, movimentações e vulnerabilidades observadas em serviço.',
      'Comentar detalhes de ocorrências disciplinares com outros visitantes na portaria.',
      'Publicar fotos do posto e das câmeras de monitoramento em redes sociais.',
    ],
    correta: 1,
    justificativa:
      'A confidencialidade é pilar ético da segurança privada; vazar rotinas cria brechas críticas de segurança.',
    isStarter: true,
  },
  {
    id: 'starter-rht-5',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Avançado',
    enunciado:
      'Como o vigilante deve lidar com conflitos interpessoais recorrentes dentro da própria equipe de segurança do posto?',
    alternativas: [
      'Resolver por meio de discussão aberta na frente de clientes e visitantes.',
      'Dialogar de forma reservada e respeitosa e, persistindo o impasse operacional, reportar formalmente à supervisão.',
      'Boicotar o colega durante as rondas noturnas.',
      'Abandonar o posto até que a empresa troque a escala.',
    ],
    correta: 1,
    justificativa:
      'Conflitos internos nunca devem comprometer a imagem profissional diante do público nem a cobertura segura do posto.',
    isStarter: true,
  },

  // ==========================================================
  // 5. SISTEMA DE SEGURANÇA PÚBLICA E CRIME ORGANIZADO (5 questões)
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

  // ==========================================================
  // 6. PREVENÇÃO E COMBATE A INCÊNDIO (5 questões)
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

  // ==========================================================
  // 7. PRIMEIROS SOCORROS (5 questões)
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
      'Movimentar uma vítima com suspeita de lesão medular pode agravar irreversivelmente o quadro; estabilização e acionamento do resgate são prioritários.',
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

  // ==========================================================
  // 8. EDUCAÇÃO FÍSICA (5 questões)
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

  // ==========================================================
  // 9. DEFESA PESSOAL (5 questões)
  // ==========================================================
  {
    id: 'starter-dp-1',
    ownerId: 'starter',
    disciplina: 'Defesa Pessoal',
    dificuldade: 'Básico',
    enunciado:
      'Na defesa pessoal aplicada à atividade de vigilante, o objetivo principal das técnicas de imobilização e esquiva é:',
    alternativas: [
      'Aplicar golpes contundentes para punir o agressor após rendido.',
      'Neutralizar uma agressão injusta com o menor dano possível, preservando a integridade física do vigilante e de terceiros.',
      'Demonstrar superioridade física em abordagens rotineiras.',
      'Substituir o diálogo inicial por contato físico imediato.',
    ],
    correta: 1,
    justificativa:
      'A defesa pessoal profissional busca autoproteção, controle seguro e contenção proporcional, nunca revide ou castigo.',
    isStarter: true,
  },
  {
    id: 'starter-dp-2',
    ownerId: 'starter',
    disciplina: 'Defesa Pessoal',
    dificuldade: 'Intermediário',
    enunciado:
      'Durante uma abordagem verbal a um indivíduo agitado, qual postura corporal favorece a segurança preventiva do vigilante?',
    alternativas: [
      'Ficar com os pés juntos, mãos nos bolsos e muito próximo ao abordado.',
      'Manter distância segura (zona de reação), base equilibrada em ângulo lateral ("postura de entrevista") e mãos livres acima da linha da cintura.',
      'Virar as costas para o abordado enquanto consulta o rádio.',
      'Cruzar os braços firmemente sobre o peito a menos de meio metro.',
    ],
    correta: 1,
    justificativa:
      'A postura de entrevista protege o lado da arma, preserva o equilíbrio e garante tempo de reação sem parecer agressiva.',
    isStarter: true,
  },
  {
    id: 'starter-dp-3',
    ownerId: 'starter',
    disciplina: 'Defesa Pessoal',
    dificuldade: 'Intermediário',
    enunciado:
      'Em situação de tentativa de arrebatamento da arma no coldre por um agressor próximo, qual deve ser a reação técnica imediata de retenção?',
    alternativas: [
      'Tentar puxar o braço do agressor com uma mão só mantendo os pés parados.',
      'Fixar firmemente a arma ao coldre com pressão para baixo, girar o quadril afastando o lado armado e usar a mão de apoio para criar distância.',
      'Soltar o cinto de guarnição imediatamente.',
      'Fechar os olhos e aguardar auxílio de terceiros.',
    ],
    correta: 1,
    justificativa:
      'Técnicas de retenção de armamento priorizam travar a arma no coldre, angular o corpo e romper o contato.',
    isStarter: true,
  },
  {
    id: 'starter-dp-4',
    ownerId: 'starter',
    disciplina: 'Defesa Pessoal',
    dificuldade: 'Avançado',
    enunciado:
      'Ao realizar uma imobilização no solo até a chegada da polícia, qual cuidado vital o vigilante deve observar quanto à respiração do contido?',
    alternativas: [
      'Comprimir com todo o peso do corpo o pescoço e o tórax continuamente.',
      'Evitar pressão contínua sobre pescoço, garganta ou caixa torácica que cause asfixia posicional.',
      'Manter a pessoa de bruços com joelho apoiado na nuca durante todo o tempo.',
      'Cobrir o rosto do imobilizado com tecido para acalmá-lo.',
    ],
    correta: 1,
    justificativa:
      'A compressão prolongada das vias aéreas ou do tórax oferece grave risco de asfixia e morte, gerando severa responsabilização legal.',
    isStarter: true,
  },
  {
    id: 'starter-dp-5',
    ownerId: 'starter',
    disciplina: 'Defesa Pessoal',
    dificuldade: 'Básico',
    enunciado:
      'Em técnicas de queda controlada (rolamento/amortecimento) ensinadas em Defesa Pessoal, por que se evita apoiar todo o peso do corpo com os braços estendidos no chão?',
    alternativas: [
      'Para não sujar as mangas do uniforme.',
      'Para evitar fraturas de punho, cotovelo e clavícula causadas pelo impacto direto.',
      'Porque o rolamento impede o retorno à posição em pé.',
      'Para facilitar que o agressor alcance as pernas do vigilante.',
    ],
    correta: 1,
    justificativa:
      'Distribuir o impacto e proteger a cabeça evita lesões articulares graves e permite rápida recuperação da guarda.',
    isStarter: true,
  },

  // ==========================================================
  // 10. ARMAMENTO E TIRO (5 questões)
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
      'Em caso de nega, pode ocorrer retardamento da queima da pólvora ("fogo retardado"), exigindo manter a arma apontada para o alvo.',
    isStarter: true,
  },
  {
    id: 'starter-arm-4',
    ownerId: 'starter',
    disciplina: 'Armamento e Tiro',
    dificuldade: 'Básico',
    enunciado:
      'No revólver calibre .38 utilizado na vigilância patrimonial, quais são as peças principais responsáveis pela proteção do gatilho e pelo alojamento das munições?',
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
  // 11. VIGILÂNCIA (5 questões)
  // ==========================================================
  {
    id: 'starter-vig-1',
    ownerId: 'starter',
    disciplina: 'Vigilância',
    dificuldade: 'Básico',
    enunciado:
      'Durante a ronda perimetral noturna em uma planta industrial, o vigilante deve:',
    alternativas: [
      'Fazer sempre o mesmo trajeto no mesmo minuto para facilitar a previsão.',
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
    id: 'starter-vig-2',
    ownerId: 'starter',
    disciplina: 'Vigilância',
    dificuldade: 'Intermediário',
    enunciado:
      'Em técnica de vigilância de área aberta durante o período noturno, ao utilizar lanterna tática, recomenda-se:',
    alternativas: [
      'Manter a lanterna acesa continuamente junto ao próprio rosto durante toda a ronda.',
      'Usar acionamentos breves e intermitentes, mantendo a lanterna afastada da linha central do corpo ("luz e movimento").',
      'Apontar o facho diretamente para a guarita onde há outros colegas.',
      'Descartar a lanterna e caminhar completamente às escuras em locais com obstáculos.',
    ],
    correta: 1,
    justificativa:
      'Acionamentos curtos e afastados do tronco evitam entregar a silhueta e posição exata do vigilante a um eventual invasor.',
    isStarter: true,
  },
  {
    id: 'starter-vig-3',
    ownerId: 'starter',
    disciplina: 'Vigilância',
    dificuldade: 'Básico',
    enunciado:
      'Qual conjunto compõe as principais barreiras e camadas da segurança física de instalações?',
    alternativas: [
      'Apenas cadeados internos nas gavetas.',
      'Perímetro (muros, cercas, iluminação), controle de acesso, vigilância humana e sistemas eletrônicos.',
      'Somente cartazes informativos na entrada principal.',
      'Apenas seguro patrimonial contra roubo.',
    ],
    correta: 1,
    justificativa:
      'A proteção em camadas combina barreiras físicas, procedimentos operacionais, tecnologia e atuação humana integrada.',
    isStarter: true,
  },
  {
    id: 'starter-vig-4',
    ownerId: 'starter',
    disciplina: 'Vigilância',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao observar um ponto escuro no perímetro provocado por luminária queimada ou cerca avariada, o vigilante deve:',
    alternativas: [
      'Aguardar o final da semana para comentar informalmente com a manutenção.',
      'Registrar imediatamente no livro de ocorrências, comunicar à supervisão e redobrar a atenção sobre a área vulnerável.',
      'Tentar escalar o poste energizado para trocar a lâmpada por conta própria.',
      'Deixar o portão principal aberto para compensar a falta de luz.',
    ],
    correta: 1,
    justificativa:
      'A identificação precoce de vulnerabilidades físicas e sua comunicação formal permitem mitigação rápida antes de uma invasão.',
    isStarter: true,
  },
  {
    id: 'starter-vig-5',
    ownerId: 'starter',
    disciplina: 'Vigilância',
    dificuldade: 'Avançado',
    enunciado:
      'Na cobertura de postos fixos com grande fluxo de veículos (docas e portarias de carga), qual prática previne desvios e invasões disfarçadas?',
    alternativas: [
      'Conferir apenas o primeiro caminhão de cada transportadora no dia.',
      'Conferir documentação do motorista, nota/autorização de carga, lacres e compartimentos conforme procedimento do posto, mantendo controle do portão.',
      'Manter os portões abertos continuamente para evitar filas.',
      'Liberar a saída de veículos sem checagem quando o motorista estiver com pressa.',
    ],
    correta: 1,
    justificativa:
      'A checagem sistemática de veículo, condutor e autorização evita sinistros internos, invasões em carrocerias e furtos de carga.',
    isStarter: true,
  },

  // ==========================================================
  // 12. RADIOCOMUNICAÇÃO (5 questões)
  // ==========================================================
  {
    id: 'starter-rad-1',
    ownerId: 'starter',
    disciplina: 'Radiocomunicação',
    dificuldade: 'Básico',
    enunciado:
      'Na radiocomunicação operacional utilizando o Código Q internacional, o código "QAP" e o código "QSL" significam, respectivamente:',
    alternativas: [
      'Silêncio absoluto / Fim de transmissão.',
      'Na escuta (atento) / Entendido (compreendido).',
      'Localização exata / Emergência médica.',
      'Aguarde um instante / Câmbio desligado.',
    ],
    correta: 1,
    justificativa:
      'QAP indica estar na escuta/disponível, e QSL confirma que a mensagem transmitida foi compreendida.',
    isStarter: true,
  },
  {
    id: 'starter-rad-2',
    ownerId: 'starter',
    disciplina: 'Radiocomunicação',
    dificuldade: 'Básico',
    enunciado:
      'Segundo o Alfabeto Fonético Internacional (OTAN), utilizado para soletrar placas e nomes pelo rádio sem erros, as letras A, B e C correspondem a:',
    alternativas: [
      'Amor, Brasil, Casa.',
      'Alfa, Bravo, Charlie.',
      'Águia, Bola, Carro.',
      'América, Bahia, Ceará.',
    ],
    correta: 1,
    justificativa:
      'O padrão fonético internacional (Alfa, Bravo, Charlie, Delta...) evita confusão entre sons semelhantes em transmissões de rádio.',
    isStarter: true,
  },
  {
    id: 'starter-rad-3',
    ownerId: 'starter',
    disciplina: 'Radiocomunicação',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao operar o rádio comunicador portátil (HT) em serviço, qual é a conduta correta antes e durante uma transmissão?',
    alternativas: [
      'Pressionar o botão PTT e começar a falar imediatamente antes do sinal estabilizar.',
      'Verificar se o canal está livre, pressionar o PTT, aguardar cerca de 1 segundo e falar de forma breve, clara e objetiva.',
      'Utilizar gírias, apelidos e conversas particulares para testar o alcance.',
      'Transmitir senhas confidenciais de cofres e alarmes pelo canal aberto.',
    ],
    correta: 1,
    justificativa:
      'Aguardar breve instante após apertar o PTT evita corte da primeira palavra, e mensagens objetivas mantêm a rede livre para emergências.',
    isStarter: true,
  },
  {
    id: 'starter-rad-4',
    ownerId: 'starter',
    disciplina: 'Radiocomunicação',
    dificuldade: 'Intermediário',
    enunciado:
      'No Código Q, qual código é empregado pelo vigilante para informar ou perguntar a sua localização atual no posto?',
    alternativas: ['QTH.', 'QRM.', 'QRU.', 'QSO.'],
    correta: 0,
    justificativa:
      'QTH indica endereço ou posição/localização; QRM indica interferência; QRU indica ocorrência/novidade.',
    isStarter: true,
  },
  {
    id: 'starter-rad-5',
    ownerId: 'starter',
    disciplina: 'Radiocomunicação',
    dificuldade: 'Avançado',
    enunciado:
      'Em uma ocorrência com risco de acionamento de artefato explosivo ou vazamento de gás inflamável próximo ao posto, o uso de rádio transmissor junto ao foco deve ser:',
    alternativas: [
      'Mantido em potência máxima para pedir ajuda.',
      'Evitado nas imediações do ponto crítico devido ao risco de centelhamento ou disparo por radiofrequência.',
      'Utilizado apenas no modo de chamada contínua.',
      'Substituído por sinalizador pirotécnico.',
    ],
    correta: 1,
    justificativa:
      'Sinais de radiofrequência e descargas elétricas em baterias podem iniciar detonadores ou atmosferas explosivas; afaste-se antes de transmitir.',
    isStarter: true,
  },

  // ==========================================================
  // 13. NOÇÕES DE SEGURANÇA ELETRÔNICA (5 questões)
  // ==========================================================
  {
    id: 'starter-se-1',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Básico',
    enunciado:
      'Qual é o papel da Segurança Eletrônica (CFTV, alarmes, sensores e cercas elétricas) em relação à atuação do vigilante patrimonial?',
    alternativas: [
      'Eliminar completamente a necessidade de atenção humana ou rondas.',
      'Auxiliar e potencializar a vigilância humana, permitindo monitoramento contínuo, detecção precoce e registro de imagens.',
      'Autorizar o bloqueio automático de saídas de emergência durante incêndios.',
      'Substituir a comunicação com a Polícia Militar.',
    ],
    correta: 1,
    justificativa:
      'Tecnologia e vigilância humana atuam de forma integrada: os sistemas detectam e registram, enquanto o vigilante avalia e executa o protocolo.',
    isStarter: true,
  },
  {
    id: 'starter-se-2',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao disparar um alarme perimetral ou sensor de presença em uma área fechada do prédio durante o plantão, qual deve ser a conduta segura do vigilante?',
    alternativas: [
      'Silenciar a central imediatamente e assumir que sempre é alarme falso.',
      'Verificar pelas câmeras (CFTV), seguir o protocolo de verificação segura mantendo cobertura/comunicação e acionar apoio se houver indício de intrusão.',
      'Entrar correndo sozinho no local escuro sem comunicar a central.',
      'Desligar a energia elétrica do prédio para reiniciar o sensor.',
    ],
    correta: 1,
    justificativa:
      'Todo disparo deve ser tratado como possível ocorrência real até verificação segura por monitoramento ou ronda apoiada.',
    isStarter: true,
  },
  {
    id: 'starter-se-3',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Básico',
    enunciado:
      'Em sistemas de CFTV (Circuito Fechado de Televisão), o equipamento responsável por gravar e gerenciar imagens de câmeras IP em rede é comumente chamado de:',
    alternativas: [
      'NVR (Network Video Recorder).',
      'Botão de pânico analógico.',
      'Sensor magnético de abertura.',
      'Cerca concertina.',
    ],
    correta: 0,
    justificativa:
      'O NVR gerencia câmeras IP em rede, enquanto o DVR atua tradicionalmente com câmeras analógicas/coaxiais.',
    isStarter: true,
  },
  {
    id: 'starter-se-4',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Intermediário',
    enunciado:
      'Para garantir continuidade do monitoramento eletrônico durante quedas momentâneas da rede elétrica, os equipamentos críticos (central de alarme, CFTV e controle de acesso) devem estar conectados a:',
    alternativas: [
      'Extensões simples ligadas na iluminação de rua.',
      'Fontes ininterruptas de energia (Nobreak / baterias de backup).',
      'Tomadas desligadas ao final do expediente comercial.',
      'Sensores infravermelhos passivos.',
    ],
    correta: 1,
    justificativa:
      'Nobreaks e baterias mantêm câmeras, alarmes e travas funcionando durante apagões ou tentativas criminosas de corte de energia.',
    isStarter: true,
  },
  {
    id: 'starter-se-5',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Avançado',
    enunciado:
      'Ao notar que uma câmera estratégica perdeu sinal ou teve sua posição alterada durante a madrugada, o vigilante deve:',
    alternativas: [
      'Anotar apenas ao final do mês na folha de ponto.',
      'Tratar como alerta operacional imediato, verificar o setor com cautela mantendo comunicação e registrar a falha técnica para manutenção urgente.',
      'Desligar todas as outras câmeras do mesmo corredor.',
      'Deixar a central de monitoramento desacompanhada sem aviso.',
    ],
    correta: 1,
    justificativa:
      'Perda súbita de imagem ou câmera deslocada pode indicar sabotagem prévia à invasão e requer checagem protocolar imediata.',
    isStarter: true,
  },

  // ==========================================================
  // 14. NOÇÕES DE CRIMINALÍSTICA E TÉCNICAS DE ENTREVISTA (5 questões)
  // ==========================================================
  {
    id: 'starter-cte-1',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Básico',
    enunciado:
      'Logo após um crime ocorrido dentro da área vigiada (ex.: arrombamento ou disparo com vítima), qual é o dever primordial do vigilante quanto ao local do fato?',
    alternativas: [
      'Recolher estojos de munição e limpar manchas para liberar logo o trabalho da empresa.',
      'Isolar e preservar o local intacto, impedindo a entrada de curiosos e evitando tocar em objetos até a chegada da polícia e da perícia.',
      'Reorganizar móveis quebrados para facilitar a passagem dos funcionários.',
      'Entregar supostos vestígios diretamente para testemunhas guardarem.',
    ],
    correta: 1,
    justificativa:
      'A preservação da idoneidade do local do crime (art. 169 do CPP) impede contaminação de vestígios fundamentais para a perícia criminal.',
    isStarter: true,
  },
  {
    id: 'starter-cte-2',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Intermediário',
    enunciado:
      'Em Criminalística, como é classificado o local de crime que NÃO sofreu alteração, remoção de objetos ou contaminação antes da chegada do perito?',
    alternativas: [
      'Local inidôneo ou violado.',
      'Local idôneo ou preservado.',
      'Local mediato irrelevante.',
      'Local arquivado.',
    ],
    correta: 1,
    justificativa:
      'Local idôneo é aquele mantido exatamente nas condições deixadas após o evento, assegurando confiabilidade aos exames periciais.',
    isStarter: true,
  },
  {
    id: 'starter-cte-3',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Intermediário',
    enunciado:
      'Na aplicação de Técnicas de Entrevista Prévia com testemunhas logo após uma ocorrência no posto, qual atitude está CORRETA dentro dos limites legais do vigilante?',
    alternativas: [
      'Realizar interrogatório policial sob coação para obter confissão.',
      'Ouvir com calma e respeito, fazer perguntas abertas e objetivas (características físicas, direção de fuga, horário) e anotar os relatos para repasse à polícia.',
      'Induzir a testemunha a acusar um suspeito específico.',
      'Impedir a testemunha de falar com a polícia antes de assinar documento da empresa.',
    ],
    correta: 1,
    justificativa:
      'A entrevista prévia busca coletar dados factuais imediatos de forma voluntária e precisa para auxiliar as autoridades policiais.',
    isStarter: true,
  },
  {
    id: 'starter-cte-4',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Avançado',
    enunciado:
      'Qual é a relação correta entre vestígio e evidência nos conceitos básicos de Criminalística?',
    alternativas: [
      'Todo vestígio é automaticamente uma prova judicial condenatória.',
      'Vestígio é todo material ou marca encontrada no local; evidência é o vestígio que, após análise, mostra relação com o fato apurado.',
      'Evidência é apenas o relato verbal sem base material.',
      'Não existe qualquer distinção técnica entre vestígio e sentença.',
    ],
    correta: 1,
    justificativa:
      'O vestígio é bruto (qualquer elemento material no local); ao comprovar-se vinculado ao delito pela perícia, torna-se evidência.',
    isStarter: true,
  },
  {
    id: 'starter-cte-5',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Básico',
    enunciado:
      'Se houver uma vítima ferida com vida em um local onde também ocorreu um crime, qual deve ser a prioridade absoluta do vigilante?',
    alternativas: [
      'Deixar a vítima sem atendimento para não pisar próximo a ela.',
      'Priorizar o socorro à vida acionando imediatamente o resgate médico (192/193), registrando eventual alteração necessária no isolamento para informar à perícia.',
      'Aguardar 2 horas pela perícia antes de chamar ambulância.',
      'Remover o veículo envolvido sem sinalização.',
    ],
    correta: 1,
    justificativa:
      'A preservação da vida humana sempre prevalece sobre a preservação de vestígios; eventuais deslocamentos para socorro devem ser informados à polícia.',
    isStarter: true,
  },

  // ==========================================================
  // 15. USO PROGRESSIVO DA FORÇA (5 questões)
  // ==========================================================
  {
    id: 'starter-upf-1',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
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
    id: 'starter-upf-2',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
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
    id: 'starter-upf-3',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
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
    id: 'starter-upf-4',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Intermediário',
    enunciado:
      'O que significa a "reversibilidade" ou "desescalonamento" na aplicação do Uso Progressivo da Força?',
    alternativas: [
      'Aumentar continuamente o nível de força mesmo após a rendição do indivíduo.',
      'Reduzir imediatamente o nível de força empregado assim que a resistência cessa ou o indivíduo passa a cooperar.',
      'Utilizar sempre o nível máximo disponível antes de verbalizar.',
      'Transferir a responsabilidade legal do disparo ao cliente contratante.',
    ],
    correta: 1,
    justificativa:
      'A força aplicada deve acompanhar dinamicamente o nível de resistência; cessada a ameaça, cessa imediatamente a força coercitiva.',
    isStarter: true,
  },
  {
    id: 'starter-upf-5',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Básico',
    enunciado:
      'Na sequência progressiva de resposta, qual recurso vem logo após a simples presença física quando o indivíduo não acata visualmente a presença do vigilante?',
    alternativas: [
      'Disparo de arma de fogo.',
      'Verbalização firme, clara e respeitosa.',
      'Chave de braço imediata sem aviso.',
      'Aplicação de spray de pimenta à queima-roupa.',
    ],
    correta: 1,
    justificativa:
      'A verbalização orienta, adverte e busca cooperação voluntária antes de qualquer contato físico ou uso de equipamento.',
    isStarter: true,
  },

  // ==========================================================
  // 16. GERENCIAMENTO DE CRISES (5 questões)
  // ==========================================================
  {
    id: 'starter-gc-1',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Básico',
    enunciado:
      'No atendimento inicial a uma crise crítica no posto (como tomada de reféns ou invasão armada em andamento), qual é a doutrina dos "4 Ps" ou ação imediata dos primeiros interventores até a chegada da polícia especializada?',
    alternativas: [
      'Invadir imediatamente o recinto para tentar negociar pessoalmente com os sequestradores.',
      'Conter a crise, isolar o ponto crítico, manter distância segura, acionar o socorro policial (190) e evacuar pessoas próximas quando seguro.',
      'Desligar todas as comunicações externas para evitar alarde.',
      'Tentar desarmar os invasores mediante ataque surpresa sozinho.',
    ],
    correta: 1,
    justificativa:
      'Em crises com reféns, o vigilante atua na contenção, isolamento e acionamento imediato das forças policiais especializadas (BOPE/GATE/COE).',
    isStarter: true,
  },
  {
    id: 'starter-gc-2',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Intermediário',
    enunciado:
      'Quais são os dois objetivos fundamentais do Gerenciamento de Crises segundo a doutrina policial e de segurança?',
    alternativas: [
      'Proteger apenas os bens materiais e encerrar o caso em 5 minutos.',
      'Preservar vidas e aplicar a lei.',
      'Satisfazer todas as exigências dos causadores da crise e ocultar o fato da imprensa.',
      'Substituir a perícia e julgar os infratores no local.',
    ],
    correta: 1,
    justificativa:
      'A preservação de todas as vidas envolvidas (reféns, público, agentes e até causadores, quando possível) é o objetivo supremo, aliado à aplicação da lei.',
    isStarter: true,
  },
  {
    id: 'starter-gc-3',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Intermediário',
    enunciado:
      'Durante uma crise (tumulto grave, ameaça de bomba ou princípio de desabamento), qual é o papel do estabelecimento de perímetros de segurança (interno e externo)?',
    alternativas: [
      'Permitir que curiosos filmem de perto para gerar provas.',
      'Delimitar zonas de risco, impedir o acesso de pessoas não autorizadas e facilitar a entrada segura das equipes de emergência.',
      'Concentrar todos os funcionários no ponto mais próximo do incidente.',
      'Impedir a passagem de ambulâncias e bombeiros.',
    ],
    correta: 1,
    justificativa:
      'O isolamento em perímetros reduz vítimas secundárias e mantém corredores livres para polícia, bombeiros e resgate médico.',
    isStarter: true,
  },
  {
    id: 'starter-gc-4',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Avançado',
    enunciado:
      'Ao receber uma ligação telefônica anônima com ameaça de bomba contra o estabelecimento, o vigilante ou atendente deve:',
    alternativas: [
      'Desligar o telefone imediatamente por achar ser trote.',
      'Manter a calma, anotar o máximo de detalhes da voz, ruídos de fundo e conteúdo da fala, avisar imediatamente a chefia e acionar a polícia.',
      'Sair correndo pelo prédio gritando para causar pânico geral.',
      'Anunciar pelo autofalante que existe uma bomba ativa sem coordenar evacuação.',
    ],
    correta: 1,
    justificativa:
      'O registro minucioso da chamada subsidia a avaliação técnica de risco e a atuação do esquadrão antibombas sem gerar tumulto descontrolado.',
    isStarter: true,
  },
  {
    id: 'starter-gc-5',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Básico',
    enunciado:
      'Em planos de abandono/evacuação de emergência de um edifício corporativo, qual orientação deve ser dada às pessoas durante a saída?',
    alternativas: [
      'Utilizar os elevadores com capacidade máxima para ganhar tempo.',
      'Seguir pelas escadas de emergência sinalizadas de forma ordeira, sem correr e sem retornar para buscar objetos pessoais.',
      'Permanecer nas salas trancadas sem comunicar brigadistas.',
      'Bloquear as portas corta-fogo abertas com extintores.',
    ],
    correta: 1,
    justificativa:
      'Elevadores oferecem risco de pane e aprisionamento; escadas de emergência e rotas sinalizadas garantem evacuação segura ao ponto de encontro.',
    isStarter: true,
  },

  // ==========================================================
  // 17. ARMAS DE MENOR POTENCIAL OFENSIVO (5 questões)
  // ==========================================================
  {
    id: 'starter-ampo-1',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Básico',
    enunciado:
      'Para o emprego legal de Armas de Menor Potencial Ofensivo (como espargidores de agente pimenta, bastão tonfa ou dispositivos elétricos incapacitantes) pelo vigilante, exige-se:',
    alternativas: [
      'Apenas compra livre em loja civil sem vínculo com a empresa.',
      'Habilitação/capacitação específica conforme normativos da Polícia Federal, fornecimento pela empresa autorizada e observância do uso progressivo da força.',
      'Uso irrestrito contra qualquer cidadão que eleve o tom de voz.',
      'Substituição obrigatória dos primeiros socorros após o uso.',
    ],
    correta: 1,
    justificativa:
      'Equipamentos menos letais exigem capacitação específica regulamentada pela PF e aplicação estritamente proporcional à resistência ativa.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-2',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao utilizar um espargidor de agente químico (OC/pimenta) contra um agressor em resistência ativa, qual cuidado técnico relativo à distância e ao ambiente deve ser observado?',
    alternativas: [
      'Disparar a menos de 20 centímetros diretamente contra os olhos do alvo.',
      'Respeitar a distância segura recomendada pelo fabricante (em regra acima de 1 metro), considerar a direção do vento e evitar aplicação desnecessária em ambientes totalmente confinados.',
      'Aplicar por mais de 15 segundos contínuos no rosto após a contenção.',
      'Usar próximo a chamas abertas independentemente do propelente.',
    ],
    correta: 1,
    justificativa:
      'O jato muito próximo pode causar lesão ocular mecânica por pressão, e o vento contrário pode atingir o próprio vigilante ou inocentes.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-3',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual procedimento de assistência (descontaminação básica) deve ser adotado após conter e imobilizar com segurança uma pessoa atingida por agente espargidor de pimenta (OC)?',
    alternativas: [
      'Aplicar pomada oleosa ou leite quente no rosto do contido.',
      'Levar para local ventilado, orientar a piscar em água corrente fria/abundante sem esfregar os olhos e monitorar a respiração.',
      'Manter a pessoa confinada em carro fechado sem ventilação.',
      'Esfregar álcool nos olhos para neutralizar a ardência.',
    ],
    correta: 1,
    justificativa:
      'Ar fresco e água corrente limpa reduzem a irritação com segurança; óleos, pomadas ou esfregar agravam a penetração do agente.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-4',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Avançado',
    enunciado:
      'No emprego técnico do bastão policial / tonfa como instrumento de defesa menos letal, quais regiões do corpo devem ser EVITADAS como alvo de impacto por risco letal ou sequela permanente?',
    alternativas: [
      'Grandes massas musculares de coxas e antebraços.',
      'Cabeça, pescoço, garganta, coluna vertebral e região genital.',
      'Lateral externa da perna em defesa proporcional.',
      'Uso em bloqueio defensivo de golpe com o antebraço.',
    ],
    correta: 1,
    justificativa:
      'Cabeça, pescoço, coluna e órgãos vitais são zonas vermelhas de risco letal, vedadas para golpes com bastão salvo risco extremo de morte.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-5',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Básico',
    enunciado:
      'Sobre a nomenclatura correta aplicada aos equipamentos como spray de pimenta, tonfa e dispositivo de incapacitação neuromuscular:',
    alternativas: [
      'São armas "zero risco", incapazes de causar lesão em qualquer hipótese.',
      'São Armas de Menor Potencial Ofensivo (ou menos letais), pois reduzem drasticamente o risco de morte quando usadas corretamente, mas ainda exigem cautela e técnica.',
      'Podem ser portadas sem registro ou controle pela empresa de segurança.',
      'Substituem a comunicação verbal na portaria.',
    ],
    correta: 1,
    justificativa:
      'O termo técnico "menor potencial ofensivo" reconhece que o uso inadequado ainda pode produzir lesões; por isso exige preparo e proporcionalidade.',
    isStarter: true,
  },
];
