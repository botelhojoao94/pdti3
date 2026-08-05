import { PriorityCriteria, InitiativeCategory } from '../types';

export const CRITERIA_WEIGHTS = {
  legalRequirement: 10,
  peoAlignment: 8,
  scope: 6,
  transversality: 5,
  effort: 4,
  domainKnowledge: 3,
};

export function calculatePriorityScore(criteria: PriorityCriteria): number {
  const legalPnc = criteria.legalRequirement * CRITERIA_WEIGHTS.legalRequirement;
  const peoPnc = criteria.peoAlignment * CRITERIA_WEIGHTS.peoAlignment;
  const scopePnc = criteria.scope * CRITERIA_WEIGHTS.scope;
  const transPnc = criteria.transversality * CRITERIA_WEIGHTS.transversality;
  const effortPnc = criteria.effort * CRITERIA_WEIGHTS.effort;
  const domainPnc = criteria.domainKnowledge * CRITERIA_WEIGHTS.domainKnowledge;

  return legalPnc + peoPnc + scopePnc + transPnc + effortPnc + domainPnc;
}

export function getPriorityTier(score: number): { label: string; color: string; badgeBg: string; textColor: string } {
  if (score >= 140) {
    return {
      label: 'Crítica / Muito Alta',
      color: 'bg-red-600',
      badgeBg: 'bg-red-100 text-red-800 dark:bg-red-950 dark:text-red-300 border border-red-300',
      textColor: 'text-red-600'
    };
  }
  if (score >= 115) {
    return {
      label: 'Alta Prioridade',
      color: 'bg-amber-500',
      badgeBg: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 border border-amber-300',
      textColor: 'text-amber-600'
    };
  }
  if (score >= 90) {
    return {
      label: 'Média Prioridade',
      color: 'bg-blue-600',
      badgeBg: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300 border border-blue-300',
      textColor: 'text-blue-600'
    };
  }
  return {
    label: 'Baixa Prioridade',
    color: 'bg-emerald-600',
    badgeBg: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300 border border-slate-300',
    textColor: 'text-slate-600'
  };
}

export function getCategoryLabel(category: InitiativeCategory): string {
  switch (category) {
    case 'NA': return 'Análise de Dados';
    case 'NC': return 'Serviços Contínuos e Projetos';
    case 'ND': return 'Desenvolvimento e Evolução de Aplicações';
    case 'NE': return 'Infraestrutura e Equipamentos';
    case 'NI': return 'Inteligência Artificial';
    case 'NL': return 'Licenciamento de Software';
    case 'NO': return 'Outras Necessidades de TI';
  }
}

export function formatCurrencyBRL(value: number): string {
  if (!value || isNaN(value)) return 'R$ 0,00';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}
