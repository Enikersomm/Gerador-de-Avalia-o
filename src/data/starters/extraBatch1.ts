import type { Question } from '../../types';

export const STARTER_EXTRA_BATCH_1: Question[] = [
  // ==========================================================
  // 1. NOÇÕES DE SEGURANÇA PRIVADA (+10 questões)
  // ==========================================================
  {
    id: 'starter-extra-nsp-1',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Segundo a Lei nº 14.967/2024, qual é a natureza jurídica da prestação de serviços de segurança privada no Brasil?',
    alternativas: [
      'Atividade complementar à segurança pública, sujeita à autorização, controle e fiscalização da Polícia Federal.',
      'Serviço público exclusivo exercido por delegação das prefeituras.',
      'Atividade livre de fiscalização estatal quando prestada em condomínios residenciais.',
      'Subdivisão operacional das Polícias Militares estaduais.',
    ],
    correta: 0,
    justificativa:
      'Conforme a Lei nº 14.967/2024, a segurança privada é atividade complementar à segurança pública, autorizada e fiscalizada pela Polícia Federal.',
    isStarter: true,
  },
  {
    id: 'starter-extra-nsp-2',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'De acordo com o Decreto nº 13.012/2026, a segurança privada orgânica ocorre quando:',
    alternativas: [
      'Uma empresa ou instituição constitui serviço próprio de vigilância para proteger exclusivamente seu próprio patrimônio e pessoal, com autorização da PF.',
      'Uma empresa especializada vende serviços de vigilância para terceiros.',
      'Moradores contratam vigias informais de rua sem registro.',
      'Uma empresa terceiriza apenas o serviço de limpeza e portaria.',
    ],
    correta: 0,
    justificativa:
      'O serviço orgânico de segurança é instituído por pessoa jurídica não especializada para proteção exclusiva de seu próprio patrimônio e pessoal, mediante autorização da PF.',
    isStarter: true,
  },
  {
    id: 'starter-extra-nsp-3',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual atividade é considerada privativa de vigilante habilitado, sendo proibida a porteiros e controladores de acesso segundo o Decreto nº 13.012/2026?',
    alternativas: [
      'Realizar rondas ostensivas armadas ou desarmadas para prevenir e reprimir ilícitos patrimoniais.',
      'Receber correspondências e encomendas na recepção.',
      'Anotar placas de veículos autorizados em planilha administrativa.',
      'Operar interfone e abrir portão eletrônico após autorização do morador.',
    ],
    correta: 0,
    justificativa:
      'A vigilância patrimonial ostensiva, armada ou desarmada, com finalidade preventiva e repressiva imediata nos limites do posto, é atribuição privativa de vigilante habilitado.',
    isStarter: true,
  },
  {
    id: 'starter-extra-nsp-4',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'Sobre o plano de segurança em estabelecimentos financeiros previsto na Lei nº 14.967/2024, é obrigatório:',
    alternativas: [
      'Aprovação prévia pela Polícia Federal contendo dispositivos de segurança como vigilantes armados, alarme monitorado e CFTV.',
      'Apenas a instalação de uma placa informativa na entrada da agência.',
      'Contratação exclusiva de porteiros sem porte de arma.',
      'Aprovação apenas pelo gerente regional do banco sem vistoria policial.',
    ],
    correta: 0,
    justificativa:
      'Estabelecimentos financeiros dependem de plano de segurança aprovado pela Polícia Federal, contemplando vigilantes e sistemas eletrônicos exigidos em lei.',
    isStarter: true,
  },
  {
    id: 'starter-extra-nsp-5',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado: 'A atuação preventiva do vigilante baseia-se na tríade:',
    alternativas: [
      'Observar, avaliar e agir (ou acionar apoio) dentro dos limites legais.',
      'Investigar, prender e julgar suspeitos no posto.',
      'Confrontar, perseguir e punir infratores em via pública.',
      'Ignorar, omitir e aguardar o término do turno.',
    ],
    correta: 0,
    justificativa:
      'A prevenção eficaz consiste em observar continuamente o ambiente, avaliar riscos e agir ou acionar o apoio adequado dentro da legalidade.',
    isStarter: true,
  },
  {
    id: 'starter-extra-nsp-6',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Intermediário',
    enunciado:
      'Em eventos sociais, esportivos ou culturais de grande porte, a segurança privada atuante no controle de público deve:',
    alternativas: [
      'Ser exercida por vigilantes habilitados em segurança de eventos, atuando preventivamente e em integração com os órgãos de segurança pública.',
      'Ser feita por seguranças informais sem curso de formação.',
      'Utilizar armas de fogo no meio da multidão.',
      'Substituir o policiamento externo da Polícia Militar nas vias públicas.',
    ],
    correta: 0,
    justificativa:
      'A segurança de grandes eventos é exercida por vigilantes com extensão específica, de forma preventiva e coordenada com os órgãos públicos.',
    isStarter: true,
  },
  {
    id: 'starter-extra-nsp-7',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      "O que caracteriza o 'ponto vulnerável' na análise de risco de um posto de vigilância patrimonial?",
    alternativas: [
      'Qualquer falha física, humana ou procedimental (como muro baixo, portão sem trava ou falta de iluminação) que facilite a ação criminosa.',
      'O local onde fica guardado o livro de ocorrências.',
      'A sala de descanso da equipe de vigilância.',
      'O posto de atendimento médico da empresa.',
    ],
    correta: 0,
    justificativa:
      'Ponto vulnerável é qualquer fragilidade estrutural, tecnológica, humana ou de rotina que aumente a exposição do patrimônio a invasões ou sinistros.',
    isStarter: true,
  },
  {
    id: 'starter-extra-nsp-8',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'Qual é o dever do vigilante em relação aos bens e valores confiados à sua guarda durante o turno?',
    alternativas: [
      'Zelar pela integridade, fiscalizar movimentações atípicas e comunicar imediatamente qualquer avaria ou tentativa de subtração.',
      'Utilizar os bens da empresa para uso pessoal durante a madrugada.',
      'Permitir a retirada de equipamentos sem nota de autorização.',
      'Deixar o posto desguarnecido para ajudar na carga de caminhões.',
    ],
    correta: 0,
    justificativa:
      'Compete ao vigilante proteger a incolumidade física das pessoas e a integridade dos bens no posto, comunicando prontamente qualquer anormalidade.',
    isStarter: true,
  },
  {
    id: 'starter-extra-nsp-9',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado:
      'A Carteira Nacional de Vigilante (CNV) é de porte obrigatório pelo profissional:',
    alternativas: [
      'Sempre que estiver em efetivo serviço, acompanhada de documento oficial de identidade.',
      'Apenas nos dias de fiscalização agendada pela Polícia Federal.',
      'Somente quando estiver trabalhando armado em bancos.',
      'Durante as férias e folgas semanais.',
    ],
    correta: 0,
    justificativa:
      'O porte da CNV válida em serviço é obrigatório para comprovar a regularidade da habilitação profissional perante a fiscalização da Polícia Federal.',
    isStarter: true,
  },
  {
    id: 'starter-extra-nsp-10',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Privada',
    dificuldade: 'Básico',
    enunciado: 'A postura profissional do vigilante no posto de serviço exige:',
    alternativas: [
      'Atenção constante ao entorno, postura ereta, evitando o uso de celular pessoal e distrações que comprometam a vigilância.',
      'Manter-se sentado de olhos fechados para economizar energia no turno noturno.',
      'Conversar longamente com visitantes enquanto deixa o portão aberto.',
      'Usar fones de ouvido ouvindo música durante a ronda.',
    ],
    correta: 0,
    justificativa:
      'A vigilância ostensiva depende de prontidão, atenção contínua e apresentação disciplinada, incompatíveis com distrações como celular pessoal ou fones.',
    isStarter: true,
  },

  // ==========================================================
  // 2. LEGISLAÇÃO APLICADA (+8 questões recebidas)
  // ==========================================================
  {
    id: 'starter-extra-lap-1',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Segundo o Código Penal Brasileiro (Art. 23), são causas de exclusão de ilicitude que amparam a ação do vigilante:',
    alternativas: [
      'Estado de necessidade, legítima defesa, estrito cumprimento de dever legal ou exercício regular de direito.',
      'Apenas obediência hierárquica a ordens ilegais do supervisor.',
      'Vingança privada e defesa da honra após o crime consumado.',
      'Embriaguez voluntária e emoção violenta.',
    ],
    correta: 0,
    justificativa:
      'O art. 23 do Código Penal prevê exatamente as quatro excludentes de ilicitude: estado de necessidade, legítima defesa, estrito cumprimento de dever legal e exercício regular de direito.',
    isStarter: true,
  },
  {
    id: 'starter-extra-lap-2',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Sobre a prisão em flagrante prevista no Art. 301 do Código de Processo Penal, é correto afirmar que:',
    alternativas: [
      'Qualquer do povo (incluindo o vigilante) pode prender quem quer que seja encontrado em flagrante delito, devendo entregá-lo imediatamente à autoridade policial.',
      'Apenas delegados de polícia podem deter alguém em flagrante.',
      'O vigilante pode manter o detido preso na empresa por até 24 horas para interrogatório.',
      'O vigilante pode aplicar castigo físico antes de chamar a polícia.',
    ],
    correta: 0,
    justificativa:
      'Pelo art. 301 do CPP, qualquer cidadão tem a faculdade de efetuar prisão em flagrante delito, encaminhando o detido imediatamente à autoridade policial.',
    isStarter: true,
  },
  {
    id: 'starter-extra-lap-3',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'De acordo com a Portaria nº 22/2026 da Polícia Federal, qual é a frequência mínima exigida do aluno para aprovação nos cursos de formação, aperfeiçoamento e atualização?',
    alternativas: [
      'Frequência mínima de 90% da carga horária em cada disciplina, além da aprovação nas avaliações.',
      'Frequência mínima de 50% apenas nas aulas práticas.',
      'Não há controle de frequência se o aluno passar na prova escrita.',
      'Frequência mínima de 75% apenas no último dia de aula.',
    ],
    correta: 0,
    justificativa:
      'A Portaria nº 22/2026 PF exige frequência mínima de 90% em cada disciplina do curso, cumulativamente à aprovação nas avaliações.',
    isStarter: true,
  },
  {
    id: 'starter-extra-lap-4',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Conforme a Portaria nº 22/2026 da PF, qual a nota mínima exigida para aprovação nas avaliações teóricas e práticas dos cursos de vigilante?',
    alternativas: [
      'Nota mínima de 6,0 (seis) em uma escala de 0 a 10 em cada avaliação.',
      'Nota mínima de 5,0 apenas na média geral.',
      'Nota mínima de 8,0 somente na prova de educação física.',
      'Aprovação automática mediante pagamento da taxa do curso.',
    ],
    correta: 0,
    justificativa:
      'A Portaria nº 22/2026 PF estabelece aproveitamento mínimo de 6,0 pontos (em escala de 0 a 10) nas avaliações aplicadas.',
    isStarter: true,
  },
  {
    id: 'starter-extra-lap-5',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      "Comete o crime de 'exercício arbitrário das próprias razões' ou 'abuso/constrangimento ilegal' o vigilante que:",
    alternativas: [
      'Retém documentos pessoais originais de visitantes como garantia ou realiza busca íntima invasiva sem autorização legal.',
      'Solicita identificação na portaria para cadastro no sistema.',
      'Aciona a Polícia Militar diante de um furto em andamento.',
      'Impede a entrada de pessoa não autorizada em área restrita.',
    ],
    correta: 0,
    justificativa:
      'A retenção de documento de identificação original e a revista íntima forçada configuram ilícitos e abuso contra direitos individuais.',
    isStarter: true,
  },
  {
    id: 'starter-extra-lap-6',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'De acordo com a Lei nº 14.967/2024, a prestação de serviços de segurança privada sem autorização da Polícia Federal (segurança clandestina) sujeita os infratores a:',
    alternativas: [
      'Interdição imediata do estabelecimento, multa administrativa e responsabilização penal.',
      'Apenas advertência verbal sem multa.',
      'Regularização automática após 1 ano de funcionamento.',
      'Isenção de responsabilidade se o contratante for empresa privada.',
    ],
    correta: 0,
    justificativa:
      'A Lei nº 14.967/2024 prevê interdição, sanções administrativas pecuniárias e tipificação penal para a atividade clandestina de segurança privada.',
    isStarter: true,
  },
  {
    id: 'starter-extra-lap-7',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Intermediário',
    enunciado:
      'Sobre os cursos de extensão (aperfeiçoamento) previstos na Portaria nº 22/2026 da PF, para atuar em Transporte de Valores ou Escolta Armada o profissional deve:',
    alternativas: [
      'Possuir o Curso de Formação de Vigilante concluído e realizar o respectivo curso de aperfeiçoamento específico homologado pela PF.',
      'Fazer apenas o curso de extensão sem precisar da formação básica de vigilante.',
      'Ter apenas carteira de habilitação categoria B.',
      'Receber treinamento interno informal dado pelo gerente da transportadora.',
    ],
    correta: 0,
    justificativa:
      'A atuação em modalidades especializadas exige formação básica prévia de vigilante concluída e aprovação no curso de extensão/aperfeiçoamento homologado pela PF.',
    isStarter: true,
  },
  {
    id: 'starter-extra-lap-8',
    ownerId: 'starter',
    disciplina: 'Legislação Aplicada',
    dificuldade: 'Básico',
    enunciado:
      'Segundo o Estatuto do Desarmamento (Lei nº 10.826/2003) e a Lei nº 14.967/2024, a propriedade e a responsabilidade pela guarda das armas utilizadas pelos vigilantes em serviço pertencem:',
    alternativas: [
      'À empresa de segurança privada autorizada pela Polícia Federal.',
      'Ao próprio vigilante, que deve comprar sua arma.',
      'Ao sindicato da categoria.',
      'À prefeitura do município onde fica o posto.',
    ],
    correta: 0,
    justificativa:
      'O armamento e munição empregados no serviço de vigilância são de propriedade e guarda da empresa autorizada (ou orgânica autorizada), nunca de propriedade particular do vigilante em serviço.',
    isStarter: true,
  },
];
