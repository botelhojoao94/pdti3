import React, { useState, useEffect } from 'react';
import { Initiative, InitiativeCategory, InitiativeStatus, PriorityCriteria } from '../types';
import { STRATEGIC_OBJECTIVES, STRATEGIC_ACTIONS } from '../data/initialData';
import { calculatePriorityScore, CRITERIA_WEIGHTS, getPriorityTier } from '../utils/prioritization';
import { X, ShieldCheck, Calculator, Save, Plus } from 'lucide-react';

interface InitiativeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (initiative: Initiative) => void;
  editingInitiative?: Initiative | null;
  existingCount: number;
}

export const InitiativeModal: React.FC<InitiativeModalProps> = ({
  isOpen,
  onClose,
  onSave,
  editingInitiative,
  existingCount
}) => {
  const [title, setTitle] = useState('');
  const [problem, setProblem] = useState('');
  const [category, setCategory] = useState<InitiativeCategory>('ND');
  const [status, setStatus] = useState<InitiativeStatus>('Pendente');
  const [demandantUnit, setDemandantUnit] = useState('SEORI/DETIC/CGGOV');
  const [oeTiId, setOeTiId] = useState('OE-TI 01');
  const [aeId, setAeId] = useState('AE01');
  const [budgetPlanned, setBudgetPlanned] = useState<number>(0);
  const [pgcPacCode, setPgcPacCode] = useState('N/L');
  const [progressPercent, setProgressPercent] = useState<number>(0);
  const [startSemester, setStartSemester] = useState<'1º sem' | '2º sem'>('1º sem');
  const [startYear, setStartYear] = useState<number>(2025);
  const [endSemester, setEndSemester] = useState<'1º sem' | '2º sem'>('2º sem');
  const [endYear, setEndYear] = useState<number>(2026);

  // Prioritization criteria
  const [criteria, setCriteria] = useState<PriorityCriteria>({
    legalRequirement: 3,
    peoAlignment: 5,
    scope: 3,
    transversality: 5,
    effort: 3,
    domainKnowledge: 5,
  });

  useEffect(() => {
    if (editingInitiative) {
      setTitle(editingInitiative.title);
      setProblem(editingInitiative.problem);
      setCategory(editingInitiative.category);
      setStatus(editingInitiative.status);
      setDemandantUnit(editingInitiative.demandantUnit);
      setOeTiId(editingInitiative.oeTiId);
      setAeId(editingInitiative.aeId);
      setBudgetPlanned(editingInitiative.budgetPlanned || 0);
      setPgcPacCode(editingInitiative.pgcPacCode || 'N/L');
      setProgressPercent(editingInitiative.progressPercent || 0);
      setStartSemester(editingInitiative.startSemester);
      setStartYear(editingInitiative.startYear);
      setEndSemester(editingInitiative.endSemester);
      setEndYear(editingInitiative.endYear);
      if (editingInitiative.priorityCriteria) {
        setCriteria(editingInitiative.priorityCriteria);
      }
    } else {
      // New initiative defaults
      setTitle('');
      setProblem('');
      setCategory('ND');
      setStatus('Pendente');
      setDemandantUnit('SEORI/DETIC/CGGOV');
      setOeTiId('OE-TI 01');
      setAeId('AE01');
      setBudgetPlanned(0);
      setPgcPacCode('N/L');
      setProgressPercent(0);
      setStartSemester('1º sem');
      setStartYear(2025);
      setEndSemester('2º sem');
      setEndYear(2026);
      setCriteria({
        legalRequirement: 3,
        peoAlignment: 5,
        scope: 3,
        transversality: 5,
        effort: 3,
        domainKnowledge: 5,
      });
    }
  }, [editingInitiative, isOpen]);

  if (!isOpen) return null;

  const score = calculatePriorityScore(criteria);
  const tier = getPriorityTier(score);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !problem.trim()) return;

    const generatedId = editingInitiative
      ? editingInitiative.id
      : `${category}${String(existingCount + 1).padStart(2, '0')}`;

    const newInitiative: Initiative = {
      id: generatedId,
      title,
      problem,
      demandantUnit,
      category,
      status,
      priorityScore: score,
      priorityCriteria: criteria,
      startSemester,
      startYear,
      endSemester,
      endYear,
      oeTiId,
      aeId,
      budgetPlanned: Number(budgetPlanned) || 0,
      pgcPacCode,
      progressPercent,
      historyLogs: editingInitiative ? editingInitiative.historyLogs : [
        {
          id: `log-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
          author: demandantUnit,
          note: 'Iniciativa cadastrada no Sistema PDTI MD.',
          statusTo: status,
          progressPercent
        }
      ]
    };

    onSave(newInitiative);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden my-8">
        {/* Modal Header */}
        <div className="bg-white px-6 py-4 text-slate-900 flex justify-between items-center border-b border-slate-200 shadow-2xs">
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-extrabold text-sky-600 text-xs uppercase tracking-wider">
                {editingInitiative ? 'Editar Iniciativa' : 'Nova Iniciativa PDTI'}
              </span>
            </div>
            <h2 className="text-base font-bold text-slate-900">
              {editingInitiative ? `${editingInitiative.id}: ${editingInitiative.title}` : 'Cadastrar Necessidade de TI'}
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6 text-xs max-h-[80vh] overflow-y-auto">
          {/* Section 1: Identification */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-xs border-b border-slate-100 pb-1.5 flex items-center space-x-1.5">
              <span>1. Identificação Geral da Demanda</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="md:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Título da Necessidade / Iniciativa *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Sistema de Gestão de Frota Terrestre do MD"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 font-semibold focus:outline-none focus:bg-white focus:border-sky-500"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">
                  Problema a ser Resolvido *
                </label>
                <textarea
                  rows={2}
                  required
                  placeholder="Descrição do gargalo operacional ou necessidade do negócio..."
                  value={problem}
                  onChange={(e) => setProblem(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Tipo / Categoria de Necessidade
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as InitiativeCategory)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                >
                  <option value="NA">NA - Análise de Dados</option>
                  <option value="NC">NC - Serviços Contínuos e Projetos</option>
                  <option value="ND">ND - Desenvolvimento de Aplicações</option>
                  <option value="NE">NE - Infraestrutura e Equipamentos</option>
                  <option value="NI">NI - Inteligência Artificial</option>
                  <option value="NL">NL - Licenciamento de Software</option>
                  <option value="NO">NO - Outras Necessidades</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Unidade Demandante (ACMD / EMCFA)
                </label>
                <input
                  type="text"
                  required
                  value={demandantUnit}
                  onChange={(e) => setDemandantUnit(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Strategic Alignment & Status */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 text-xs border-b border-slate-100 pb-1.5">
              2. Alinhamento Estratégico & Cronograma
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Objetivo OE-TI</label>
                <select
                  value={oeTiId}
                  onChange={(e) => setOeTiId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                >
                  {STRATEGIC_OBJECTIVES.map(oe => (
                    <option key={oe.id} value={oe.id}>{oe.id} - {oe.name.slice(0, 30)}...</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Ação Estratégica AE</label>
                <select
                  value={aeId}
                  onChange={(e) => setAeId(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                >
                  {STRATEGIC_ACTIONS.map(ae => (
                    <option key={ae.id} value={ae.id}>{ae.id} - {ae.name.slice(0, 25)}...</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Status Atual</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as InitiativeStatus)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 font-bold focus:outline-none focus:bg-white focus:border-sky-500"
                >
                  <option value="Pendente">Pendente</option>
                  <option value="Em Andamento">Em Andamento</option>
                  <option value="Concluída">Concluída</option>
                  <option value="Suspensa">Suspensa</option>
                  <option value="Cancelada">Cancelada</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Orçamento R$ Previsto</label>
                <input
                  type="number"
                  step="100"
                  value={budgetPlanned}
                  onChange={(e) => setBudgetPlanned(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Código PGC / PAC</label>
                <input
                  type="text"
                  value={pgcPacCode}
                  onChange={(e) => setPgcPacCode(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Progresso Atual (%)</label>
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={progressPercent}
                  onChange={(e) => setProgressPercent(Number(e.target.value))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Início Previsto</label>
                <div className="flex space-x-1">
                  <select
                    value={startSemester}
                    onChange={(e) => setStartSemester(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                  >
                    <option value="1º sem">1º sem</option>
                    <option value="2º sem">2º sem</option>
                  </select>
                  <input
                    type="number"
                    value={startYear}
                    onChange={(e) => setStartYear(Number(e.target.value))}
                    className="w-20 bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 text-center focus:outline-none focus:bg-white focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Término Previsto</label>
                <div className="flex space-x-1">
                  <select
                    value={endSemester}
                    onChange={(e) => setEndSemester(e.target.value as any)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                  >
                    <option value="1º sem">1º sem</option>
                    <option value="2º sem">2º sem</option>
                  </select>
                  <input
                    type="number"
                    value={endYear}
                    onChange={(e) => setEndYear(Number(e.target.value))}
                    className="w-20 bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 text-center focus:outline-none focus:bg-white focus:border-sky-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 3: Prioritization Calculator */}
          <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2">
              <div>
                <h3 className="font-bold text-slate-900 text-xs flex items-center space-x-1.5">
                  <Calculator className="w-4 h-4 text-sky-600" />
                  <span>3. Classificação dos Critérios de Priorização (6 Critérios PDTI)</span>
                </h3>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-slate-500 font-semibold text-xs">PNC Calculado:</span>
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-black ${tier.badgeBg}`}>
                  {score} pts ({tier.label})
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  1. Determinação Legal (Peso 10)
                </label>
                <select
                  value={criteria.legalRequirement}
                  onChange={(e) => setCriteria({ ...criteria, legalRequirement: Number(e.target.value) as any })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900"
                >
                  <option value={5}>5 Pts (Com prazo no PDTI)</option>
                  <option value={3}>3 Pts (Sem prazo / longo)</option>
                  <option value={1}>1 Pt (Sem determinação)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  2. Alinhamento PEO (Peso 8)
                </label>
                <select
                  value={criteria.peoAlignment}
                  onChange={(e) => setCriteria({ ...criteria, peoAlignment: Number(e.target.value) as any })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900"
                >
                  <option value={5}>5 Pts (Relacionamento Direto)</option>
                  <option value={3}>3 Pts (Relacionamento Indireto)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  3. Abrangência (Peso 6)
                </label>
                <select
                  value={criteria.scope}
                  onChange={(e) => setCriteria({ ...criteria, scope: Number(e.target.value) as any })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900"
                >
                  <option value={5}>5 Pts (Sociedade)</option>
                  <option value={3}>3 Pts (Transversal ACMD)</option>
                  <option value={1}>1 Pt (Uma Secretaria)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  4. Transversalidade (Peso 5)
                </label>
                <select
                  value={criteria.transversality}
                  onChange={(e) => setCriteria({ ...criteria, transversality: Number(e.target.value) as any })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900"
                >
                  <option value={5}>5 Pts (Apenas demandante)</option>
                  <option value={3}>3 Pts (Múltiplas unidades)</option>
                  <option value={1}>1 Pt (Parcerias externas)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  5. Esforço Estimado (Peso 4)
                </label>
                <select
                  value={criteria.effort}
                  onChange={(e) => setCriteria({ ...criteria, effort: Number(e.target.value) as any })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900"
                >
                  <option value={5}>5 Pts (&lt; 6 meses)</option>
                  <option value={3}>3 Pts (6 a 12 meses)</option>
                  <option value={1}>1 Pt (&gt; 12 meses)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  6. Domínio / Mapeamento (Peso 3)
                </label>
                <select
                  value={criteria.domainKnowledge}
                  onChange={(e) => setCriteria({ ...criteria, domainKnowledge: Number(e.target.value) as any })}
                  className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900"
                >
                  <option value={5}>5 Pts (Pleno conhecimento)</option>
                  <option value={3}>3 Pts (Razoável conhecimento)</option>
                  <option value={1}>1 Pt (Estudos futuros)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Form Actions */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-slate-200">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl shadow-2xs transition flex items-center space-x-2 cursor-pointer"
            >
              <Save className="w-4 h-4 text-sky-400" />
              <span>Salvar Iniciativa</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
