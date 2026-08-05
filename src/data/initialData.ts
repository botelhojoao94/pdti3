import { StrategicObjective, StrategicAction, Initiative, RiskItem, SwotItem } from '../types';

export const STRATEGIC_OBJECTIVES: StrategicObjective[] = [
  {
    id: 'OE-TI 01',
    name: 'Prover soluções de TI que agreguem valor ao negócio',
    indicator: 'Índice de Entrega de Soluções (IESTI)',
    target: '>= 80% das iniciativas pactuadas atendidas no prazo',
    description: 'Desenvolver e disponibilizar soluções e serviços de TI alinhados às necessidades estratégicas da Administração Central do MD.'
  },
  {
    id: 'OE-TI 02',
    name: 'Aperfeiçoar a Governança e Gestão de TI',
    indicator: 'Índice de Governança e Gestão de TI (iGG-TI)',
    target: '>= 70% de adoção das práticas estabelecidas ao ano',
    description: 'Fortalecer os mecanismos de liderança, estratégia e controle para orientar e alinhar a aplicação de recursos de TI ao MD.'
  },
  {
    id: 'OE-TI 03',
    name: 'Incrementar o emprego de metodologias ágeis',
    indicator: 'Índice de Entrega de Soluções Ágeis (IESAG)',
    target: '>= 70% de adoção de práticas ágeis nas soluções',
    description: 'Aperfeiçoar os processos de desenvolvimento e gestão de produtos de TI com abordagem ágil e iterativa.'
  },
  {
    id: 'OE-TI 04',
    name: 'Prover a resiliência e segurança da rede computacional',
    indicator: 'Índice de Boas Práticas em Segurança Cibernética (IBPSEC)',
    target: '>= 80% de adoção das práticas de segurança cibernética',
    description: 'Garantir a proteção dos ativos digitais, integridade, confidencialidade e resiliência das redes administrativa e operacional.'
  },
  {
    id: 'OE-TI 05',
    name: 'Garantir a disponibilidade de sistemas e serviços de TI',
    indicator: 'Índice de Disponibilidade de Serviços de TI (IDSTI)',
    target: '>= 95% de tempo de disponibilidade ao ano',
    description: 'Assegurar que os serviços críticos de TI estejam operacionalmente acessíveis sem interrupções não planejadas.'
  },
  {
    id: 'OE-TI 06',
    name: 'Desenvolver competências técnicas e gerenciais com foco estratégico',
    indicator: 'Índice de Capacitação da Equipe Técnica de TI (ICCTI)',
    target: '>= 80% das capacitações planejadas realizadas',
    description: 'Evoluir o quadro profissional de TI do MD mediante treinamento continuado e retenção de talentos.'
  },
  {
    id: 'OE-TI 07',
    name: 'Manter e aprimorar a infraestrutura para serviços e sistemas de TI',
    indicator: 'Índice de Disponibilidade de Serviços de TIC (IDSTIC)',
    target: '>= 95% do resultado do indicador por medição',
    description: 'Sustentar e modernizar a infraestrutura de hardware, redes, satélites (SISCOMIS/ROD) e datacenters do Ministério.'
  }
];

