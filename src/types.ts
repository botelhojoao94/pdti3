export type InitiativeCategory = 'NA' | 'NC' | 'ND' | 'NE' | 'NI' | 'NL' | 'NO';

export type InitiativeStatus = 'Pendente' | 'Em Andamento' | 'Concluída' | 'Suspensa' | 'Cancelada';

export interface PriorityCriteria {
  // Criticidade (Peso Total 24, Max 60 pts)
  legalRequirement: 5 | 3 | 1; // Peso 10: 5 (com prazo no PDTI), 3 (sem prazo/além PDTI), 1 (sem determinação)
  peoAlignment: 5 | 3; // Peso 8: 5 (Direto), 3 (Indireto)
  scope: 5 | 3 | 1; // Peso 6: 5 (Sociedade), 3 (Transversal ACMD), 1 (Uma Secretaria)
  // Complexidade (Peso Total 12, Max 120 pts)
  transversality: 5 | 3 | 1; // Peso 5: 5 (Apenas unidade demandante), 3 (Mais de uma unidade ACMD), 1 (Parceria externa)
  effort: 5 | 3 | 1; // Peso 4: 5 (<6 meses), 3 (6-12 meses), 1 (>12 meses)
  domainKnowledge: 5 | 3 | 1; // Peso 3: 5 (Pleno conhecimento), 3 (Razoável), 1 (Estudos futuros)
}

export interface StrategicObjective {
  id: string; // e.g. "OE-TI 01"
  name: string;
  indicator: string;
  target: string;
  description: string;
}

export interface StrategicAction {
  id: string; // e.g. "AE01"
  name: string;
  description: string;
}

export interface StatusHistoryLog {
  id: string;
  date: string;
  author: string;
  note: string;
  statusFrom?: InitiativeStatus;
  statusTo?: InitiativeStatus;
  progressPercent?: number;
}

export interface Initiative {
  id: string; // e.g. "NA01", "ND06", "NE18"
  title: string;
  problem: string;
  demandantUnit: string;
  category: InitiativeCategory;
  status: InitiativeStatus;
  priorityScore: number; // Calculated PNC total (36 - 180)
  priorityCriteria: PriorityCriteria;
  startSemester: '1º sem' | '2º sem';
  startYear: number;
  endSemester: '1º sem' | '2º sem';
  endYear: number;
  oeTiId: string; // e.g. "OE-TI 01"
  aeId: string; // e.g. "AE02"
  budgetPlanned: number; // Valor em R$
  pgcPacCode?: string; // Ex: 296/2024 ou N/L
  progressPercent: number; // 0 to 100
  historyLogs: StatusHistoryLog[];
  responsibleCoordinator?: string;
}

export interface RiskItem {
  id: string;
  riskName: string;
  consequences: string;
  probability: 'Baixo' | 'Médio' | 'Alto';
  impact: 'Baixo' | 'Médio' | 'Alto';
  mitigationStrategy: string;
  contingencyPlan: string;
  affectedInitiatives?: string[];
}

export interface SwotItem {
  id: string;
  type: 'forcas' | 'fraquezas' | 'oportunidades' | 'ameacas';
  title: string;
  description: string;
}
