import type { Question } from '../../types';

export const STARTER_GROUP_1: Question[] = [
  // ==========================================================
  // 1. NOÇÕES DE SEGURANÇA PRIVADA (20 questões)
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
      'A Lei nº 14.967/2024 define que a segurança privada tem caráter preventivo e complementar à segurança pública, restrita aos limites do posto.',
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
      'A Portaria nº 22/2026 PF exige Ensino Fundamental completo (9º ano) para ingresso no CFVG.',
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
  {
    id: 'starter-nsp-6',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'De acordo com a Portaria nº 22/2026 PF, qual é a carga horária total oficial do Curso de Formação de Vigilante (CFVG)?',
    alternativas: [
      '50 horas-aula.',
      '120 horas-aula.',
      '200 horas-aula.',
      '360 horas-aula.',
    ],
    correta: 2,
    justificativa:
      'O Curso de Formação de Vigilante (CFVG) possui carga horária total de 200 horas-aula distribuídas entre disciplinas teóricas, práticas e avaliações.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-7',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'Segundo a Portaria nº 22/2026 PF, a reciclagem profissional periódica denominada Curso de Atualização da Formação de Vigilante (CAVG) possui carga horária de:',
    alternativas: ['20 horas-aula.', '50 horas-aula.', '100 horas-aula.', '180 horas-aula.'],
    correta: 1,
    justificativa:
      'O CAVG (antiga reciclagem) possui carga horária de 50 horas-aula conforme o anexo próprio da Portaria nº 22/2026 PF.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-8',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Entre os serviços reconhecidos pelo Estatuto da Segurança Privada (Lei nº 14.967/2024), NÃO se inclui como atividade privativa de segurança privada:',
    alternativas: [
      'Vigilância patrimonial e segurança de eventos em espaços privados ou autorizados.',
      'Transporte de valores e escolta armada de cargas ou bens.',
      'Segurança pessoal privada e monitoramento eletrônico autorizado.',
      'Policiamento ostensivo preventivo de trânsito em rodovias federais.',
    ],
    correta: 3,
    justificativa:
      'O policiamento ostensivo em rodovias federais é competência constitucional exclusiva da Polícia Rodoviária Federal.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-9',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual é o papel da postura ostensiva e do uso correto do uniforme aprovado pela Polícia Federal pelo vigilante em serviço?',
    alternativas: [
      'Confundir o cidadão com uniformes idênticos aos das Forças Armadas.',
      'Identificar claramente o profissional habilitado, gerar efeito dissuasório preventivo e transmitir confiança ao público.',
      'Permitir o porte de arma particular fora do expediente.',
      'Substituir a obrigatoriedade do porte da CNV.',
    ],
    correta: 1,
    justificativa:
      'O uniforme regulamentado identifica o vigilante em atividade, previne delitos pela ostensividade e não pode se confundir com fardas militares.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-10',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Avançado',
    enunciado:
      'Na segurança privada moderna sob a Lei nº 14.967/2024 e Decreto nº 13.012/2026, o que caracteriza o serviço de segurança orgânica?',
    alternativas: [
      'Empresa terceirizada que vende serviços de portaria para condomínios.',
      'Serviço próprio de segurança organizado e mantido por empresa ou instituição cujo objeto social não seja segurança privada, com autorização da Polícia Federal.',
      'Cooperativa autônoma de vigilantes sem registro federal.',
      'Guarda municipal armada atuando em prédios privados.',
    ],
    correta: 1,
    justificativa:
      'Segurança orgânica é a estrutura própria instituída por organização (como bancos ou indústrias) para proteger seu próprio patrimônio, mediante autorização da PF.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-11',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Qual documento normativo interno define as atribuições específicas, horários, procedimentos de emergência e rotinas de um determinado posto de vigilância?',
    alternativas: [
      'Manual de Normas e Procedimentos Operacionais (POP) / Ordens do Posto.',
      'Carteira Nacional de Habilitação do supervisor.',
      'Apólice de seguro residencial dos funcionários.',
      'Estatuto do torcedor.',
    ],
    correta: 0,
    justificativa:
      'As Ordens do Posto (POP) detalham rotinas, contatos de emergência, controle de acessos e limites contratuais específicos daquele local.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-12',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'Sobre os cursos de extensão previstos na Portaria nº 22/2026 PF (como Transporte de Valores, Escolta Armada e Segurança Pessoal), é correto afirmar que:',
    alternativas: [
      'Podem ser cursados antes da conclusão do Curso de Formação de Vigilante.',
      'Exigem como pré-requisito a conclusão prévia do Curso de Formação de Vigilante (CFVG) e possuem carga de 50 h/a cada.',
      'Dispensam qualquer avaliação teórica ou prática.',
      'Têm validade vitalícia sem necessidade de atualização.',
    ],
    correta: 1,
    justificativa:
      'As extensões aperfeiçoam o vigilante já formado no CFVG, capacitando-o em modalidades especializadas de maior complexidade.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-13',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'Em caso de sinistro ou interrupção do fornecimento de energia elétrica durante o plantão, qual conduta demonstra preparo preventivo do vigilante?',
    alternativas: [
      'Abandonar a portaria imediatamente até a energia voltar.',
      'Acionar iluminação auxiliar/lanterna, verificar o acionamento de geradores ou nobreaks, reforçar acessos vulneráveis e comunicar a supervisão.',
      'Destrancar todos os portões externos para ventilar o pátio.',
      'Desligar os rádios comunicadores da equipe.',
    ],
    correta: 1,
    justificativa:
      'Apagões são momentos críticos de vulnerabilidade; o vigilante deve manter o controle de acessos, autonomia de energia crítica e comunicação ativa.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-14',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Qual atitude é expressamente vedada ao vigilante durante o horário de serviço no posto?',
    alternativas: [
      'Manter atenção constante ao perímetro e ao fluxo de pessoas.',
      'Consumir bebidas alcoólicas, dormir em serviço ou utilizar celular particular para distrações alheias ao trabalho.',
      'Conferir lacres e registros de entrada de materiais.',
      'Portar a Carteira Nacional de Vigilante (CNV) atualizada.',
    ],
    correta: 1,
    justificativa:
      'Desatenção, sono em serviço ou consumo de álcool comprometem a segurança do posto e configuram falta grave disciplinar e operacional.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-15',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Avançado',
    enunciado:
      'A Portaria nº 22/2026 PF também regulamentou planos de curso para profissionais ligados aos sistemas eletrônicos de segurança. Quem pode atuar na operação de centrais de monitoramento?',
    alternativas: [
      'Apenas pessoas sem nenhum treinamento formal.',
      'Operadores de sistemas eletrônicos de segurança capacitados conforme os novos planos curriculares regulamentados pela Polícia Federal.',
      'Exclusivamente bombeiros militares da ativa.',
      'Somente menores de 18 anos em regime de estágio.',
    ],
    correta: 1,
    justificativa:
      'A Lei nº 14.967/2024 e a Portaria nº 22/2026 passaram a enquadrar e regulamentar operadores, técnicos externos e supervisores de segurança eletrônica.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-16',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'O que significa o conceito de "Prevenção de Perdas" integrado à rotina do vigilante em centros logísticos, varejo ou indústrias?',
    alternativas: [
      'Aplicar multas salariais diretamente nos funcionários do cliente.',
      'Identificar vulnerabilidades, prevenir furtos internos/externos, desvios de mercadorias e avarias mediante controle e observação.',
      'Substituir a contabilidade fiscal da empresa.',
      'Realizar revistas íntimas invasivas em todos os clientes na saída.',
    ],
    correta: 1,
    justificativa:
      'A prevenção de perdas atua sobre falhas de processos, acessos e controles para reduzir desvios sem violar direitos individuais.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-17',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Para que a transição entre turnos (rendição) ocorra com segurança, o vigilante que está saindo só deve deixar o posto quando:',
    alternativas: [
      'Der o horário exato no relógio, mesmo sem ninguém no posto.',
      'O vigilante substituto assumir formalmente o posto, conferindo armamento, munições, chaves, equipamentos e ocorrências registradas.',
      'O porteiro terceirizado da rua acenar de longe.',
      'Deixar a arma em cima da mesa para o próximo turno pegar depois.',
    ],
    correta: 1,
    justificativa:
      'O posto armado ou estratégico jamais pode ficar desguarnecido; a passagem de serviço exige conferência física e registro formal.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-18',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual requisito de saúde e aptidão deve ser comprovado periodicamente pelo candidato e pelo vigilante para obtenção e renovação da habilitação perante a PF?',
    alternativas: [
      'Atestado apenas de aptidão odontológica.',
      'Exames de saúde física e avaliação psicológica realizados por profissionais credenciados.',
      'Comprovante de residência em outro estado.',
      'Diploma de curso superior em direito.',
    ],
    correta: 1,
    justificativa:
      'A aptidão física e psicológica atestada por profissionais habilitados é requisito legal permanente para o exercício da profissão.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-19',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Avançado',
    enunciado:
      'Qual é o papel da avaliação de riscos (análise de vulnerabilidades) no planejamento da segurança privada?',
    alternativas: [
      'Aumentar os custos sem considerar as ameaças reais do local.',
      'Mapear ameaças, ativos críticos e fragilidades físicas ou procedimentais para definir barreiras e protocolos proporcionais.',
      'Eliminar a necessidade de extintores de incêndio.',
      'Autorizar vigilantes a realizarem patrulha armada em vias públicas.',
    ],
    correta: 1,
    justificativa:
      'A gestão de riscos orienta onde concentrar vigilância, iluminação, câmeras e controles de acesso com eficiência.',
    isStarter: true,
  },
  {
    id: 'starter-nsp-20',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Segundo a Lei nº 14.967/2024 e o Decreto nº 13.012/2026, a prestação de serviços de segurança privada sem autorização da Polícia Federal (clandestina) sujeita os envolvidos a:',
    alternativas: [
      'Apenas advertência verbal sem sanção.',
      'Interdição imediata das atividades, multas administrativas e eventual responsabilização penal cabível.',
      'Concessão automática de licença provisória por 5 anos.',
      'Isenção de fiscalização trabalhista e previdenciária.',
    ],
    correta: 1,
    justificativa:
      'A segurança privada clandestina é ilícita e combatida com rigor pela Polícia Federal por meio de autuações, encerramento e responsabilização legal.',
    isStarter: true,
  },

  // ==========================================================
  // 2. LEGISLAÇÃO APLICADA (20 questões)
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
  {
    id: 'starter-leg-6',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Nos termos do Código Penal Brasileiro (art. 25), configura-se legítima defesa quando o vigilante:',
    alternativas: [
      'Ataca preventivamente alguém apenas por suspeita subjetiva sem agressão.',
      'Usando moderadamente dos meios necessários, repele injusta agressão, atual ou iminente, a direito seu ou de outrem.',
      'Retalia um agressor que já foi desarmado e imobilizado.',
      'Efetua disparo de advertência para o alto durante discussão verbal.',
    ],
    correta: 1,
    justificativa:
      'A legítima defesa exige agressão injusta atual ou iminente, uso de meios necessários e moderação na repulsa.',
    isStarter: true,
  },
  {
    id: 'starter-leg-7',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Conforme a Lei nº 14.967/2024, é requisito obrigatório para o exercício da profissão de vigilante:',
    alternativas: [
      'Ser brasileiro nato ou naturalizado, ter idoneidade comprovada sem antecedentes impeditivos e aprovação em curso de formação.',
      'Possuir porte federal de arma particular para defesa pessoal.',
      'Ter servido obrigatoriamente nas Forças Armadas por no mínimo 5 anos.',
      'Possuir habilitação para condução de veículos pesados.',
    ],
    correta: 0,
    justificativa:
      'A lei exige nacionalidade brasileira, idade mínima de 21 anos, escolaridade exigida, aptidão física/psicológica, idoneidade e formação aprovada.',
    isStarter: true,
  },
  {
    id: 'starter-leg-8',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'O que prevê a Constituição Federal (art. 5º, XI) sobre a inviolabilidade do domicílio, relevante para vigilantes em condomínios e áreas residenciais?',
    alternativas: [
      'O vigilante pode ingressar livremente dentro das residências a qualquer hora sem autorização do morador.',
      'A casa é asilo inviolável do indivíduo, ninguém nela podendo penetrar sem consentimento do morador, salvo em flagrante delito ou desastre, ou para prestar socorro, ou, durante o dia, por determinação judicial.',
      'A inviolabilidade aplica-se apenas durante o período diurno.',
      'Síndicos podem autorizar o arrombamento de apartamentos por atraso de taxa condominial.',
    ],
    correta: 1,
    justificativa:
      'O ingresso sem consentimento em domicílio só é lícito em flagrante delito, desastre, socorro ou ordem judicial diurna.',
    isStarter: true,
  },
  {
    id: 'starter-leg-9',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Avançado',
    enunciado:
      'Qual crime comete o vigilante que exige vantagem econômica indevida para liberar acesso proibido ou deixar de cumprir dever contratual envolvendo fraude ou abuso?',
    alternativas: [
      'Exercício regular de direito.',
      'A conduta pode configurar infração penal (como extorsão, furto mediante fraude ou associação criminosa, conforme o caso) além de demissão por justa causa e cassação da habilitação.',
      'Mera irregularidade administrativa sem reflexo trabalhista ou penal.',
      'Legítima defesa patrimonial.',
    ],
    correta: 1,
    justificativa:
      'A falta de idoneidade ou envolvimento em ilícitos acarreta responsabilização penal, rescisão contratual e impedimento perante a Polícia Federal.',
    isStarter: true,
  },
  {
    id: 'starter-leg-10',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Sobre a retenção de documento original de identificação civil (RG ou CNH) de visitantes em portarias, a Lei nº 5.553/1968 estabelece que:',
    alternativas: [
      'É obrigatória como garantia de devolução do crachá.',
      'É proibida a retenção de documento de identificação pessoal, devendo ser devolvido imediatamente após a conferência ou anotação dos dados.',
      'É permitida apenas em prédios comerciais privados.',
      'Depende apenas de placa avisando na entrada.',
    ],
    correta: 1,
    justificativa:
      'A Lei nº 5.553/1968 veda reter documento original de identificação pessoal, constituindo contravenção penal.',
    isStarter: true,
  },
  {
    id: 'starter-leg-11',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Segundo o Decreto nº 13.012/2026 e a Portaria nº 22/2026 PF, qual a consequência para o vigilante que permanece sem realizar a atualização periódica (CAVG) após o vencimento do prazo legal?',
    alternativas: [
      'Continua trabalhando armado normalmente por prazo indeterminado.',
      'Fica impedido de exercer regularmente a profissão de vigilante e de renovar sua CNV até concluir o curso de atualização.',
      'Recebe promoção automática para supervisor.',
      'Pode substituir a atualização por curso online sem certificação da PF.',
    ],
    correta: 1,
    justificativa:
      'A manutenção da habilitação válida junto à Polícia Federal exige atualização periódica dentro dos prazos regulamentares.',
    isStarter: true,
  },
  {
    id: 'starter-leg-12',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual a diferença jurídica fundamental entre os crimes de FURTO (art. 155 do CP) e ROUBO (art. 157 do CP)?',
    alternativas: [
      'Não há diferença prática entre furto e roubo.',
      'No furto há subtração de coisa alheia móvel sem violência ou grave ameaça à pessoa; no roubo há emprego de violência ou grave ameaça contra a pessoa (ou redução da capacidade de resistência).',
      'O furto ocorre apenas à noite e o roubo apenas de dia.',
      'O roubo aplica-se apenas a bens imóveis.',
    ],
    correta: 1,
    justificativa:
      'A presença de violência ou grave ameaça contra a pessoa distingue o roubo do furto.',
    isStarter: true,
  },
  {
    id: 'starter-leg-13',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Nos termos da Lei nº 14.967/2024, os valores e bens segurados e as condições de trabalho do vigilante incluem obrigatoriamente:',
    alternativas: [
      'Seguro de vida em grupo contratado pelo empregador e adicional de periculosidade quando previsto em lei.',
      'Dispensa de registro em carteira de trabalho (CTPS).',
      'Custeio da arma e munição pelo próprio vigilante.',
      'Jornada sem direito a intervalo ou repouso.',
    ],
    correta: 0,
    justificativa:
      'O Estatuto assegura ao vigilante garantias como seguro de vida obrigatório, adicional de periculosidade conforme a CLT/lei e fornecimento de uniforme e equipamentos.',
    isStarter: true,
  },
  {
    id: 'starter-leg-14',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Avançado',
    enunciado:
      'O excesso culposo ou doloso na legítima defesa (art. 23, parágrafo único, do Código Penal) ocorre quando o vigilante:',
    alternativas: [
      'Age estritamente nos limites da necessidade e moderação.',
      'Após cessar a agressão injusta, continua agredindo ou atirando contra o agressor já neutralizado ou em fuga sem risco atual.',
      'Aciona a Polícia Militar imediatamente após conter um invasor.',
      'Usa apenas verbalização firme na portaria.',
    ],
    correta: 1,
    justificativa:
      'Quem excede os limites necessários da legítima defesa responde criminalmente pelo excesso doloso ou culposo.',
    isStarter: true,
  },
  {
    id: 'starter-leg-15',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual crime configura-se caso o vigilante restrinja ilegalmente a liberdade de alguém, trancando pessoa sem flagrante delito ou ordem judicial em sala por horas?',
    alternativas: [
      'Exercício regular do poder de polícia.',
      'Cárcere privado ou sequestro (art. 148 do Código Penal), além de possível abuso.',
      'Estado de necessidade justificante.',
      'Legítima defesa putativa obrigatória.',
    ],
    correta: 1,
    justificativa:
      'Fora do estrito flagrante delito com imediata comunicação policial, privar alguém de sua liberdade de locomoção é crime.',
    isStarter: true,
  },
  {
    id: 'starter-leg-16',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'De acordo com o Estatuto do Desarmamento (Lei nº 10.826/2003) em conjunto com a Lei nº 14.967/2024, o extravio, furto ou roubo de arma de fogo do posto de serviço exige:',
    alternativas: [
      'Silêncio absoluto para evitar prejuízo à empresa.',
      'Comunicação imediata à supervisão da empresa e registro de boletim de ocorrência policial, além de comunicação à Polícia Federal.',
      'Compra de outra arma similar no comércio local para repor.',
      'Registro apenas ao final do mês no livro de ponto.',
    ],
    correta: 1,
    justificativa:
      'A legislação exige comunicação imediata às autoridades policiais e registro formal em caso de perda, furto ou roubo de armamento.',
    isStarter: true,
  },
  {
    id: 'starter-leg-17',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Em relação à revista pessoal (busca pessoal) em empregados ou visitantes na portaria de empresa privada:',
    alternativas: [
      'O vigilante tem poder irrestrito para realizar revista íntima com desnudamento.',
      'A revista íntima é vedada por lei (CLT e CF); eventuais inspeções visuais de bolsas/volumes dependem de previsão contratual, consentimento, critérios impessoais e respeito à dignidade.',
      'Pode ser feita apenas em pessoas escolhidas pela cor da pele ou vestimenta.',
      'Dispensa a presença de profissional do mesmo sexo mesmo em contato físico excepcional.',
    ],
    correta: 1,
    justificativa:
      'O ordenamento proíbe revistas íntimas e vexatórias, exigindo impessoalidade, consentimento ou inspeção visual não invasiva.',
    isStarter: true,
  },
  {
    id: 'starter-leg-18',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Avançado',
    enunciado:
      'Qual excludente de ilicitude (art. 24 do Código Penal) ampara o vigilante que, em incêndio súbito no posto, arromba uma porta trancada para salvar vidas em perigo atual que não provocou?',
    alternativas: [
      'Estrito cumprimento do dever legal de trânsito.',
      'Estado de necessidade.',
      'Crime de dano qualificado sem justificativa.',
      'Omissão de socorro.',
    ],
    correta: 1,
    justificativa:
      'O estado de necessidade justifica o sacrifício de bem patrimonial para salvar direito próprio ou alheio (vida) de perigo atual inevitável.',
    isStarter: true,
  },
  {
    id: 'starter-leg-19',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Deixar de prestar assistência, quando possível fazê-lo sem risco pessoal, à pessoa ferida ou em grave e iminente perigo dentro do posto configura:',
    alternativas: [
      'Ato discricionário regular.',
      'Crime de omissão de socorro (art. 135 do Código Penal).',
      'Conduta recomendada para evitar responsabilidade.',
      'Infração exclusivamente de trânsito.',
    ],
    correta: 1,
    justificativa:
      'O art. 135 do CP pune quem deixa de prestar assistência ou de pedir socorro da autoridade pública quando possível sem risco pessoal.',
    isStarter: true,
  },
  {
    id: 'starter-leg-20',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Com a entrada em vigor da Portaria nº 22/2026 PF em agosto de 2026, qual diretriz reforçou a fiscalização das escolas de formação de vigilantes?',
    alternativas: [
      'Eliminação das aulas práticas de armamento e tiro.',
      'Controle rigoroso de frequência, gravação das avaliações práticas de tiro real e possibilidade regulamentada de simuladores de tiro.',
      'Dispensa de autorização prévia da Polícia Federal para abertura de novas turmas.',
      'Redução do curso de formação para 10 horas-aula.',
    ],
    correta: 1,
    justificativa:
      'A Portaria nº 22/2026 PF modernizou planos de curso e intensificou exigências de controle audiovisual nas provas práticas de tiro e uso de simuladores.',
    isStarter: true,
  },

  // ==========================================================
  // 3. DIREITOS HUMANOS (20 questões)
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
  {
    id: 'starter-dh-6',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Básico',
    enunciado:
      'A Declaração Universal dos Direitos Humanos (1948) proclama logo em seu artigo 1º que todos os seres humanos:',
    alternativas: [
      'Possuem direitos proporcionais à sua renda e escolaridade.',
      'Nascem livres e iguais em dignidade e direitos.',
      'Adquirem direitos fundamentais somente após os 21 anos.',
      'Estão dispensados de respeitar a lei em estabelecimentos privados.',
    ],
    correta: 1,
    justificativa:
      'A universalidade e a igualdade em dignidade são fundamentos da Declaração Universal dos Direitos Humanos.',
    isStarter: true,
  },
  {
    id: 'starter-dh-7',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'Nos termos da Lei nº 7.716/1989 e do art. 5º, XLII, da Constituição Federal, a prática de racismo ou discriminação por raça, cor, etnia, religião ou procedência nacional constitui:',
    alternativas: [
      'Simples contravenção punida apenas com advertência.',
      'Crime inafiançável e imprescritível, sujeito à pena de reclusão.',
      'Conduta tolerada em abordagens preventivas de segurança.',
      'Direito de opinião do profissional de portaria.',
    ],
    correta: 1,
    justificativa:
      'A Constituição estabelece que a prática do racismo é crime inafiançável e imprescritível; abordagens baseadas em perfil racial são ilegais e antiéticas.',
    isStarter: true,
  },
  {
    id: 'starter-dh-8',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao lidar com crianças ou adolescentes em situação de vulnerabilidade ou suspeita de ato infracional dentro do estabelecimento (ECA — Lei nº 8.069/1990), o vigilante deve:',
    alternativas: [
      'Submeter o menor a constrangimento público e agressões verbais.',
      'Respeitar a condição peculiar de pessoa em desenvolvimento, preservando sua imagem e integridade e acionando responsáveis, Conselho Tutelar ou autoridade policial.',
      'Manter o adolescente algemado em depósito isolado até o dia seguinte.',
      'Divulgar fotos do adolescente em grupos de aplicativos.',
    ],
    correta: 1,
    justificativa:
      'O Estatuto da Criança e do Adolescente proíbe exposição vexatória, agressões e privação arbitrária de liberdade.',
    isStarter: true,
  },
  {
    id: 'starter-dh-9',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Básico',
    enunciado:
      'O que significa o princípio da isonomia (igualdade perante a lei) na rotina do vigilante em shoppings, bancos e hospitais?',
    alternativas: [
      'Aplicar as regras de controle de acesso e segurança de forma justa, cortês e idêntica a todos, sem privilégios ou hostilidades arbitrárias.',
      'Permitir entrada sem identificação apenas a pessoas bem vestidas.',
      'Barrar pessoas em situação de vulnerabilidade social sem critério objetivo.',
      'Exigir pagamento de taxa extra para acesso prioritário.',
    ],
    correta: 0,
    justificativa:
      'Regras de acesso claras e aplicadas sem discriminação asseguram tratamento igualitário e reduzem conflitos e processos judiciais.',
    isStarter: true,
  },
  {
    id: 'starter-dh-10',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Avançado',
    enunciado:
      'Qual documento internacional da ONU orienta mundialmente os agentes encarregados de fazer cumprir a lei quanto ao respeito à vida e ao uso mínimo necessário da força?',
    alternativas: [
      'Tratado de Comércio Marítimo.',
      'Código de Conduta para os Funcionários Responsáveis pela Aplicação da Lei e Princípios Básicos sobre o Uso da Força e Armas de Fogo.',
      'Estatuto Internacional da Aviação Civil.',
      'Convenção sobre Patentes Industriais.',
    ],
    correta: 1,
    justificativa:
      'Os Princípios Básicos da ONU são referência doutrinária direta para Direitos Humanos e Uso Progressivo da Força na formação de vigilantes.',
    isStarter: true,
  },
  {
    id: 'starter-dh-11',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'Sobre a liberdade de expressão e de manifestação pacífica nas imediações externas (via pública) de um prédio corporativo vigiado:',
    alternativas: [
      'O vigilante deve dispersar manifestantes na calçada pública com uso de bastão.',
      'A via pública é espaço de competência da segurança pública; o vigilante deve proteger os acessos internos, manter diálogo preventivo e acionar a Polícia Militar se houver risco ao patrimônio ou às pessoas.',
      'O vigilante pode apreender faixas e celulares na rua.',
      'Deve-se acionar jatos de água dos hidrantes contra pedestres na calçada.',
    ],
    correta: 1,
    justificativa:
      'A atuação do vigilante restringe-se ao perímetro protegido; ocorrências em via pública são atribuição das polícias.',
    isStarter: true,
  },
  {
    id: 'starter-dh-12',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Básico',
    enunciado:
      'Ao observar uma mulher sofrendo violência doméstica ou agressão física dentro da área comum de um condomínio ou estabelecimento comercial, o vigilante deve:',
    alternativas: [
      'Omitir-se alegando que é assunto particular do casal.',
      'Intervir de forma segura e proporcional para cessar a agressão atual, acolher a vítima em segurança e acionar imediatamente a Polícia Militar (190).',
      'Aconselhar a vítima a ir embora sem registrar ocorrência.',
      'Ameaçar a vítima para não chamar a polícia.',
    ],
    correta: 1,
    justificativa:
      'Proteger a integridade física da vítima e acionar a polícia em casos de violência contra a mulher é dever cidadão, humano e profissional.',
    isStarter: true,
  },
  {
    id: 'starter-dh-13',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'A utilização de algemas, mesmo em situações excepcionais de flagrante delito por forças policiais (Súmula Vinculante 11 do STF), só é lícita quando houver:',
    alternativas: [
      'Simples vontade do agente para fotografar o preso.',
      'Resistência e fundado receio de fuga ou de perigo à integridade física própria ou alheia.',
      'Qualquer infração de menor potencial ofensivo com pessoa colaborativa.',
      'Atraso na entrega de encomenda na portaria.',
    ],
    correta: 1,
    justificativa:
      'A contenção física severa e o uso excepcional de algemas exigem necessidade real ligada a resistência, fuga ou perigo, sob pena de responsabilidade.',
    isStarter: true,
  },
  {
    id: 'starter-dh-14',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Básico',
    enunciado:
      'Qual direito fundamental garante que ninguém será obrigado a fazer ou deixar de fazer alguma coisa senão em virtude de lei (art. 5º, II, da CF)?',
    alternativas: [
      'Princípio da impunidade.',
      'Princípio da legalidade.',
      'Princípio do sigilo bancário.',
      'Princípio da autotutela armada.',
    ],
    correta: 1,
    justificativa:
      'O princípio da legalidade limita o poder de coerção apenas ao que a lei autoriza, impedindo ordens arbitrárias do vigilante.',
    isStarter: true,
  },
  {
    id: 'starter-dh-15',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Avançado',
    enunciado:
      'No atendimento a cidadãos estrangeiros ou pessoas com barreiras linguísticas no posto de serviço, a postura compatível com os Direitos Humanos consiste em:',
    alternativas: [
      'Recusar atendimento de forma ríspida.',
      'Manter paciência, comunicação clara ou auxílio de tradução/colega, garantindo o mesmo respeito dispensado a nacionais.',
      'Exigir depósito financeiro em espécie para permitir acesso à recepção.',
      'Reter o passaporte original durante toda a visita.',
    ],
    correta: 1,
    justificativa:
      'A Constituição assegura aos estrangeiros no país a inviolabilidade do direito à vida, à liberdade, à igualdade e à dignidade.',
    isStarter: true,
  },
  {
    id: 'starter-dh-16',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual o impacto do preconceito ou da abordagem seletiva (por aparência) na atividade de segurança privada?',
    alternativas: [
      'Melhora a imagem da empresa contratante.',
      'Desvia a atenção de riscos reais, viola Direitos Humanos e gera graves condenações civis e criminais para o profissional e a empresa.',
      'É incentivado pela Polícia Federal nas fiscalizações.',
      'Substitui o treinamento técnico em vigilância.',
    ],
    correta: 1,
    justificativa:
      'A abordagem técnica observa comportamentos concretos e procedimentos objetivos, jamais estereótipos pessoais.',
    isStarter: true,
  },
  {
    id: 'starter-dh-17',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Básico',
    enunciado:
      'Nos termos do Estatuto da Pessoa Idosa (Lei nº 10.741/2003), pessoas com idade igual ou superior a 60 anos têm direito a:',
    alternativas: [
      'Atendimento ao final da fila por segurança.',
      'Atendimento preferencial imediato e proteção contra qualquer forma de negligência, discriminação ou violência.',
      'Isenção de apresentar qualquer identificação em bancos.',
      'Acesso apenas mediante acompanhamento de advogado.',
    ],
    correta: 1,
    justificativa:
      'A prioridade e o respeito integral à pessoa idosa são garantias legais obrigatórias em estabelecimentos públicos e privados.',
    isStarter: true,
  },
  {
    id: 'starter-dh-18',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Intermediário',
    enunciado:
      'A presunção de inocência (art. 5º, LVII, da CF) ensina ao vigilante que, diante de uma suspeita de furto sem certeza visual ou comprovação:',
    alternativas: [
      'Deve-se acusar publicamente o cliente em voz alta na frente de todos.',
      'Deve-se agir com máxima cautela, discrição e respaldo factual, evitando acusações infundadas que configurem calúnia, injúria ou difamação.',
      'Pode-se aplicar punição física preventiva.',
      'É permitido publicar a foto do suspeito no mural da portaria.',
    ],
    correta: 1,
    justificativa:
      'Abordagens precipitadas e acusatórias geram danos morais severos e crimes contra a honra.',
    isStarter: true,
  },
  {
    id: 'starter-dh-19',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Avançado',
    enunciado:
      'Por que a disciplina de Direitos Humanos é obrigatória no Curso de Formação de Vigilante segundo a Polícia Federal e a Portaria nº 22/2026?',
    alternativas: [
      'Apenas para preencher carga horária sem aplicação prática.',
      'Porque o vigilante lida diretamente com liberdades individuais e instrumentos de força, exigindo atuação ética, legal e protetora da vida humana.',
      'Para substituir o estudo de armamento e tiro.',
      'Para habilitar o vigilante a atuar como juiz de paz.',
    ],
    correta: 1,
    justificativa:
      'Direitos Humanos e eficiência operacional caminham juntos: legitimam a segurança privada e protegem a vida e a dignidade de todos.',
    isStarter: true,
  },
  {
    id: 'starter-dh-20',
    ownerId: 'starter',
    disciplina: 'Direitos Humanos',
    dificuldade: 'Básico',
    enunciado:
      'Diante de uma pessoa em surto psicológico ou crise emocional aguda no posto de serviço, a atitude compatível com os Direitos Humanos é:',
    alternativas: [
      'Zombar ou provocar a pessoa para que ela saia correndo.',
      'Manter distância segura, falar com voz calma e não ameaçadora, afastar curiosos e acionar auxílio médico (SAMU 192) ou apoio especializado.',
      'Aplicar golpes imediatos para silenciar a pessoa.',
      'Trancar a pessoa sem ventilação e desligar as luzes.',
    ],
    correta: 1,
    justificativa:
      'Crises de saúde mental exigem redução de estímulos, calma, segurança do ambiente e acionamento de atendimento médico.',
    isStarter: true,
  },

  // ==========================================================
  // 4. RELAÇÕES HUMANAS NO TRABALHO (20 questões)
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
  {
    id: 'starter-rht-6',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Básico',
    enunciado:
      'O que significa praticar a "escuta ativa" no atendimento de portaria ou central de ocorrências?',
    alternativas: [
      'Interromper o visitante antes que ele termine a frase.',
      'Ouvir com atenção plena, manter contato visual adequado e confirmar o entendimento da necessidade antes de responder.',
      'Fingir que ouve enquanto mexe em mensagens pessoais.',
      'Concordar com pedidos proibidos apenas para encerrar a conversa.',
    ],
    correta: 1,
    justificativa:
      'A escuta ativa evita mal-entendidos, demonstra respeito e permite orientar com rapidez e precisão.',
    isStarter: true,
  },
  {
    id: 'starter-rht-7',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual a diferença entre postura ASSERTIVA e postura AGRESSIVA ao negar a entrada de pessoa não autorizada?',
    alternativas: [
      'Na assertiva, o vigilante é firme na regra, porém educado e claro; na agressiva, há grosseria, humilhação ou hostilidade.',
      'Ambas exigem gritar para impor autoridade.',
      'A postura assertiva significa ceder e liberar a entrada sem autorização.',
      'Não existe diferença prática entre assertividade e agressividade.',
    ],
    correta: 0,
    justificativa:
      'A assertividade alia firmeza no cumprimento das normas do posto com respeito e controle emocional.',
    isStarter: true,
  },
  {
    id: 'starter-rht-8',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Básico',
    enunciado:
      'Como a apresentação pessoal do vigilante (uniforme limpo, passado, higiene e postura ereta) influencia as relações humanas no posto?',
    alternativas: [
      'Não tem influência alguma sobre a percepção dos usuários.',
      'Gera credibilidade imediata, facilita a aceitação das orientações de segurança e valoriza a profissão.',
      'Dispensa o cumprimento dos horários de ronda.',
      'Serve apenas para dias de festa na empresa.',
    ],
    correta: 1,
    justificativa:
      'A boa apresentação pessoal transmite profissionalismo, disciplina e respeito ao ambiente de trabalho e ao público.',
    isStarter: true,
  },
  {
    id: 'starter-rht-9',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Intermediário',
    enunciado:
      'Na relação profissional entre o vigilante terceirizado e os gestores da empresa tomadora de serviços (cliente):',
    alternativas: [
      'O vigilante deve ignorar orientações operacionais do contrato.',
      'Deve-se manter cordialidade, profissionalismo e seguir as normas contratuais, reportando pedidos fora do escopo legal à própria empresa de vigilância.',
      'O vigilante deve aceitar tarefas domésticas ou particulares fora da função de segurança.',
      'Deve-se participar de disputas políticas internas dos funcionários do cliente.',
    ],
    correta: 1,
    justificativa:
      'O equilíbrio entre cortesia com o cliente e fidelidade às normas da empresa de segurança previne desvios de função e conflitos.',
    isStarter: true,
  },
  {
    id: 'starter-rht-10',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Avançado',
    enunciado:
      'O conceito de Inteligência Emocional aplicada ao trabalho do vigilante envolve principalmente:',
    alternativas: [
      'Reprimir todas as emoções até explodir no final do turno.',
      'Reconhecer e gerenciar as próprias emoções sob pressão e compreender o estado emocional do outro para conduzir interações com equilíbrio.',
      'Agir por impulso imediato em qualquer provocação.',
      'Evitar falar com colegas e clientes durante todo o plantão.',
    ],
    correta: 1,
    justificativa:
      'Autocontrole e empatia são competências-chave para evitar escaladas desnecessárias de conflitos em serviço.',
    isStarter: true,
  },
  {
    id: 'starter-rht-11',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Básico',
    enunciado:
      'Qual atitude prejudica gravemente o ambiente de trabalho e a segurança operacional em uma equipe de vigilância?',
    alternativas: [
      'Colaboração mútua e comunicação clara pelo rádio.',
      'Espalhar boatos, criar panelinhas, sonegar informações de turno ou desrespeitar colegas.',
      'Apoiar colegas recém-admitidos na adaptação ao posto.',
      'Registrar fielmente as alterações no livro de ocorrências.',
    ],
    correta: 1,
    justificativa:
      'Fofocas e omissões minam a confiança entre parceiros de serviço, essencial em situações de risco.',
    isStarter: true,
  },
  {
    id: 'starter-rht-12',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao orientar um visitante que desconhece as regras internas de acesso do prédio, qual frase reflete boa técnica de atendimento?',
    alternativas: [
      '"Você não sabe ler a placa ali fora? Aqui não entra assim!"',
      '"Bom dia! Para sua segurança e controle interno, preciso confirmar sua visita e fazer um breve cadastro, por favor."',
      '"Fica esperando aí fora até eu resolver outra coisa."',
      '"Não sou obrigado a explicar as regras para ninguém."',
    ],
    correta: 1,
    justificativa:
      'Explicar o motivo da regra com cordialidade e saudação inicial reduz resistências e gera cooperação.',
    isStarter: true,
  },
  {
    id: 'starter-rht-13',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Intermediário',
    enunciado:
      'O que é "empatia profissional" no contexto das relações humanas no posto de serviço?',
    alternativas: [
      'Deixar de cumprir as regras de segurança por pena ou amizade.',
      'Colocar-se no lugar do usuário para entender sua pressa ou preocupação, oferecendo orientação acolhedora sem abrir mão da segurança.',
      'Assumir problemas financeiros pessoais dos clientes.',
      'Permitir entrada sem crachá para evitar desconforto.',
    ],
    correta: 1,
    justificativa:
      'Empatia não significa permissividade: combina respeito ao sentimento do outro com cumprimento firme das normas.',
    isStarter: true,
  },
  {
    id: 'starter-rht-14',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Básico',
    enunciado:
      'Na comunicação não verbal durante o atendimento, qual comportamento transmite profissionalismo e atenção?',
    alternativas: [
      'Ficar encostado na parede com mãos nos bolsos e olhar entediado.',
      'Manter postura alerta, expressão serena, contato visual cortês e gestos comedidos.',
      'Bocejar repetidamente na frente dos visitantes.',
      'Manter fones de ouvido musicais durante o expediente.',
    ],
    correta: 1,
    justificativa:
      'Grande parte da comunicação humana é não verbal; postura atenta transmite prontidão e respeito.',
    isStarter: true,
  },
  {
    id: 'starter-rht-15',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Avançado',
    enunciado:
      'Quando o vigilante recebe uma crítica construtiva ou feedback corretivo de seu supervisor operacional, a postura madura consiste em:',
    alternativas: [
      'Reagir com hostilidade e culpar imediatamente os colegas de turno.',
      'Ouvir atentamente, esclarecer dúvidas sobre o procedimento correto e ajustar a conduta para elevar a qualidade do serviço.',
      'Faltar ao plantão seguinte em represália.',
      'Ignorar o supervisor na frente dos clientes.',
    ],
    correta: 1,
    justificativa:
      'A receptividade ao feedback fortalece o aprendizado contínuo, a segurança da equipe e o crescimento profissional.',
    isStarter: true,
  },
  {
    id: 'starter-rht-16',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Intermediário',
    enunciado:
      'O respeito à diversidade no ambiente de trabalho (gênero, idade, orientação, religião, origem e opiniões) exige que o profissional:',
    alternativas: [
      'Faça piadas ou apelidos pejorativos com colegas recém-chegados.',
      'Trate todos os colegas e usuários com igual consideração, evitando assédio moral, sexual ou qualquer discriminação.',
      'Exclua colegas mais jovens ou mais velhos das decisões de equipe.',
      'Imponha suas crenças pessoais durante o atendimento.',
    ],
    correta: 1,
    justificativa:
      'Ambientes respeitosos e livres de assédio reduzem estresse ocupacional, rotatividade e passivos jurídicos.',
    isStarter: true,
  },
  {
    id: 'starter-rht-17',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Básico',
    enunciado:
      'Em situações de alta pressão ou emergência com público (ex.: fila longa ou queda de sistema de acesso), o vigilante ajuda a equipe ao:',
    alternativas: [
      'Sumir da portaria até a fila diminuir.',
      'Comunicar com clareza o motivo da demora, organizar o fluxo com calma e pedir apoio da recepção ou supervisão.',
      'Gritar com os primeiros da fila para manter silêncio.',
      'Liberar o acesso irrestrito sem controle.',
    ],
    correta: 1,
    justificativa:
      'Informação transparente e organização acalmam o público e reduzem a ansiedade coletiva.',
    isStarter: true,
  },
  {
    id: 'starter-rht-18',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual atitude expressa responsabilidade e ética profissional ao encontrar um objeto de valor esquecido por um visitante na recepção?',
    alternativas: [
      'Guardar para si caso ninguém volte em 10 minutos.',
      'Recolher, registrar formalmente no livro/protocolo de achados e perdidos e entregar ao setor responsável ou ao dono identificado.',
      'Jogar no lixo para manter a bancada limpa.',
      'Entregar ao primeiro desconhecido que passar pela rua.',
    ],
    correta: 1,
    justificativa:
      'Honestidade e rastreabilidade no controle de pertences preservam a confiança no serviço de vigilância e evitam crime de apropriação.',
    isStarter: true,
  },
  {
    id: 'starter-rht-19',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Avançado',
    enunciado:
      'Como prevenir o esgotamento emocional e o estresse excessivo em postos de atendimento intenso ao público?',
    alternativas: [
      'Levar ofensas impessoais para o lado pessoal e guardar ressentimento.',
      'Separar provocações direcionadas à função da pessoa, manter comunicação assertiva, pausas regulares e suporte da equipe.',
      'Responder toda reclamação com ironia.',
      'Evitar dormir nos intervalos de folga.',
    ],
    correta: 1,
    justificativa:
      'Compreender que muitas reações exaltadas visam a situação, e não o vigilante como indivíduo, protege a saúde mental do profissional.',
    isStarter: true,
  },
  {
    id: 'starter-rht-20',
    ownerId: 'starter',
    disciplina: 'Relações Humanas no Trabalho',
    dificuldade: 'Básico',
    enunciado:
      'A hierarquia e a disciplina na prestação de serviços de vigilância significam que:',
    alternativas: [
      'O subordinado deve cumprir ordens manifestamente criminosas sem questionar.',
      'Deve-se respeitar a estrutura de comando e os regulamentos da empresa dentro da legalidade, executando com zelo as atribuições do posto.',
      'Superiores podem ofender verbalmente os vigilantes.',
      'Cada vigilante define livremente seu próprio horário de saída.',
    ],
    correta: 1,
    justificativa:
      'Disciplina consciente alia respeito às normas e chefias com observância rigorosa da lei e da ética profissional.',
    isStarter: true,
  },
];