export const STRATEGIC_ACTIONS: StrategicAction[] = [
  { id: 'AE01', name: 'Desenvolver e evoluir soluções e aplicações', description: 'Criação e melhoria continuada de softwares do MD.' },
  { id: 'AE02', name: 'Prover soluções e serviços de análise de dados', description: 'Criação de dashboards, BIEG, observatórios e BI.' },
  { id: 'AE03', name: 'Prover soluções com Inteligência Artificial', description: 'Chatbots, predições e detecção cibernética avançada.' },
  { id: 'AE04', name: 'Licenciamento de software voltado ao usuário', description: 'Aquisicão de softwares de escritório, engenharia e design.' },
  { id: 'AE05', name: 'Licenciamento de software para infraestrutura e segurança', description: 'Sistemas operacionais, EDR, XDR, WAF, PAM e Firewalls.' },
  { id: 'AE06', name: 'Fornecer acesso à plataforma de segurança', description: 'Acesso a feeds de ameaças e plataformas de inteligência.' },
  { id: 'AE07', name: 'Infraestrutura e Equipamentos específicos de TI', description: 'Servidores, switches, HCI, notebooks, telefones e videowall.' },
  { id: 'AE08', name: 'Solução de Segurança de TI', description: 'Hardware de Firewall, IDS/IPS e criptografia.' },
  { id: 'AE09', name: 'Reforçar serviços em Governança de TI', description: 'Apoio técnico continuado a processos e catálogos.' },
  { id: 'AE10', name: 'Estruturar o Escritório de Projetos de TI (EPTI)', description: 'Implantação do EPTI para governança de projetos.' },
  { id: 'AE11', name: 'Revisar e monitorar a execução do PETI e PDTI', description: 'Acompanhamento do plano e gestão de riscos.' },
  { id: 'AE12', name: 'Promover cursos de capacitação em TI', description: 'Treinamento das equipes técnicas e gestores.' },
  { id: 'AE13', name: 'Aperfeiçoar as entregas de soluções de TI', description: 'Padronização arquitetural e serviços de qualidade.' },
  { id: 'AE14', name: 'Aprimorar e sustentar a infraestrutura de TI da ACMD', description: 'Atendimento N1/N2/N3, telefonia, backup e conectividade.' },
  { id: 'AE15', name: 'Reforçar os serviços em Segurança da Informação', description: 'Tratamento de incidentes e conscientização.' },
  { id: 'AE16', name: 'Reforçar os serviços em Segurança de TI', description: 'Boas práticas em segurança cibernética.' },
  { id: 'AE17', name: 'Atender necessidades operacionais da ROD', description: 'Sustentação da Rede Operacional de Defesa.' },
  { id: 'AE18', name: 'Fornecer solução para o SISCOMIS', description: 'Comunicações militares por satélite e enlaces.' }
];

