import type { Question } from '../../types';

export const STARTER_GROUP_4: Question[] = [
  // ==========================================================
  // 13. NOÇÕES DE SEGURANÇA ELETRÔNICA (20 questões)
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
  {
    id: 'starter-se-6',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Básico',
    enunciado:
      'Qual a função dos sensores magnéticos instalados em portas, portões e janelas ligados à central de alarme?',
    alternativas: [
      'Gravar áudio da conversa dentro da sala.',
      'Detectar a abertura indevida (afastamento entre o ímã e o contato) quando o setor estiver armado, disparando alerta na central.',
      'Medir a temperatura do ar-condicionado.',
      'Trancar mecanicamente cofres bancários.',
    ],
    correta: 1,
    justificativa:
      'Sensores magnéticos monitoram abertura física de acessos e integram a primeira linha de detecção perimetral interna.',
    isStarter: true,
  },
  {
    id: 'starter-se-7',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Intermediário',
    enunciado:
      'Sensores de barreira por feixe infravermelho ativo (IVA), instalados em pares ao longo de muros e portões, funcionam detectando:',
    alternativas: [
      'Ruídos acima de 100 decibéis.',
      'A interrupção dos feixes invisíveis entre o transmissor e o receptor causada pela passagem de um corpo pelo perímetro.',
      'Mudanças de umidade do solo.',
      'Sinais de rádio FM.',
    ],
    correta: 1,
    justificativa:
      'Quando um invasor cruza os feixes infravermelhos alinhados, o receptor acusa violação de zona na central de alarme.',
    isStarter: true,
  },
  {
    id: 'starter-se-8',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Básico',
    enunciado:
      'O que é um sensor IVP (Infravermelho Passivo) utilizado em ambientes internos de lojas, escritórios e galpões?',
    alternativas: [
      'Um refletor de luz solar.',
      'Sensor que detecta variações de radiação térmica (calor corporal em movimento) dentro de sua área de cobertura.',
      'Câmera portátil usada no colete.',
      'Detector de metais manual.',
    ],
    correta: 1,
    justificativa:
      'Sensores IVP identificam deslocamento de fontes de calor (como uma pessoa) dentro do campo vigiado.',
    isStarter: true,
  },
  {
    id: 'starter-se-9',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Intermediário',
    enunciado:
      'Sobre os sistemas de cerca elétrica (eletrificador de cerca perimetral) em imóveis urbanos, é correto afirmar que:',
    alternativas: [
      'Podem ser ligados diretamente na rede elétrica de 220V sem central eletrificadora.',
      'Devem operar com central certificada de pulsos não letais (alta tensão e baixíssima amperagem), altura mínima regulamentar e placas de advertência visíveis.',
      'Não precisam de aterramento nem sinalização.',
      'Devem ser instalados na altura da cintura na calçada pública.',
    ],
    correta: 1,
    justificativa:
      'A norma técnica (ABNT/legislação municipal/estadual) exige choques pulsativos não letais, altura segura e placas de alerta dos dois lados.',
    isStarter: true,
  },
  {
    id: 'starter-se-10',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Avançado',
    enunciado:
      'Nos sistemas de controle de acesso por eclusa (clausura) em condomínios ou empresas críticas, qual regra garante a eficácia do sistema?',
    alternativas: [
      'Manter os dois portões abertos simultaneamente para agilizar a entrada.',
      'Garantir que o segundo portão/porta só seja liberado após o fechamento completo e confirmação do primeiro, impedindo entrada forçada direta.',
      'Desativar as travas eletromagnéticas durante a noite.',
      'Permitir que visitantes acionem os botões de abertura da guarita.',
    ],
    correta: 1,
    justificativa:
      'O intertravamento da eclusa impede invasão em comboio e garante espaço controlado de conferência antes do ingresso definitivo.',
    isStarter: true,
  },
  {
    id: 'starter-se-11',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Básico',
    enunciado:
      'Para que servem as câmeras do tipo PTZ (Pan-Tilt-Zoom) em centrais de monitoramento?',
    alternativas: [
      'São câmeras fixas sem movimentação nem aproximação.',
      'Permitem movimentação horizontal (Pan), vertical (Tilt) e aproximação óptica (Zoom) comandadas pelo operador ou por rondas automáticas.',
      'Servem apenas para tirar fotos em preto e branco sem gravação.',
      'Substituem o controle de acesso biométrico.',
    ],
    correta: 1,
    justificativa:
      'Câmeras PTZ ampliam o alcance visual em pátios e perímetros extensos, possibilitando acompanhamento detalhado de ocorrências.',
    isStarter: true,
  },
  {
    id: 'starter-se-12',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Intermediário',
    enunciado:
      'No contexto da Lei nº 14.967/2024 e da Portaria nº 22/2026 PF, os sistemas eletrônicos de segurança e monitoramento:',
    alternativas: [
      'Ficaram totalmente isentos de qualquer norma federal.',
      'Passaram a integrar expressamente o escopo regulado pela Polícia Federal, prevendo capacitação específica para operadores, técnicos externos e supervisores.',
      'Substituem integralmente todos os vigilantes armados no Brasil.',
      'Podem ser operados para espionagem de residências vizinhas.',
    ],
    correta: 1,
    justificativa:
      'O Estatuto da Segurança Privada e a Portaria 22/2026 regulamentam o setor de monitoramento eletrônico e a qualificação de seus profissionais.',
    isStarter: true,
  },
  {
    id: 'starter-se-13',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual recurso em centrais de alarme ou controle de acesso permite ao usuário ou vigilante sob coação enviar alerta silencioso à central de monitoramento sem despertar reação violenta dos criminosos?',
    alternativas: [
      'Sirene externa de 120 decibéis imediata.',
      'Botão de pânico silencioso ou código/dedo de coação (senha de pânico).',
      'Desligar o disjuntor geral.',
      'Tocar o interfone da portaria sem falar.',
    ],
    correta: 1,
    justificativa:
      'Senhas e botões de coação silenciosos transmitem alerta imediato à central externa sem colocar em risco a vida de quem está rendido.',
    isStarter: true,
  },
  {
    id: 'starter-se-14',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Básico',
    enunciado:
      'Sobre a privacidade e o posicionamento legal de câmeras de CFTV em empresas e condomínios:',
    alternativas: [
      'Podem ser instaladas dentro de banheiros e vestiários para evitar furtos.',
      'Devem monitorar áreas comuns, perímetros e acessos com sinalização visível ("Ambiente Monitorado"), sendo estritamente proibidas em locais íntimos como banheiros e vestiários.',
      'Podem gravar imagens da via pública para venda na internet.',
      'Não precisam de controle de acesso às gravações.',
    ],
    correta: 1,
    justificativa:
      'O monitoramento eletrônico respeita a intimidade (art. 5º, X, CF) e a LGPD, restringindo acesso às imagens apenas a pessoas autorizadas.',
    isStarter: true,
  },
  {
    id: 'starter-se-15',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Avançado',
    enunciado:
      'O que é "zona de mascaramento" ou "tamper" (chave antiviolação) presente em sensores e sirenes profissionais de alarme?',
    alternativas: [
      'Botão usado para desligar o alarme sem senha.',
      'Dispositivo que dispara alerta imediato caso alguém tente abrir a tampa do sensor, cortar o cabo ou obstruir/pintar a lente.',
      'Recurso para aumentar o volume da música ambiente.',
      'Sistema de economia de energia que desliga o alarme de madrugada.',
    ],
    correta: 1,
    justificativa:
      'O circuito antissabotagem (tamper/anti-masking) detecta tentativas de neutralizar sensores mesmo antes do arme completo.',
    isStarter: true,
  },
  {
    id: 'starter-se-16',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Básico',
    enunciado:
      'Qual tecnologia permite que câmeras de vigilância capturem imagens nítidas mesmo em pátios totalmente escuros à noite?',
    alternativas: [
      'Lente opaca comum sem iluminação.',
      'Iluminadores infravermelhos (IR) integrados ou tecnologia de alta sensibilidade noturna.',
      'Sensor magnético de porta.',
      'Bateria de relógio.',
    ],
    correta: 1,
    justificativa:
      'LEDs infravermelhos iluminam a cena de forma invisível ao olho humano, permitindo visualização noturna em áreas sem luz visível.',
    isStarter: true,
  },
  {
    id: 'starter-se-17',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao ocorrer um evento grave registrado nas câmeras (furto, invasão ou acidente), qual cuidado técnico o operador/vigilante deve tomar quanto ao NVR/DVR?',
    alternativas: [
      'Formatar o disco rígido imediatamente para limpar o sistema.',
      'Realizar o backup/exportação segura do trecho de vídeo (mantendo data/hora corretas) ou preservar o acesso restrito para entrega formal às autoridades competentes.',
      'Compartilhar o vídeo em redes sociais antes da polícia chegar.',
      'Desligar o gravador puxando o fio da tomada.',
    ],
    correta: 1,
    justificativa:
      'Exportar o arquivo original preservando metadados (e sincronia de horário) garante valor probatório pericial e evita sobrescrita automática.',
    isStarter: true,
  },
  {
    id: 'starter-se-18',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Básico',
    enunciado:
      'Em portões de acesso de pedestres controlados por fecho elétrico ou eletroímã, o que acontece na maioria dos modelos "fail-safe" em caso de falta total de energia e bateria?',
    alternativas: [
      'A porta permanece travada para sempre impedindo evacuação de incêndio.',
      'O eletroímã perde magnetização e destrava, permitindo a saída livre de emergência (exigindo plano de contingência de vigilância presencial se houver queda prolongada).',
      'O portão dispara choque elétrico.',
      'O sistema muda de senha automaticamente.',
    ],
    correta: 1,
    justificativa:
      'Fechos fail-safe priorizam a segurança da vida em incêndios (destravam sem energia), razão pela qual requerem nobreak e vigilância presencial em apagões.',
    isStarter: true,
  },
  {
    id: 'starter-se-19',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Intermediário',
    enunciado:
      'O que é "analítico de vídeo" (ou inteligência de vídeo / LPR) utilizado em centrais modernas de CFTV?',
    alternativas: [
      'Impressão manual de fotografias de visitantes.',
      'Software capaz de identificar automaticamente cruzamento de linha virtual, invasão de perímetro, objeto abandonado ou leitura de placas veiculares (LPR), alertando o operador.',
      'Sistema de áudio para rádio FM.',
      'Substituto da fonte elétrica do monitor.',
    ],
    correta: 1,
    justificativa:
      'Analíticos reduzem a fadiga visual do operador em grandes painéis de câmeras, destacando eventos anômalos em tempo real.',
    isStarter: true,
  },
  {
    id: 'starter-se-20',
    ownerId: 'starter',
    disciplina: 'Noções de Segurança Eletrônica',
    dificuldade: 'Avançado',
    enunciado:
      'Qual cuidado básico de cibersegurança e proteção operacional deve ser mantido nos sistemas de CFTV e controle de acesso do posto?',
    alternativas: [
      'Manter a senha padrão de fábrica ("admin/1234") anotada no monitor da guarita.',
      'Utilizar senhas individuais fortes gerenciadas pela equipe técnica, restringir acesso remoto não autorizado e jamais conectar dispositivos USB pessoais nos gravadores.',
      'Compartilhar o acesso ao aplicativo das câmeras com qualquer visitante.',
      'Deixar a tela de configuração aberta para estranhos fotografarem.',
    ],
    correta: 1,
    justificativa:
      'Senhas padrão e conexões não autorizadas permitem que invasores desliguem alarmes ou espionem rotinas pela internet.',
    isStarter: true,
  },

  // ==========================================================
  // 14. NOÇÕES DE CRIMINALÍSTICA E TÉCNICAS DE ENTREVISTA (20 questões)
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
  {
    id: 'starter-cte-6',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Básico',
    enunciado:
      'Na divisão espacial do local de crime pela Criminalística, o que compreende a "área imediata" em comparação à "área mediata"?',
    alternativas: [
      'Área imediata é o ponto exato onde ocorreu o fato principal e se concentram os maiores vestígios; área mediata é o entorno próximo que pode conter rastros de acesso ou fuga.',
      'Área imediata fica em outro bairro.',
      'Área mediata é sempre dentro do cofre.',
      'Não há necessidade de isolar nem a área imediata nem a mediata.',
    ],
    correta: 0,
    justificativa:
      'Isolar amplamente (considerando rota de entrada e fuga) preserva pegadas, pontas de cigarro, estojos e outros vestígios periféricos.',
    isStarter: true,
  },
  {
    id: 'starter-cte-7',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Intermediário',
    enunciado:
      'Por que o vigilante NUNCA deve tocar com as mãos nuas em armas caídas, facas, maçanetas arrombadas ou copos abandonados no local do crime?',
    alternativas: [
      'Apenas porque podem estar sujos de poeira.',
      'Para não destruir impressões digitais latentes e material genético (DNA) dos autores nem contaminar os vestígios com suas próprias digitais.',
      'Porque a perícia proíbe tirar fotos de longe.',
      'Porque o metal sempre dá choque elétrico.',
    ],
    correta: 1,
    justificativa:
      'Papiloscopia (digitais) e genética forense (DNA) dependem da integridade absoluta dos objetos deixados pelos criminosos.',
    isStarter: true,
  },
  {
    id: 'starter-cte-8',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Intermediário',
    enunciado:
      'Segundo a Lei nº 13.964/2019 (Pacote Anticrime — arts. 158-A e seguintes do CPP), o conjunto de procedimentos utilizados para manter e documentar a história cronológica do vestígio desde o reconhecimento até o descarte denomina-se:',
    alternativas: [
      'Entrevista fechada.',
      'Cadeia de custódia.',
      'Revista sumária.',
      'Livro de ponto.',
    ],
    correta: 1,
    justificativa:
      'A cadeia de custódia assegura a rastreabilidade e a autenticidade da prova material perante o Poder Judiciário.',
    isStarter: true,
  },
  {
    id: 'starter-cte-9',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Básico',
    enunciado:
      'Ao conversar com várias testemunhas logo após um assalto ou invasão no posto, uma boa técnica de entrevista prévia recomendada é:',
    alternativas: [
      'Reunir todas em roda para que combinem uma versão única.',
      'Ouvir as testemunhas separadamente quando possível, evitando contaminação de memórias entre si, e anotar logo os detalhes antes que se esqueçam.',
      'Dizer o que elas devem responder à polícia.',
      'Exigir pagamento pelos relatos.',
    ],
    correta: 1,
    justificativa:
      'Testemunhas juntas tendem a influenciar umas às outras inconscientemente; relatos individuais imediatos são mais fidedignos.',
    isStarter: true,
  },
  {
    id: 'starter-cte-10',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Avançado',
    enunciado:
      'Qual a diferença entre perguntas ABERTAS e perguntas SUGESTIVAS (indutoras) na entrevista prévia realizada pelo vigilante?',
    alternativas: [
      'Perguntas abertas permitem relato livre ("O que você observou?"); perguntas indutoras sugerem resposta ("O ladrão estava de jaqueta vermelha, né?") e devem ser evitadas.',
      'Perguntas indutoras são sempre as mais confiáveis.',
      'Perguntas abertas proíbem a testemunha de falar.',
      'Não existe diferença na qualidade da informação colhida.',
    ],
    correta: 0,
    justificativa:
      'Perguntas indutoras criam falsas memórias; perguntas abertas preservam a lembrança autêntica da testemunha.',
    isStarter: true,
  },
  {
    id: 'starter-cte-11',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Intermediário',
    enunciado:
      'Em local de crime externo exposto à chuva iminente, caso haja vestígios perecíveis (como manchas ou documentos no pátio descoberto) antes da chegada da perícia, o vigilante pode:',
    alternativas: [
      'Varrer tudo para dentro do bueiro.',
      'Proteger à distância sem tocar (ex.: cobrir com caixa limpa elevada ou lona sem encostar no vestígio) e avisar imediatamente a autoridade policial.',
      'Lavar a calçada com mangueira.',
      'Recolher no bolso da calça sem registro.',
    ],
    correta: 1,
    justificativa:
      'Proteger contra intempéries sem contato físico preserva vestígios frágeis até a chegada dos peritos.',
    isStarter: true,
  },
  {
    id: 'starter-cte-12',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Básico',
    enunciado:
      'O que constitui o "Princípio da Troca" (Princípio de Locard) amplamente ensinado em Noções de Criminalística?',
    alternativas: [
      'Trocar de posto com o colega sem assinar o livro.',
      'Todo contato deixa um vestígio: o autor leva algo da cena e deixa algo de si na cena (fibras, pegadas, DNA, resíduos).',
      'Trocar a fechadura após cada turno.',
      'Substituir provas materiais por suposições.',
    ],
    correta: 1,
    justificativa:
      'O princípio de Edmond Locard explica por que manter o local isolado (sem entrada de curiosos ou funcionários) é vital para a perícia.',
    isStarter: true,
  },
  {
    id: 'starter-cte-13',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual limite legal separa a "entrevista prévia" conduzida pelo vigilante de um "interrogatório policial"?',
    alternativas: [
      'O vigilante tem exatamente os mesmos poderes de delegado e juiz.',
      'O vigilante não possui poder de polícia judiciária nem pode conduzir inquérito ou coagir suspeitos; colhe apenas informações voluntárias iniciais para segurança e repasse à polícia.',
      'O vigilante pode usar força física para forçar confissão escrita.',
      'A testemunha é obrigada por lei a responder ao vigilante sob pena de prisão.',
    ],
    correta: 1,
    justificativa:
      'Respeitar o limite da função evita abuso de autoridade, nulidade de provas e responsabilização criminal do vigilante.',
    isStarter: true,
  },
  {
    id: 'starter-cte-14',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Básico',
    enunciado:
      'Quais ferramentas simples na guarita auxiliam no isolamento rápido de um local de crime ou sinistro?',
    alternativas: [
      'Vassoura e balde de água sanitária.',
      'Fita zebrada, cones, barreiras físicas e controle rigoroso de acesso registrando quem eventualmente precisou entrar (ex.: equipe médica).',
      'Extintor de pó químico jogado sobre as pegadas.',
      'Panos úmidos sobre todas as portas.',
    ],
    correta: 1,
    justificativa:
      'Fita zebrada, cones e anotação de qualquer acesso inevitável (como socorristas) mantêm controle objetivo até a chegada da perícia.',
    isStarter: true,
  },
  {
    id: 'starter-cte-15',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Avançado',
    enunciado:
      'Na observação de possíveis inconsistências ou sinais de simulação/fraude em relatos iniciais durante a entrevista prévia, o vigilante deve:',
    alternativas: [
      'Acusar a pessoa de mentirosa aos gritos na recepção.',
      'Registrar objetivamente no relatório exatamente o que foi dito, horários e contradições observadas sem juízo ofensivo, encaminhando à supervisão e à polícia.',
      'Rasgar as anotações.',
      'Alterar o texto do relato para parecer mais coerente.',
    ],
    correta: 1,
    justificativa:
      'Relatórios factuais, precisos e imparciais fornecem subsídios técnicos confiáveis à investigação oficial.',
    isStarter: true,
  },
  {
    id: 'starter-cte-16',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Básico',
    enunciado:
      'Por que o acesso de diretores, jornalistas ou curiosos da própria empresa deve ser bloqueado na área isolada de um local de crime?',
    alternativas: [
      'Apenas para atrasar a retomada do expediente.',
      'Porque qualquer pessoa adicional pode pisotear vestígios, alterar objetos de posição, contaminar DNA e comprometer o laudo pericial.',
      'Porque o vigilante quer esconder o ocorrido da diretoria.',
      'Porque a lei impede diretores de ligarem para a polícia.',
    ],
    correta: 1,
    justificativa:
      'A idoneidade do local aplica-se a todos, inclusive gestores internos, até a liberação expressa pela autoridade policial ou perito.',
    isStarter: true,
  },
  {
    id: 'starter-cte-17',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Intermediário',
    enunciado:
      'Ao identificar marcas de arrombamento ou estojos deflagrados no chão durante a ronda matinal, o registro fotográfico eventual pelo vigilante só deve ocorrer:',
    alternativas: [
      'Após recolher e alinhar os estojos em cima de uma folha branca.',
      'Sem tocar, mover ou alterar nada no ambiente, mantendo distância segura e entregando os registros exclusivamente à supervisão/autoridades.',
      'Postando as fotos nas redes sociais da turma.',
      'Limpando primeiro o pó em volta da fechadura.',
    ],
    correta: 1,
    justificativa:
      'Fotos nunca devem exigir manipulação da cena; sua divulgação pública é proibida.',
    isStarter: true,
  },
  {
    id: 'starter-cte-18',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Básico',
    enunciado:
      'Qual técnica de rapport (construção de confiança) facilita a entrevista prévia com uma vítima assustada logo após um incidente?',
    alternativas: [
      'Demonstrar impaciência e apressar a vítima.',
      'Garantir segurança física e conforto inicial, demonstrar empatia com voz serena, explicar que o objetivo é ajudá-la e ouvir sem interrupções bruscas.',
      'Fazer piadas sobre o ocorrido.',
      'Olhar para o relógio repetidamente.',
    ],
    correta: 1,
    justificativa:
      'Acolhimento e tranquilidade reduzem o bloqueio emocional da vítima e melhoram a recuperação de detalhes importantes.',
    isStarter: true,
  },
  {
    id: 'starter-cte-19',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Intermediário',
    enunciado:
      'Em um local onde houve morte violenta (homicídio ou suicídio aparente), o vigilante deve presumir inicialmente tratar-se de:',
    alternativas: [
      'Acidente irrelevante e liberar a limpeza pela faxina.',
      'Local de crime a ser integralmente isolado e preservado até a chegada da Polícia Militar, Polícia Civil e Perícia Oficial (IML/IC).',
      'Ocorrência apenas trabalhista.',
      'Fato que dispensa registro policial se ocorrer dentro de área privada.',
    ],
    correta: 1,
    justificativa:
      'Somente a perícia e a autoridade policial podem determinar a causa jurídica e técnica do óbito após exame idôneo do local.',
    isStarter: true,
  },
  {
    id: 'starter-cte-20',
    ownerId: 'starter',
    disciplina: 'Noções de Criminalística e Técnicas de Entrevista',
    dificuldade: 'Avançado',
    enunciado:
      'Qual a diferença básica entre INDÍCIO (art. 239 do CPP) e PROVA DIRETA na investigação criminal?',
    alternativas: [
      'Indício é a circunstância conhecida e provada que, tendo relação com o fato, autoriza por indução concluir a existência de outra circunstância; prova direta atesta o fato imediatamente (ex.: vídeo claro ou testemunho presencial).',
      'Indício é sempre falso e proibido no processo penal.',
      'Prova direta dispensa autenticidade.',
      'São termos idênticos sem uso jurídico.',
    ],
    correta: 0,
    justificativa:
      'Compreender o valor dos vestígios e indícios reforça por que cada detalhe preservado no local pode solucionar um crime complexo.',
    isStarter: true,
  },

  // ==========================================================
  // 15. USO PROGRESSIVO DA FORÇA (20 questões)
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
  {
    id: 'starter-upf-6',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Intermediário',
    enunciado:
      'O princípio da LEGALIDADE no Uso Progressivo da Força exige que:',
    alternativas: [
      'O vigilante crie punições próprias conforme sua opinião pessoal.',
      'Tanto o objetivo da intervenção quanto os meios utilizados estejam amparados pela legislação brasileira vigente.',
      'Qualquer meio proibido seja aceito se o chefe pedir.',
      'O uso da arma seja livre contra ofensas verbais.',
    ],
    correta: 1,
    justificativa:
      'A força só é legítima quando empregada para fim lícito e mediante instrumentos e condutas autorizados por lei.',
    isStarter: true,
  },
  {
    id: 'starter-upf-7',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Intermediário',
    enunciado:
      'O princípio da NECESSIDADE responde à pergunta:',
    alternativas: [
      'Qual é a cor do uniforme usado no dia?',
      'Existe outro meio não violento ou menos lesivo capaz de atingir o mesmo resultado legítimo antes de empregar força física ou arma?',
      'Quantas testemunhas estão olhando para filmar?',
      'O suspeito mora perto do posto?',
    ],
    correta: 1,
    justificativa:
      'Se a verbalização ou o diálogo resolvem a situação, qualquer emprego de força física torna-se desnecessário e ilícito.',
    isStarter: true,
  },
  {
    id: 'starter-upf-8',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Básico',
    enunciado:
      'O princípio da PROPORCIONALIDADE estabelece que o nível de força empregado pelo vigilante deve ser compatível com:',
    alternativas: [
      'A gravidade da ameaça ou resistência oferecida e a importância do bem protegido (preservando sempre a vida acima do patrimônio).',
      'O valor financeiro do objeto furtado, mesmo sem ameaça a pessoas.',
      'O nível de irritação pessoal do vigilante no turno.',
      'A pressa em encerrar o expediente.',
    ],
    correta: 0,
    justificativa:
      'A vida humana tem valor superior a qualquer bem material; não se responde a dano patrimonial ou resistência passiva com força letal.',
    isStarter: true,
  },
  {
    id: 'starter-upf-9',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Avançado',
    enunciado:
      'Na escala do modelo FLETC / uso diferenciado da força, diante de um indivíduo em "resistência passiva" (por exemplo, pessoa sentada bloqueando uma passagem sem atacar ninguém), o nível adequado de resposta começa em:',
    alternativas: [
      'Disparo de arma de fogo.',
      'Presença física, verbalização persuasiva e, apenas se estritamente necessário e legal, técnicas suaves de controle/condução sem trauma.',
      'Golpes traumáticos com tonfa na cabeça.',
      'Uso imediato de choque elétrico repetido.',
    ],
    correta: 1,
    justificativa:
      'Resistência passiva não envolve agressão; exige diálogo insistente e, em último caso, condução técnica de mínimo contato lesivo.',
    isStarter: true,
  },
  {
    id: 'starter-upf-10',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Intermediário',
    enunciado:
      'Por que os chamados "disparos de advertência" (tiros para o alto ou para o chão) são expressamente condenados pela doutrina moderna do Uso Progressivo da Força?',
    alternativas: [
      'Apenas pelo custo da munição.',
      'Porque o projétil pode ricochetear ou cair em parábola atingindo inocentes ("bala perdida"), além de poder escalar o pânico ou provocar reação armada fatal de terceiros.',
      'Porque a arma trava após tiro para o alto.',
      'Porque diminuem a visibilidade noturna.',
    ],
    correta: 1,
    justificativa:
      'Arma de fogo nunca é instrumento de intimidação sonora; seu disparo só se justifica em risco real e atual à vida.',
    isStarter: true,
  },
  {
    id: 'starter-upf-11',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Básico',
    enunciado:
      'Quando o vigilante emprega técnicas de controle físico (imobilização articular de baixo risco) sem uso de armas, esse degrau corresponde ao nível de:',
    alternativas: [
      'Força letal.',
      'Controles de contato / controle físico.',
      'Presença ostensiva apenas.',
      'Omissão preventiva.',
    ],
    correta: 1,
    justificativa:
      'Entre a verbalização e as técnicas defensivas/armas menos letais situam-se os controles de contato físico proporcional.',
    isStarter: true,
  },
  {
    id: 'starter-upf-12',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Intermediário',
    enunciado:
      'O que significa "conveniência" (ou oportunidade) na avaliação do uso da força em local movimentado (como shopping, hospital ou banco lotado)?',
    alternativas: [
      'Usar a arma sempre que houver público perto para demonstrar coragem.',
      'Avaliar se o emprego da força naquele local e instante pode colocar terceiros inocentes em risco maior do que a própria ação contida — podendo ser mais seguro conter, isolar e aguardar apoio.',
      'Escolher o momento mais confortável para descansar.',
      'Ignorar todas as normas do posto.',
    ],
    correta: 1,
    justificativa:
      'Em ambientes com grande concentração de inocentes, evitar tiroteio e priorizar isolamento/proteção de vidas é decisão tática e ética superior.',
    isStarter: true,
  },
  {
    id: 'starter-upf-13',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Avançado',
    enunciado:
      'O "Triângulo da Força Letal" analisa três fatores que precisam estar presentes simultaneamente para caracterizar ameaça letal real e iminente contra o vigilante ou terceiros:',
    alternativas: [
      'Idade, profissão e roupa do suspeito.',
      'Capacidade (posse de meio/arma capaz de matar), Oportunidade (alcance/distância para usar o meio) e Intenção (manifestação hostil de usar o meio agora).',
      'Horário noturno, chuva e silêncio.',
      'Falta de crachá, atraso e voz alta.',
    ],
    correta: 1,
    justificativa:
      'Capacidade, Oportunidade e Intenção definem objetivamente se há perigo iminente real à vida que justifique resposta letal defensiva.',
    isStarter: true,
  },
  {
    id: 'starter-upf-14',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Básico',
    enunciado:
      'Qual deve ser a característica principal da VERBALIZAÇÃO empregada pelo vigilante ao dar uma ordem legal de parada ou afastamento?',
    alternativas: [
      'Uso de xingamentos e ofensas pessoais para humilhar o cidadão.',
      'Comandos claros, audíveis, firmes, curtos e respeitosos, sem ofensas pessoais.',
      'Sussurros incompreensíveis.',
      'Silêncio absoluto acompanhado de empurrão súbito.',
    ],
    correta: 1,
    justificativa:
      'Comandos objetivos e educados tornam clara a ordem legal para o abordado e eventuais testemunhas ao redor.',
    isStarter: true,
  },
  {
    id: 'starter-upf-15',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Intermediário',
    enunciado:
      'Após qualquer ocorrência em que houve emprego de força física, arma menos letal ou arma de fogo, o vigilante é obrigado a:',
    alternativas: [
      'Esconder o ocorrido e limpar qualquer vestígio.',
      'Prestar ou providenciar socorro médico imediato a eventuais feridos, preservar o local, comunicar a polícia e elaborar relatório circunstanciado fiel.',
      'Ir para casa imediatamente sem passar o plantão.',
      'Apagar gravações de CFTV.',
    ],
    correta: 1,
    justificativa:
      'A prestação de contas (accountability) e o socorro imediato demonstram boa-fé legal e salvam vidas.',
    isStarter: true,
  },
  {
    id: 'starter-upf-16',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Básico',
    enunciado:
      'A Lei nº 13.060/2014 (disciplina o uso dos instrumentos de menor potencial ofensivo pelos agentes de segurança e serve de referência doutrinária nacional) prioriza:',
    alternativas: [
      'O uso da arma de fogo em todas as abordagens de rotina.',
      'A utilização prioritária de instrumentos de menor potencial ofensivo sempre que o uso da força não puder ser evitado e não houver risco imediato à vida.',
      'A proibição de qualquer diálogo antes da força física.',
      'O uso de armas menos letais como castigo contra pessoas já algemadas.',
    ],
    correta: 1,
    justificativa:
      'Instrumentos menos letais ampliam a proteção à vida ao oferecer resposta intermediária antes da letalidade.',
    isStarter: true,
  },
  {
    id: 'starter-upf-17',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Intermediário',
    enunciado:
      'Se um indivíduo está praticando resistência ativa NÃO LETAL (ex.: empurrando ou tentando agredir com as mãos livres, sem arma), qual nível de resposta está alinhado ao Uso Progressivo da Força?',
    alternativas: [
      'Saque e disparo imediato de arma de fogo no peito.',
      'Verbalização firme combinada com técnicas defensivas corporais ou instrumento de menor potencial ofensivo habilitado, proporcionais à agressão.',
      'Fugir abandonando crianças indefesas no posto sem pedir ajuda.',
      'Atropelar o indivíduo no pátio.',
    ],
    correta: 1,
    justificativa:
      'A resposta deve ser proporcional ao meio de ataque e ao risco real produzido pelo agressor.',
    isStarter: true,
  },
  {
    id: 'starter-upf-18',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Avançado',
    enunciado:
      'Por que o modelo do Uso Progressivo da Força NÃO deve ser entendido como uma escada rígida onde o vigilante é obrigado a passar por todos os degraus mesmo diante de um disparo de arma contra si?',
    alternativas: [
      'Porque o vigilante pode ignorar a verbalização mesmo em abordagens pacíficas.',
      'Porque o nível de resposta é dinâmico e acompanha imediatamente o nível de ameaça: diante de agressão letal súbita e atual, o vigilante pode responder diretamente em legítima defesa proporcional.',
      'Porque armas menos letais só funcionam depois de 10 minutos de conversa.',
      'Porque a lei proíbe responder a tiros.',
    ],
    correta: 1,
    justificativa:
      'O modelo é situacional/dinâmico ("Uso Diferenciado da Força"): o vigilante não precisa sofrer um tiro primeiro antes de se defender de agressão letal iminente.',
    isStarter: true,
  },
  {
    id: 'starter-upf-19',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Básico',
    enunciado:
      'Qual atitude caracteriza abuso ou excesso ilícito no exercício da vigilância?',
    alternativas: [
      'Manter postura alerta e cordial na portaria.',
      'Desferir golpes ou aplicar spray de pimenta em pessoa que já ergueu as mãos, rendeu-se e cessou toda resistência.',
      'Acionar o 190 diante de invasor armado.',
      'Impedir entrada de desconhecido sem autorização no prédio.',
    ],
    correta: 1,
    justificativa:
      'Cessada a resistência ou agressão, qualquer violência subsequente deixa de ser defesa e passa a constituir crime de lesão corporal/abuso.',
    isStarter: true,
  },
  {
    id: 'starter-upf-20',
    ownerId: 'starter',
    disciplina: 'Uso Progressivo da Força',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual o papel do autocontrole emocional na aplicação prática do Uso Progressivo da Força?',
    alternativas: [
      'Nenhum, pois decisões sob pressão são sempre automáticas.',
      'É decisivo para evitar que insultos verbais façam o vigilante escalar prematuramente para agressão física ou saque indevido de arma.',
      'Faz o vigilante perder a autoridade.',
      'Substitui a obrigatoriedade do uso de colete balístico.',
    ],
    correta: 1,
    justificativa:
      'O profissional treinado não reage por raiva ou ego ferido, mas exclusivamente pela necessidade técnica e legal da ocorrência.',
    isStarter: true,
  },

  // ==========================================================
  // 16. GERENCIAMENTO DE CRISES (20 questões)
  // ==========================================================
  {
    id: 'starter-gc-1',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Básico',
    enunciado:
      'No atendimento inicial a uma crise crítica no posto (como tomada de reféns ou invasão armada em andamento), qual é a ação imediata do primeiro interventor até a chegada da polícia especializada?',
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
  {
    id: 'starter-gc-6',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Básico',
    enunciado:
      'Segundo os conceitos básicos da doutrina de Gerenciamento de Crises, quais são as três características essenciais de um evento crítico (crise)?',
    alternativas: [
      'Previsibilidade, baixo impacto e lentidão.',
      'Imprevisibilidade, compressão de tempo (urgência) e ameaça à vida/patrimônio crítico exigindo postura organizacional especial.',
      'Rotina diária, facilidade operacional e ausência de risco.',
      'Férias coletivas, folga programada e baixo fluxo.',
    ],
    correta: 1,
    justificativa:
      'A crise rompe a rotina normal e demanda resposta coordenada imediata sob alta pressão e risco.',
    isStarter: true,
  },
  {
    id: 'starter-gc-7',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Intermediário',
    enunciado:
      'Na classificação dos graus de risco de uma crise (Graus 1 a 4 — Alto Risco, Altíssimo Risco, Ameaça Extraordinária e Ameaça Terrorista/Especial), tomada de reféns com arma de fogo exige atuação de:',
    alternativas: [
      'Apenas o estagiário da recepção.',
      'Equipe policial altamente especializada em gerenciamento de crises e negociação tática, cabendo ao vigilante isolar e repassar dados iniciais à chegada da polícia.',
      'Grupo de curiosos armados.',
      'Equipe de limpeza do prédio.',
    ],
    correta: 1,
    justificativa:
      'Vigilantes não devem assumir o papel de negociador oficial nem executar assalto tático; o papel de primeiro interventor é conter, isolar e informar.',
    isStarter: true,
  },
  {
    id: 'starter-gc-8',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Intermediário',
    enunciado:
      'Em uma crise com causador armado acoado dentro de um setor fechado (ponto crítico), o conceito de "CONTER" a crise significa:',
    alternativas: [
      'Abrir todas as portas para o causador circular pelo prédio inteiro.',
      'Impedir que a crise se expanda geograficamente para outras áreas ou atinja mais vítimas inocentes.',
      'Entregar mais armas ou veículos ao causador.',
      'Permitir que a imprensa entre no ponto crítico para entrevistar o agressor.',
    ],
    correta: 1,
    justificativa:
      'Conter limita a área de risco ao menor espaço possível, reduzindo o número de reféns potenciais.',
    isStarter: true,
  },
  {
    id: 'starter-gc-9',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Avançado',
    enunciado:
      'Quando a polícia especializada (comandante da cena / negociador) chega ao local da crise iniciada no posto protegido, qual informação prestada pelo vigilante é mais valiosa no briefing rápido?',
    alternativas: [
      'Sua opinião sobre a política nacional.',
      'Número aproximado de agressores e reféns, tipos de armas visualizadas, plantas/acessos do local, imagens ao vivo do CFTV e horários exatos.',
      'Nome do restaurante mais próximo apenas.',
      'Escala de férias do próximo ano.',
    ],
    correta: 1,
    justificativa:
      'O conhecimento da planta física do prédio, câmeras e número de envolvidos fornecido pelo vigilante acelera decisivamente o planejamento policial.',
    isStarter: true,
  },
  {
    id: 'starter-gc-10',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Básico',
    enunciado:
      'O que é o "Ponto de Encontro" no plano de abandono e gerenciamento de crises de empresas e condomínios?',
    alternativas: [
      'A lanchonete ao lado da casa de máquinas de incêndio.',
      'Área externa previamente definida, aberta e segura (longe de fachadas de vidro, fiação e acesso de viaturas), onde os evacuados se reúnem para contagem.',
      'O subsolo da garagem.',
      'O terraço trancado sem saída.',
    ],
    correta: 1,
    justificativa:
      'A conferência de pessoas no ponto de encontro permite saber imediatamente se alguém ficou preso dentro da edificação.',
    isStarter: true,
  },
  {
    id: 'starter-gc-11',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Intermediário',
    enunciado:
      'Durante uma tentativa de suicídio presenciada no alto de uma passarela ou edifício protegido, qual deve ser a postura do vigilante até a chegada do Corpo de Bombeiros/SAMU?',
    alternativas: [
      'Gritar frases desafiadoras ("Pula logo!") ou aproximar-se correndo bruscamente.',
      'Afastar curiosos e celulares filmando, manter distância segura sem movimentos bruscos, falar em tom calmo e acolhedor ouvindo a pessoa, e acionar 193/192 imediatamente.',
      'Jogar objetos para assustar a pessoa.',
      'Deixar o local e desligar o rádio.',
    ],
    correta: 1,
    justificativa:
      'Reduzir plateia e tensão emocional enquanto o socorro especializado chega aumenta muito as chances de preservação da vida.',
    isStarter: true,
  },
  {
    id: 'starter-gc-12',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Básico',
    enunciado:
      'Por que o "pânico coletivo" em locais fechados (como boates, auditórios ou shoppings) frequentemente causa mais vítimas do que o incidente original?',
    alternativas: [
      'Porque as pessoas caminham devagar demais.',
      'Porque a correria desordenada provoca pisoteamentos, quedas em escadas e obstrução das portas de saída.',
      'Porque o ar-condicionado desliga automaticamente.',
      'Porque as luzes de emergência iluminam o caminho.',
    ],
    correta: 1,
    justificativa:
      'Orientação firme, calma e portas de emergência livres e abrindo no sentido da saída evitam tragédias por esmagamento.',
    isStarter: true,
  },
  {
    id: 'starter-gc-13',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Intermediário',
    enunciado:
      'Em situações de vazamento químico tóxico ou nuvem de fumaça perigosa em planta industrial, a evacuação dos trabalhadores deve ocorrer:',
    alternativas: [
      'Na mesma direção para onde o vento está soprando a nuvem tóxica.',
      'Em sentido perpendicular ou contrário ao vento (a barlavento), afastando-se rapidamente para área ventilada e segura.',
      'Para dentro de salas fechadas no subsolo abaixo do vazamento.',
      'Sem avisar os setores vizinhos.',
    ],
    correta: 1,
    justificativa:
      'Gases pesados e nuvens tóxicas acompanham o vento e se acumulam em locais baixos; observar a biruta/direção do vento salva vidas.',
    isStarter: true,
  },
  {
    id: 'starter-gc-14',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Avançado',
    enunciado:
      'Na relação com a imprensa ou pessoas filmando durante uma crise grave no estabelecimento, qual é a postura recomendada ao vigilante?',
    alternativas: [
      'Dar entrevistas revelando falhas de segurança e planos táticos da polícia.',
      'Manter o isolamento do perímetro externo sem agressividade, não conceder declarações nem revelar dados táticos, encaminhando a imprensa à assessoria ou comando policial.',
      'Tomar e quebrar câmeras de repórteres na via pública.',
      'Posar para fotos em frente ao ponto crítico.',
    ],
    correta: 1,
    justificativa:
      'Imprensa na via pública não pode ser agredida nem ter equipamentos tomados, mas deve ficar fora do perímetro de risco sem receber informações sigilosas.',
    isStarter: true,
  },
  {
    id: 'starter-gc-15',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Básico',
    enunciado:
      'Qual atitude NUNCA deve ser tomada pelo vigilante caso um indivíduo armado invada subitamente o posto e mantenha reféns exigindo rendição imediata?',
    alternativas: [
      'Avaliar se há condição segura de abrigar terceiros ou acionar botão de pânico silencioso sem risco.',
      'Realizar saque heroico e precipitado sob a mira de arma já apontada contra si ou contra reféns.',
      'Manter a calma e observar detalhes físicos para repassar depois às autoridades.',
      'Evitar gestos bruscos que provoquem disparo imediato contra inocentes.',
    ],
    correta: 1,
    justificativa:
      'Saque contra arma já apontada tem altíssima probabilidade de morte imediata do vigilante e de terceiros.',
    isStarter: true,
  },
  {
    id: 'starter-gc-16',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Intermediário',
    enunciado:
      'O que significa "Plano de Contingência" de uma unidade protegida?',
    alternativas: [
      'Um roteiro improvisado pensado apenas depois que o prédio já pegou fogo.',
      'Um conjunto pré-planejado e treinado de ações, responsabilidades e contatos para responder rapidamente a cenários críticos (incêndio, assalto, apagão, enchente, ameaça de bomba).',
      'Lista de preços do refeitório.',
      'Documento secreto que os vigilantes do posto não podem conhecer.',
    ],
    correta: 1,
    justificativa:
      'Planos de contingência conhecidos e simulados reduzem improviso e erro humano sob estresse extremo.',
    isStarter: true,
  },
  {
    id: 'starter-gc-17',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Básico',
    enunciado:
      'Ao ocorrer alagamento súbito ou risco de choque elétrico generalizado em subsolo ou garagem de edifício, o vigilante deve priorizar:',
    alternativas: [
      'Entrar descalço na água próximo a quadros elétricos ligados.',
      'Impedir a entrada de pessoas e veículos na área alagada, comunicar a manutenção/bombeiros para desligar a energia com segurança e sinalizar o risco.',
      'Ligar aparelhos portáteis dentro da água.',
      'Trancar motoristas dentro da garagem alagada.',
    ],
    correta: 1,
    justificativa:
      'Água e energia elétrica formam combinação letal; isolar o acesso e cortar a alimentação com segurança evita eletrocussões e afogamentos.',
    isStarter: true,
  },
  {
    id: 'starter-gc-18',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Intermediário',
    enunciado:
      'Na doutrina de negociação em crises, por que "ganhar tempo" mantendo o ponto crítico isolado é geralmente favorável às forças de segurança?',
    alternativas: [
      'Porque cansa os bombeiros.',
      'Porque o tempo permite reduzir a adrenalina inicial do causador, coletar inteligência, mobilizar equipe especializada e planejar resgate seguro.',
      'Porque os reféns gostam de esperar.',
      'Para dar tempo aos criminosos fugirem sem serem vistos.',
    ],
    correta: 1,
    justificativa:
      'A passagem controlada do tempo tende a diminuir a impulsividade violenta dos minutos iniciais e amplia opções táticas de solução pacífica.',
    isStarter: true,
  },
  {
    id: 'starter-gc-19',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Avançado',
    enunciado:
      'Em caso de ocorrência com atirador ativo ("active shooter") em prédio público ou privado, qual protocolo internacional de proteção civil recomenda-se orientar às pessoas comuns no local?',
    alternativas: [
      'Ficar parado no corredor filmando com o celular.',
      '"Correr, Esconder-se (abrigar-se e barricar a porta em silêncio), e somente em último caso extremo Lutar para sobreviver" (Run, Hide, Fight).',
      'Sair em fila lenta tocando o alarme de incêndio para reunir todo mundo no saguão central na linha de tiro.',
      'Aproximar-se da origem dos tiros por curiosidade.',
    ],
    correta: 1,
    justificativa:
      'Evacuar longe do atirador, ou trancar/barricar salas apagando luzes e silenciando celulares quando a fuga é impossível, salva inúmeras vidas.',
    isStarter: true,
  },
  {
    id: 'starter-gc-20',
    ownerId: 'starter',
    disciplina: 'Gerenciamento de Crises',
    dificuldade: 'Básico',
    enunciado:
      'Após o encerramento oficial de uma crise pelas autoridades competentes no posto de serviço, qual etapa final fecha o ciclo operacional?',
    alternativas: [
      'Ignorar o que aconteceu e não anotar nada.',
      'Apoiar o atendimento pós-crise, preservar vestígios se houver local pericial, registrar relatório completo à supervisão e participar da revisão de lições aprendidas.',
      'Publicar detalhes confidenciais dos reféns na internet.',
      'Desativar todas as câmeras do local.',
    ],
    correta: 1,
    justificativa:
      'O registro fiel e o debriefing aprimoram protocolos futuros e documentam a atuação legal da equipe.',
    isStarter: true,
  },

  // ==========================================================
  // 17. ARMAS DE MENOR POTENCIAL OFENSIVO (20 questões)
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
      'Equipamentos menos letais exigem capacitação específica regulamentada pela PF (Portaria nº 22/2026) e aplicação estritamente proporcional.',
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
  {
    id: 'starter-ampo-6',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Básico',
    enunciado:
      'Qual é o agente ativo natural extraído de pimentas presente nos espargidores de OC autorizados na segurança privada?',
    alternativas: [
      'Gás mostarda militar.',
      'Oleorresina Capsicum (capsaicina), que causa ardência ocular/cutânea e fechamento involuntário das pálpebras temporariamente.',
      'Ácido sulfúrico concentrado.',
      'Clorofórmio anestésico.',
    ],
    correta: 1,
    justificativa:
      'O OC provoca blefaroespasmo (fechamento involuntário dos olhos) e irritação respiratória passageira, permitindo contenção segura.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-7',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Intermediário',
    enunciado:
      'Sobre o Dispositivo Elétrico Incapacitante (arma de choque com dardos energizados — ex.: Spark/Taser), qual mecanismo físico produz a incapacitação temporária?',
    alternativas: [
      'Quebra térmica dos ossos por alta temperatura.',
      'Emissão de pulsos elétricos controlados que atuam no sistema neuromuscular (Incapacitação Neuromuscular — INM), causando contração involuntária temporária enquanto dura o ciclo.',
      'Parada cardíaca permanente intencional.',
      'Liberação de fumaça colorida apenas.',
    ],
    correta: 1,
    justificativa:
      'A INM interrompe temporariamente o comando voluntário dos músculos esqueléticos sem causar choque letal quando usada dentro das regras técnicas.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-8',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Avançado',
    enunciado:
      'Em quais situações ou locais o disparo de Dispositivo Elétrico Incapacitante (arma de eletrochoque) deve ser EVITADO por risco grave de acidente secundário?',
    alternativas: [
      'Em solo plano e seco contra agressor armado com porrete avançando.',
      'Próximo a líquidos ou gases inflamáveis (posto de combustível/vazamento de gás), em pessoas em lugares altos com risco de queda fatal ou dentro de piscinas/águas profundas.',
      'Quando o vigilante possui habilitação específica válida.',
      'Durante o turno diurno.',
    ],
    correta: 1,
    justificativa:
      'Faíscas elétricas podem inflamar vapores combustíveis, e a perda súbita de tônus muscular em alturas ou água pode causar morte secundária.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-9',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Básico',
    enunciado:
      'De acordo com a Portaria nº 22/2026 PF, como são estruturados os cursos específicos de Armas de Menor Potencial Ofensivo?',
    alternativas: [
      'Não existem cursos regulamentados pela Polícia Federal para esses equipamentos.',
      'São previstos nos anexos da portaria em módulos Básico (CBPO) e Avançado (CAPO), com carga de 25 horas-aula cada, além do conteúdo introdutório no CFVG.',
      'Exigem curso de 5 anos em engenharia elétrica.',
      'São ministrados apenas para menores de 18 anos.',
    ],
    correta: 1,
    justificativa:
      'A Portaria nº 22/2026 mantém e atualiza o CBPO e o CAPO (25 h/a cada) conforme o nível e tipo de equipamento utilizado no posto.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-10',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Intermediário',
    enunciado:
      'Em relação aos alvos do corpo recomendados ("zonas verdes") para golpes defensivos proporcionais com bastão policial ou tonfa quando necessário conter agressão física ativa:',
    alternativas: [
      'Têmporas e nuca.',
      'Grandes grupos musculares de membros (lateral da coxa, panturrilha e antebraço), com golpes controlados e sem repetição desnecessária.',
      'Traqueia e coluna cervical.',
      'Olhos e nariz.',
    ],
    correta: 1,
    justificativa:
      'Áreas musculares de extremidades produzem disfunção motora momentânea sem risco letal ou fraturas cranianas.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-11',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual a diferença prática entre o jato em NÉVOA/SPRAY e o jato DIRECIONADO (stream/gel) em espargidores de agente pimenta (OC)?',
    alternativas: [
      'O jato direcionado ou em gel tem maior precisão contra um alvo específico e menor dispersão no ar (reduzindo risco de contaminar terceiros e ambientes fechados); a névoa dispersa-se mais amplamente.',
      'A névoa só funciona debaixo d’água.',
      'O gel não causa efeito algum no agressor.',
      'Ambos têm exatamente a mesma dispersão ao vento.',
    ],
    correta: 0,
    justificativa:
      'Em ambientes internos (hospitais, bancos, shoppings), jato direcionado/gel evita contaminação cruzada de inocentes e sistemas de ar-condicionado.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-12',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Básico',
    enunciado:
      'Ao utilizar o bastão tonfa (cabo em "T"), qual é uma de suas grandes vantagens defensivas em comparação ao cassetete reto comum?',
    alternativas: [
      'Permite realizar bloqueios de proteção ao longo do antebraço, chaves de condução/imobilização e retenção firme pela empunhadura lateral.',
      'Dispara projéteis de calibre .38.',
      'É feito de vidro frágil.',
      'Só pode ser usado com as duas mãos nas costas.',
    ],
    correta: 0,
    justificativa:
      'A ergonomia em "T" da tonfa protege o antebraço em defesas e facilita técnicas de controle sem necessidade de golpes contundentes.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-13',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Avançado',
    enunciado:
      'Após atingir um agressor com os dardos de um Dispositivo Elétrico Incapacitante (arma de choque), por que a equipe de apoio deve aproveitar a janela de 5 segundos do ciclo para realizar a imobilização/contenção?',
    alternativas: [
      'Porque o aparelho permanece desligado para sempre.',
      'Para evitar múltiplos ciclos repetidos desnecessários sobre o mesmo indivíduo, reduzindo estresse fisiológico e concluindo a contenção com segurança.',
      'Porque o indivíduo nunca mais se levanta.',
      'Para aplicar mais 10 ciclos seguidos após a rendição.',
    ],
    correta: 1,
    justificativa:
      'O "enxame" ou contenção coordenada durante o ciclo evita exposições elétricas prolongadas que aumentam risco médico em pessoas vulneráveis.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-14',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Intermediário',
    enunciado:
      'Quais cuidados de inspeção na troca de turno devem ser observados em espargidores de OC e dispositivos elétricos incapacitantes?',
    alternativas: [
      'Disparar uma rajada no ar dentro da guarita todo início de turno.',
      'Verificar validade do frasco, lacre/trava de segurança, nível de carga da bateria do dispositivo elétrico, integridade física e registro no livro do posto.',
      'Deixar o spray dentro de carro estacionado sob sol forte acima de 50 °C.',
      'Retirar os cartuchos de treino e descartar sem avisar.',
    ],
    correta: 1,
    justificativa:
      'Frascos vencidos perdem pressão do propelente e baterias descarregadas tornam o dispositivo inoperante no momento crítico.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-15',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Básico',
    enunciado:
      'O uso de arma de choque em contato direto no corpo ("modo atordoamento" / drive-stun) sem disparo dos dardos produz:',
    alternativas: [
      'Incapacitação neuromuscular completa à distância de 6 metros.',
      'Apenas estímulo doloroso localizado para rompimento de agarramento, sem o mesmo bloqueio motor amplo obtido quando os dois dardos atingem pontos afastados.',
      'Anestesia geral imediata.',
      'Efeito permanente por 24 horas.',
    ],
    correta: 1,
    justificativa:
      'Quanto maior o afastamento entre os dois eletrodos no corpo, maior a abrangência muscular da incapacitação; em contato direto, atua apenas localmente.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-16',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Intermediário',
    enunciado:
      'Se um indivíduo sob efeito de substâncias psicoativas intensas ou adrenalina extrema não cessar o ataque após o uso de spray de pimenta (OC), o vigilante deve:',
    alternativas: [
      'Despejar o frasco inteiro nos olhos dele a 5 cm de distância.',
      'Manter distância segura, movimentar-se lateralmente ("sair da linha de ataque") e transicionar para outra técnica proporcional de defesa ou controle.',
      'Ficar parado esperando o spray fazer efeito mágico.',
      'Fechar os próprios olhos.',
    ],
    correta: 1,
    justificativa:
      'Nenhuma arma menos letal tem eficácia de 100% em todas as pessoas; manter distância e plano B defensivo evita ser surpreendido.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-17',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Avançado',
    enunciado:
      'Em relação ao uso de algemas pelo vigilante privado durante o serviço patrimonial:',
    alternativas: [
      'Podem ser usadas por qualquer motivo para exibir autoridade na portaria.',
      'Sua posse e uso dependem das normas específicas da empresa/posto e só são admitidos em situação estritamente excepcional de prisão em flagrante com resistência grave ou risco fundado à integridade física até a imediata entrega à polícia.',
      'Devem ser mantidas presas ao pescoço do detido.',
      'São obrigatórias para todos os visitantes.',
    ],
    correta: 1,
    justificativa:
      'O uso injustificado ou vexatório de algemas gera responsabilidade penal e civil (Súmula Vinculante 11 do STF como parâmetro protetivo).',
    isStarter: true,
  },
  {
    id: 'starter-ampo-18',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Básico',
    enunciado:
      'Por que um vigilante armado com revólver/pistola e também com equipamento menos letal deve portar os instrumentos de forma padronizada e separada no cinto?',
    alternativas: [
      'Para confundir a própria mão na hora da emergência.',
      'Para evitar erro fatal de memória muscular ("confundir o saque da arma de fogo com o do dispositivo elétrico") usando lados ou travas bem distintos.',
      'Para dificultar o acesso a ambos.',
      'Por mera exigência estética.',
    ],
    correta: 1,
    justificativa:
      'Portar o dispositivo elétrico do lado não dominante (saque cruzado ou mão fraca) evita que, sob estresse agudo, o agente saque a arma de fogo pensando ser o Taser.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-19',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Intermediário',
    enunciado:
      'Qual cuidado médico posterior é obrigatório caso os dardos de um dispositivo elétrico incapacitante atinjam regiões sensíveis (rosto, pescoço, tórax próximo ao coração ou genitália) ou pessoa gestante/idosa?',
    alternativas: [
      'Arrancar o dardo puxando de qualquer jeito com alicate enferrujado.',
      'Não arrancar dardos de áreas críticas sem avaliação clínica; acionar atendimento médico especializado (SAMU 192) imediatamente para remoção segura e avaliação.',
      'Esconder a ocorrência sem chamar socorro.',
      'Aplicar água salgada sobre o ferimento aberto.',
    ],
    correta: 1,
    justificativa:
      'Áreas sensíveis exigem remoção médica profissional para evitar danos oculares, vasculares ou cardíacos.',
    isStarter: true,
  },
  {
    id: 'starter-ampo-20',
    ownerId: 'starter',
    disciplina: 'Armas de Menor Potencial Ofensivo',
    dificuldade: 'Básico',
    enunciado:
      'Qual benefício estratégico os instrumentos de menor potencial ofensivo trazem para o vigilante e para a sociedade?',
    alternativas: [
      'Aumentam o número de mortes em ocorrências simples.',
      'Oferecem alternativas graduais entre a verbalização e a força letal, protegendo vidas de cidadãos e reduzindo riscos jurídicos para o vigilante.',
      'Eliminam a necessidade de conhecer Direito e Direitos Humanos.',
      'Substituem o uniforme regulamentar.',
    ],
    correta: 1,
    justificativa:
      'A ampliação dos recursos menos letais fortalece a atuação proporcional e humanizada prevista na Lei nº 14.967/2024 e na Portaria nº 22/2026.',
    isStarter: true,
  },
];