export const INITIAL_INITIATIVES: Initiative[] = [
  // --- NA (Análise de Dados) ---
  {
    id: 'NA01',
    title: 'Quadro estratégico de monitoramento do PDTI',
    problem: 'Necessidade de acompanhar visualmente os indicadores e a evolução das necessidades do PDTI.',
    demandantUnit: 'SEORI/DETIC/CGGOV',
    category: 'NA',
    status: 'Em Andamento',
    priorityScore: 136,
    priorityCriteria: { legalRequirement: 3, peoAlignment: 5, scope: 3, transversality: 5, effort: 5, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2025, endSemester: '1º sem', endYear: 2025,
    oeTiId: 'OE-TI 02', aeId: 'AE02', budgetPlanned: 395461.68, pgcPacCode: 'N/L', progressPercent: 65,
    historyLogs: [{ id: '1', date: '2025-02-10', author: 'CGGOV', note: 'Modelagem inicial dos indicadores do PDTI criada.' }]
  },
  {
    id: 'NA02',
    title: 'Quadro estratégico de projetos de TI',
    problem: 'Ausência de visão unificada do portfólio de projetos ativos do DETIC para o Comitê de Governança.',
    demandantUnit: 'SEORI/DETIC/CGGOV',
    category: 'NA',
    status: 'Em Andamento',
    priorityScore: 136,
    priorityCriteria: { legalRequirement: 3, peoAlignment: 5, scope: 3, transversality: 5, effort: 5, domainKnowledge: 5 },
    startSemester: '2º sem', startYear: 2025, endSemester: '2º sem', endYear: 2025,
    oeTiId: 'OE-TI 02', aeId: 'AE02', budgetPlanned: 395461.68, pgcPacCode: 'N/L', progressPercent: 40,
    historyLogs: [{ id: '1', date: '2025-03-01', author: 'CGGOV', note: 'Definição das metas de progresso por projeto.' }]
  },
  {
    id: 'NA03',
    title: 'Sistematizar o acompanhamento dos planejamentos (Novo SISPLAN)',
    problem: 'Necessidade de automatizar e integrar o acompanhamento estratégico, tático e operacional do MD.',
    demandantUnit: 'SG/AGE',
    category: 'NA',
    status: 'Concluída',
    priorityScore: 132,
    priorityCriteria: { legalRequirement: 3, peoAlignment: 5, scope: 3, transversality: 5, effort: 5, domainKnowledge: 3 },
    startSemester: '1º sem', startYear: 2024, endSemester: '1º sem', endYear: 2024,
    oeTiId: 'OE-TI 02', aeId: 'AE02', budgetPlanned: 511530.24, pgcPacCode: 'N/L', progressPercent: 100,
    historyLogs: [{ id: '1', date: '2024-06-30', author: 'SG/AGE', note: 'Sistema entregue e em operação.' }]
  },
  {
    id: 'NA04',
    title: 'Estruturar e ampliar a base de dados do Sistema de Gestão do Conhecimento (SGC)',
    problem: 'Fragmentação das fontes de conhecimento científico e tecnológico da Base Industrial de Defesa.',
    demandantUnit: 'SEPROD/DECTI',
    category: 'NA',
    status: 'Pendente',
    priorityScore: 114,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 5, domainKnowledge: 3 },
    startSemester: '1º sem', startYear: 2026, endSemester: '1º sem', endYear: 2026,
    oeTiId: 'OE-TI 01', aeId: 'AE02', budgetPlanned: 395461.68, pgcPacCode: 'N/L', progressPercent: 0, historyLogs: []
  },
  {
    id: 'NA05',
    title: 'Melhoria e evolução de aplicações para o BIEG (Banco de Informações Estratégicas)',
    problem: 'Desatualização de rotinas de carga ETL do banco gerencial estratégico.',
    demandantUnit: 'SEPESD/DEPES',
    category: 'NA',
    status: 'Em Andamento',
    priorityScore: 110,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2025, endSemester: '2º sem', endYear: 2025,
    oeTiId: 'OE-TI 01', aeId: 'AE02', budgetPlanned: 395461.68, pgcPacCode: 'N/L', progressPercent: 50, historyLogs: []
  },
  {
    id: 'NA06',
    title: 'Painel de informações gerenciais da SEORI em App Institucional',
    problem: 'Dificuldade de acesso móvel a dados orçamentários pelos secretários do MD.',
    demandantUnit: 'SEORI',
    category: 'NA',
    status: 'Pendente',
    priorityScore: 110,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2026, endSemester: '1º sem', endYear: 2026,
    oeTiId: 'OE-TI 01', aeId: 'AE02', budgetPlanned: 395461.68, pgcPacCode: 'N/L', progressPercent: 0, historyLogs: []
  },
  {
    id: 'NA07',
    title: 'Criação do Observatório da Indústria da Defesa',
    problem: 'Falta de plataforma analítica consolidada para monitorar empresas e produtos estratégicos de defesa.',
    demandantUnit: 'SEPROD/DEPFIN',
    category: 'NA',
    status: 'Pendente',
    priorityScore: 106,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 3, effort: 3, domainKnowledge: 5 },
    startSemester: '2º sem', startYear: 2026, endSemester: '2º sem', endYear: 2026,
    oeTiId: 'OE-TI 01', aeId: 'AE02', budgetPlanned: 500000.00, pgcPacCode: 'N/L', progressPercent: 0, historyLogs: []
  },

  // --- NC (Serviços Contínuos e Projetos de TI) ---
  {
    id: 'NC01',
    title: 'Serviços técnicos continuados de apoio à governança e gestão de TI',
    problem: 'Necessidade de suporte consultivo especializado em COBIT, ITIL e governança no SISP.',
    demandantUnit: 'SEORI/DETIC/CGGOV',
    category: 'NC',
    status: 'Em Andamento',
    priorityScore: 150,
    priorityCriteria: { legalRequirement: 5, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2025, endSemester: '2º sem', endYear: 2027,
    oeTiId: 'OE-TI 02', aeId: 'AE09', budgetPlanned: 1200000.00, pgcPacCode: '502/2023', progressPercent: 35, historyLogs: []
  },
  {
    id: 'NC08',
    title: 'Padronizar a arquitetura de sistemas do Ministério da Defesa',
    problem: 'Diversidade de linguagens e estruturas legadas que dificultam a manutenção e segurança.',
    demandantUnit: 'SEORI/DETIC/CGSOL',
    category: 'NC',
    status: 'Em Andamento',
    priorityScore: 166,
    priorityCriteria: { legalRequirement: 5, peoAlignment: 5, scope: 5, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '2º sem', startYear: 2024, endSemester: '2º sem', endYear: 2027,
    oeTiId: 'OE-TI 07', aeId: 'AE13', budgetPlanned: 800000.00, pgcPacCode: 'N/L', progressPercent: 60, historyLogs: []
  },
  {
    id: 'NC11',
    title: 'Solução de Nuvem Pública Computacional',
    problem: 'Demanda por capacidade elástica para hospedagem de aplicações estratégicas e alta disponibilidade.',
    demandantUnit: 'SEORI/DETIC/CGINF',
    category: 'NC',
    status: 'Em Andamento',
    priorityScore: 114,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2025, endSemester: '2º sem', endYear: 2026,
    oeTiId: 'OE-TI 07', aeId: 'AE14', budgetPlanned: 1000000.00, pgcPacCode: '452/2023', progressPercent: 45, historyLogs: []
  },
  {
    id: 'NC14',
    title: 'Serviço de acesso à rede metropolitana (MAN) e Internet em fibra dedicada',
    problem: 'Prover conexões redundantes e de alta velocidade para a Administração Central do MD.',
    demandantUnit: 'SEORI/DETIC/CGINF',
    category: 'NC',
    status: 'Concluída',
    priorityScore: 100,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 3, scope: 5, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2024, endSemester: '2º sem', endYear: 2024,
    oeTiId: 'OE-TI 07', aeId: 'AE14', budgetPlanned: 6000000.00, pgcPacCode: '455/2023', progressPercent: 100, historyLogs: []
  },
  {
    id: 'NC16',
    title: 'Central de Serviços Técnicos de Atendimento ao Usuário (Níveis 1 e 2)',
    problem: 'Atendimento contínuo a mais de 3.000 usuários com suporte de TI rápido e padronizado.',
    demandantUnit: 'SEORI/DETIC/CGINF',
    category: 'NC',
    status: 'Em Andamento',
    priorityScore: 110,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2025, endSemester: '2º sem', endYear: 2025,
    oeTiId: 'OE-TI 07', aeId: 'AE14', budgetPlanned: 2000000.00, pgcPacCode: '224/2024', progressPercent: 50, historyLogs: []
  },
  {
    id: 'NC25',
    title: 'Solução de Segurança Cibernética para o MD',
    problem: 'Proteger a infraestrutura contra ataques cibernéticos sofisticados, garantindo a resiliência.',
    demandantUnit: 'SEORI/DETIC/COSEC',
    category: 'NC',
    status: 'Em Andamento',
    priorityScore: 110,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '2º sem', startYear: 2025, endSemester: '2º sem', endYear: 2027,
    oeTiId: 'OE-TI 04', aeId: 'AE16', budgetPlanned: 7938000.00, pgcPacCode: '296/2024', progressPercent: 30, historyLogs: []
  },

  // --- ND (Desenvolvimento e Evolução de Soluções) ---
  {
    id: 'ND02',
    title: 'Ferramenta para gestão dos imóveis residenciais do Ministério da Defesa',
    problem: 'Controle manual e descentralizado da ocupação de imóveis funcionais das Forças.',
    demandantUnit: 'SEORI/DESEG',
    category: 'ND',
    status: 'Em Andamento',
    priorityScore: 124,
    priorityCriteria: { legalRequirement: 3, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 3 },
    startSemester: '2º sem', startYear: 2024, endSemester: '2º sem', endYear: 2025,
    oeTiId: 'OE-TI 01', aeId: 'AE01', budgetPlanned: 511530.24, pgcPacCode: 'N/L', progressPercent: 70, historyLogs: []
  },
  {
    id: 'ND06',
    title: 'Desenvolver nova versão do Sistema SisCaPED (Produtos e Empresas de Defesa)',
    problem: 'Legado do sistema de cadastramento de produtos de defesa com limitações de integração com a Receita Federal.',
    demandantUnit: 'SEPROD/DEPROD',
    category: 'ND',
    status: 'Em Andamento',
    priorityScore: 104,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 1, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2025, endSemester: '2º sem', endYear: 2026,
    oeTiId: 'OE-TI 01', aeId: 'AE01', budgetPlanned: 511530.24, pgcPacCode: 'N/L', progressPercent: 20, historyLogs: []
  },
  {
    id: 'ND07',
    title: 'Solução de gerenciamento administrativo do PROFESP/PJP',
    problem: 'Programa Forças no Esporte demanda acompanhamento de atendimentos a crianças vulneráveis.',
    demandantUnit: 'SEPESD/DPS',
    category: 'ND',
    status: 'Suspensa',
    priorityScore: 100,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 3, scope: 5, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2024, endSemester: '1º sem', endYear: 2025,
    oeTiId: 'OE-TI 01', aeId: 'AE01', budgetPlanned: 0.00, pgcPacCode: 'N/L', progressPercent: 15,
    historyLogs: [{ id: '1', date: '2024-09-15', author: 'SEPESD', note: 'Aguardando redefinição orçamentária do Ministério.' }]
  },
  {
    id: 'ND15',
    title: 'Desenvolver MFA para acesso administrativo às aplicações na ROD',
    problem: 'Garantir autenticação multifator para administradores de rede na Rede Operacional de Defesa.',
    demandantUnit: 'EMCFA/CHOC/SC-1',
    category: 'ND',
    status: 'Pendente',
    priorityScore: 158,
    priorityCriteria: { legalRequirement: 5, peoAlignment: 5, scope: 3, transversality: 5, effort: 5, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2026, endSemester: '1º sem', endYear: 2027,
    oeTiId: 'OE-TI 07', aeId: 'AE01', budgetPlanned: 0.00, pgcPacCode: 'N/L', progressPercent: 0, historyLogs: []
  },
  {
    id: 'ND16',
    title: 'Sistema de Pedidos de Enlace Satelital (PESAT) do SISCOMIS / ROD',
    problem: 'Gestão e monitoramento dos planos de frequência do segmento espacial militar.',
    demandantUnit: 'EMCFA/CHOC/SC-1',
    category: 'ND',
    status: 'Pendente',
    priorityScore: 148,
    priorityCriteria: { legalRequirement: 5, peoAlignment: 5, scope: 3, transversality: 3, effort: 5, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2026, endSemester: '1º sem', endYear: 2027,
    oeTiId: 'OE-TI 07', aeId: 'AE01', budgetPlanned: 0.00, pgcPacCode: 'N/L', progressPercent: 0, historyLogs: []
  },
  {
    id: 'ND17',
    title: 'Ferramenta de simulação do Sistema de Apoio à Decisão Logística (Sistema APOLO)',
    problem: 'Simulações logísticas de mobilização de tropas em caso de operações conjuntas.',
    demandantUnit: 'EMCFA/CHELOG/SUBLOGE',
    category: 'ND',
    status: 'Pendente',
    priorityScore: 74,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 3, scope: 1, transversality: 3, effort: 3, domainKnowledge: 3 },
    startSemester: '1º sem', startYear: 2026, endSemester: '1º sem', endYear: 2027,
    oeTiId: 'OE-TI 07', aeId: 'AE01', budgetPlanned: 0.00, pgcPacCode: 'N/L', progressPercent: 0, historyLogs: []
  },

  // --- NE (Infraestrutura e Equipamentos) ---
  {
    id: 'NE01',
    title: 'Aquisição de Biblioteca de Fitas (Tape Library)',
    problem: 'Necessidade de guardar backups físicos offline para proteção contra Ransomware.',
    demandantUnit: 'SEORI/DETIC/CGINF',
    category: 'NE',
    status: 'Concluída',
    priorityScore: 124,
    priorityCriteria: { legalRequirement: 3, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2024, endSemester: '2º sem', endYear: 2025,
    oeTiId: 'OE-TI 07', aeId: 'AE07', budgetPlanned: 350000.00, pgcPacCode: '229/2024', progressPercent: 100, historyLogs: []
  },
  {
    id: 'NE07',
    title: 'Aquisição de solução de Hiperconvergência (HCI)',
    problem: 'Servidores de virtualização legados próximos do fim da vida útil com alto custo de manutenção.',
    demandantUnit: 'SEORI/DETIC/CGINF',
    category: 'NE',
    status: 'Pendente',
    priorityScore: 104,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 1, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2026, endSemester: '2º sem', endYear: 2027,
    oeTiId: 'OE-TI 07', aeId: 'AE07', budgetPlanned: 3000000.00, pgcPacCode: 'N/L', progressPercent: 0, historyLogs: []
  },
  {
    id: 'NE16',
    title: 'Equipamento de detecção de intrusão IDS/IPS com licenciamento 36 meses',
    problem: 'Instalação de appliance dedicado no percurso de tráfego de rede para mitigação de invasões.',
    demandantUnit: 'SEORI/DETIC/COSEC',
    category: 'NE',
    status: 'Em Andamento',
    priorityScore: 110,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '2º sem', startYear: 2025, endSemester: '2º sem', endYear: 2030,
    oeTiId: 'OE-TI 04', aeId: 'AE08', budgetPlanned: 3713490.00, pgcPacCode: '296/2024', progressPercent: 30, historyLogs: []
  },
  {
    id: 'NE18',
    title: 'Manutenção e expansão do segmento terrestre do SISCOMIS / ROD',
    problem: 'Sustentação do contrato de transmissão de dados via satélite militar em áreas remotas da Amazônia.',
    demandantUnit: 'EMCFA/CHOC/SC-1',
    category: 'NE',
    status: 'Em Andamento',
    priorityScore: 168,
    priorityCriteria: { legalRequirement: 5, peoAlignment: 5, scope: 5, transversality: 3, effort: 5, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2024, endSemester: '2º sem', endYear: 2027,
    oeTiId: 'OE-TI 07', aeId: 'AE18', budgetPlanned: 15000000.00, pgcPacCode: 'N/L', progressPercent: 55, historyLogs: []
  },

  // --- NI (Inteligência Artificial) ---
  {
    id: 'NI01',
    title: 'Solução de IA com predições e chatbots para apoio às contratações',
    problem: 'Insumos em licitações e Termos de Referência demandam análise de conformidade legal e preços históricos.',
    demandantUnit: 'SEORI/DESEG',
    category: 'NI',
    status: 'Pendente',
    priorityScore: 125,
    priorityCriteria: { legalRequirement: 3, peoAlignment: 5, scope: 3, transversality: 5, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2025, endSemester: '1º sem', endYear: 2026,
    oeTiId: 'OE-TI 01', aeId: 'AE03', budgetPlanned: 450000.00, pgcPacCode: 'N/L', progressPercent: 10, historyLogs: []
  },
  {
    id: 'NI02',
    title: 'Chatbot com IA para Ouvidoria do Ministério da Defesa (OUV-MD)',
    problem: 'Automatizar triagem de dúvidas frequentes do cidadão com LGPD e respostas rápidas 24/7.',
    demandantUnit: 'AESPI',
    category: 'NI',
    status: 'Pendente',
    priorityScore: 124,
    priorityCriteria: { legalRequirement: 3, peoAlignment: 3, scope: 5, transversality: 5, effort: 3, domainKnowledge: 3 },
    startSemester: '1º sem', startYear: 2026, endSemester: '1º sem', endYear: 2027,
    oeTiId: 'OE-TI 01', aeId: 'AE03', budgetPlanned: 300000.00, pgcPacCode: 'N/L', progressPercent: 0, historyLogs: []
  },
  {
    id: 'NI04',
    title: 'Solução para prevenção de intrusão baseada em IA e comportamento (Host/Rede)',
    problem: 'Análise de anomalias com Machine Learning para detectar exfiltração de dados sensíveis na ROD.',
    demandantUnit: 'EMCFA/CHOC/SC-1',
    category: 'NI',
    status: 'Pendente',
    priorityScore: 158,
    priorityCriteria: { legalRequirement: 5, peoAlignment: 5, scope: 3, transversality: 5, effort: 5, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2026, endSemester: '1º sem', endYear: 2027,
    oeTiId: 'OE-TI 04', aeId: 'AE03', budgetPlanned: 1200000.00, pgcPacCode: 'N/L', progressPercent: 0, historyLogs: []
  },

  // --- NL (Licenciamento de Software) ---
  {
    id: 'NL04',
    title: 'Contratação de Subscrições de Softwares Microsoft 365 e Azure',
    problem: 'Licenciamento corporativo de produtividade e colaboração na nuvem para a Administração Central.',
    demandantUnit: 'SEORI/DETIC/CGINF',
    category: 'NL',
    status: 'Em Andamento',
    priorityScore: 112,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 5, transversality: 3, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2024, endSemester: '1º sem', endYear: 2027,
    oeTiId: 'OE-TI 02', aeId: 'AE04', budgetPlanned: 4500000.00, pgcPacCode: 'N/L', progressPercent: 60, historyLogs: []
  },
  {
    id: 'NL17',
    title: 'Licença de uso de programa de Detecção e Resposta Estendidas (XDR)',
    problem: 'Visibilidade unificada de segurança cibernética em e-mails, endpoints e servidores do MD.',
    demandantUnit: 'SEORI/DETIC/COSEC',
    category: 'NL',
    status: 'Em Andamento',
    priorityScore: 106,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 1, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2024, endSemester: '1º sem', endYear: 2027,
    oeTiId: 'OE-TI 04', aeId: 'AE05', budgetPlanned: 1600000.00, pgcPacCode: '459/2023', progressPercent: 40, historyLogs: []
  },
  {
    id: 'NL23',
    title: 'Licença de Segurança de Identidades Privilegiadas PAM (Privileged Access Management)',
    problem: 'Proteger senhas de administradores de redes contra uso inapropriado ou vazamento.',
    demandantUnit: 'SEORI/DETIC/COSEC',
    category: 'NL',
    status: 'Em Andamento',
    priorityScore: 104,
    priorityCriteria: { legalRequirement: 1, peoAlignment: 5, scope: 3, transversality: 5, effort: 1, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2024, endSemester: '1º sem', endYear: 2027,
    oeTiId: 'OE-TI 04', aeId: 'AE05', budgetPlanned: 1200000.00, pgcPacCode: '296/2024', progressPercent: 35, historyLogs: []
  },

  // --- NO (Outras Necessidades) ---
  {
    id: 'NO01',
    title: 'Aquisição de Firewall, Antivírus e suporte de consultoria para a ROD',
    problem: 'Sustentação contínua da segurança da Rede Operacional de Defesa em operações militares.',
    demandantUnit: 'EMCFA/CHOC/SC-1',
    category: 'NO',
    status: 'Em Andamento',
    priorityScore: 168,
    priorityCriteria: { legalRequirement: 5, peoAlignment: 5, scope: 5, transversality: 3, effort: 5, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2025, endSemester: '2º sem', endYear: 2027,
    oeTiId: 'OE-TI 04', aeId: 'AE17', budgetPlanned: 2500000.00, pgcPacCode: 'N/L', progressPercent: 40, historyLogs: []
  },
  {
    id: 'NO12',
    title: 'Contratação de enlace satelital em Banda Ku para o SISCOMIS',
    problem: 'Apoio a operações conjuntas do Estado-Maior e navios da Marinha do Brasil.',
    demandantUnit: 'EMCFA/CHOC/SC-1',
    category: 'NO',
    status: 'Em Andamento',
    priorityScore: 126,
    priorityCriteria: { legalRequirement: 3, peoAlignment: 5, scope: 3, transversality: 3, effort: 3, domainKnowledge: 5 },
    startSemester: '1º sem', startYear: 2025, endSemester: '2º sem', endYear: 2027,
    oeTiId: 'OE-TI 07', aeId: 'AE18', budgetPlanned: 5800000.00, pgcPacCode: 'N/L', progressPercent: 25, historyLogs: []
  }
];

export const INITIAL_RISKS: RiskItem[] = [
  {
    id: 'R01',
    riskName: 'Falta de engajamento das áreas de negócio na estratégia',
    consequences: 'Atrasos nos projetos e processos de contratação; descontinuidade de sistemas e serviços por demora na definição de requisitos.',
    probability: 'Alto',
    impact: 'Alto',
    mitigationStrategy: 'Conscientização e envolvimento constante das áreas demandantes; reorganização de prioridades.',
    contingencyPlan: 'Aquisição ou desenvolvimento de solução de mercado pré-pronta; repriorização das demandas pelo CG-MD.',
    affectedInitiatives: ['ND02', 'ND06', 'NI01', 'NA04']
  },
  {
    id: 'R02',
    riskName: 'Insuficiência de orçamento para condução dos projetos do PDTI',
    consequences: 'Atrasos nas entregas; suspensão ou cancelamento de etapas e licitações previstas.',
    probability: 'Alto',
    impact: 'Alto',
    mitigationStrategy: 'Permanente articulação técnica e orçamentária com a SEORI e a Subsecretaria.',
    contingencyPlan: 'Repriorização estrita das demandas de TI sob condução direta do Comitê de Governança (CG-MD).',
    affectedInitiatives: ['NE07', 'NC11', 'NL04', 'NO12']
  },
  {
    id: 'R03',
    riskName: 'Contingenciamento orçamentário federal',
    consequences: 'Não cumprimento das metas e entregas pactuadas para os indicadores dos OE-TIs.',
    probability: 'Alto',
    impact: 'Alto',
    mitigationStrategy: 'Acompanhamento do cronograma financeiro e negociação de créditos adicionais.',
    contingencyPlan: 'Reavaliar a relação de prioridades de investimentos mediante revisão ordinária ou extraordinária do PDTI.',
    affectedInitiatives: ['NE18', 'NC16', 'NC17']
  },
  {
    id: 'R04',
    riskName: 'Baixa capacidade produtiva/atendimento do DETIC',
    consequences: 'Demora nos processos de contratação e no desenvolvimento de softwares internos.',
    probability: 'Alto',
    impact: 'Médio',
    mitigationStrategy: 'Alinhamento claro de expectativas com as áreas; reestruturação interna de equipes e fábrica de software.',
    contingencyPlan: 'Articulação com o CG-MD para descentralização ou remanejamento de pessoal qualificado.',
    affectedInitiatives: ['ND06', 'ND15', 'ND16']
  },
  {
    id: 'R05',
    riskName: 'Perda de recursos humanos qualificados ou escassez de vagas',
    consequences: 'Execução incompleta ou atrasada de iniciativas críticas; perda de conhecimento de sistemas.',
    probability: 'Alto',
    impact: 'Alto',
    mitigationStrategy: 'Plano de capacitação continuada (PDP/MD) e atração de colaboradores especializados.',
    contingencyPlan: 'Remanejar militares/servidores de outros setores e contratar apoio especializado via terceirização.',
    affectedInitiatives: ['NC01', 'NC08', 'NE16', 'NL17']
  },
  {
    id: 'R06',
    riskName: 'Baixa maturidade da cultura de Segurança Cibernética nas áreas',
    consequences: 'Invasões por phishing, vazamento de credenciais e falta de uso de controles de segurança.',
    probability: 'Médio',
    impact: 'Alto',
    mitigationStrategy: 'Campanhas de conscientização promovidas pela COSEC e treinamentos obrigatórios.',
    contingencyPlan: 'Implementar bloqueios automáticos de sessão, duplo fator (MFA) e restrições de privilégio obrigatórias.',
    affectedInitiatives: ['ND15', 'NL23', 'NI04', 'NE16']
  }
];

export const INITIAL_SWOT: SwotItem[] = [
  { id: 'S1', type: 'forcas', title: 'Apoio da Alta Gestão', description: 'Comprometimento do CG-MD na governança e priorização dos recursos de TI.' },
  { id: 'S2', type: 'forcas', title: 'Cultura Ágil em Expansão', description: 'Adoção progressiva de frameworks ágeis e iterações curtas no desenvolvimento.' },
  { id: 'S3', type: 'forcas', title: 'Equipe de TI Qualificada', description: 'Corpo técnico experiente na condução de projetos estratégicos e redes cibernéticas.' },
  { id: 'W1', type: 'fraquezas', title: 'Quadro Deficitário', description: 'Déficit quantitativo e qualitativo de profissionais de TI frente à demanda crescente.' },
  { id: 'W2', type: 'fraquezas', title: 'Sistemas Legados', description: 'Sistemas antigos com arquitetura despadronizada que exigem alto esforço de sustentação.' },
  { id: 'O1', type: 'oportunidades', title: 'Adoção de IA e Nuvem', description: 'Oportunidade de automatizar processos com IA gerativa e computação em nuvem governamental.' },
  { id: 'O2', type: 'oportunidades', title: 'Estratégia Nacional de Governo Digital', description: 'Alinhamento aos normativos federais para obtenção de recursos e interoperabilidade.' },
  { id: 'T1', type: 'ameacas', title: 'Ameaças Cibernéticas Constantes', description: 'Aumento na sofisticação de ataques contra redes de defesa e infraestruturas críticas.' },
  { id: 'T2', type: 'ameacas', title: 'Cortes Orçamentários Federais', description: 'Riscos de contingenciamento fiscal que afetam contratos continuados de satélite e licenças.' }
];
