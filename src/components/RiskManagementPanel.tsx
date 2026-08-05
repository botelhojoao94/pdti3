import React, { useState } from 'react';
import { RiskItem, Initiative } from '../types';
import { ShieldAlert, Plus, AlertTriangle, ShieldCheck, FileText, ChevronRight } from 'lucide-react';

interface RiskManagementPanelProps {
  risks: RiskItem[];
  initiatives: Initiative[];
  onAddRisk: (newRisk: RiskItem) => void;
  onSelectInitiative: (initiative: Initiative) => void;
}

export const RiskManagementPanel: React.FC<RiskManagementPanelProps> = ({
  risks,
  initiatives,
  onAddRisk,
  onSelectInitiative
}) => {
  const [showForm, setShowShowForm] = useState(false);
  const [riskName, setRiskName] = useState('');
  const [consequences, setConsequences] = useState('');
  const [probability, setProbability] = useState<'Baixo' | 'Médio' | 'Alto'>('Médio');
  const [impact, setImpact] = useState<'Baixo' | 'Médio' | 'Alto'>('Alto');
  const [mitigationStrategy, setMitigationStrategy] = useState('');
  const [contingencyPlan, setContingencyPlan] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!riskName.trim()) return;

    const newRisk: RiskItem = {
      id: `R0${risks.length + 1}`,
      riskName,
      consequences,
      probability,
      impact,
      mitigationStrategy,
      contingencyPlan,
    };

    onAddRisk(newRisk);
    setRiskName('');
    setConsequences('');
    setMitigationStrategy('');
    setContingencyPlan('');
    setShowShowForm(false);
  };

  // Matrix 3x3 helper
  const getMatrixRisks = (prob: 'Baixo' | 'Médio' | 'Alto', imp: 'Baixo' | 'Médio' | 'Alto') => {
    return risks.filter(r => r.probability === prob && r.impact === imp);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-900 shadow-2xs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-red-700 uppercase tracking-wider mb-1">
              <ShieldAlert className="w-4 h-4 text-red-600" />
              <span>Plano de Gestão de Riscos de TI (Item 11 do PDTI)</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Matriz de Riscos & Contingência
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Mapeamento de eventos que podem comprometer a execução total ou parcial do PDTI 2024-2027, com estratégias de mitigação e planos de contingência do Ministério da Defesa.
            </p>
          </div>

          <button
            onClick={() => setShowShowForm(!showForm)}
            className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-semibold rounded-md text-xs transition flex items-center space-x-1.5 cursor-pointer shadow-2xs"
          >
            <Plus className="w-4 h-4 text-sky-400" />
            <span>{showForm ? 'Fechar Formulário' : 'Novo Risco'}</span>
          </button>
        </div>
      </div>

      {/* Form Add Risk */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
            Cadastrar Novo Evento de Risco
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Nome do Risco *</label>
              <input
                type="text"
                required
                placeholder="Ex: Falta de fornecedores para licitação satelital"
                value={riskName}
                onChange={(e) => setRiskName(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Probabilidade</label>
                <select
                  value={probability}
                  onChange={(e) => setProbability(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                >
                  <option value="Baixo">Baixo (&lt; 20%)</option>
                  <option value="Médio">Médio (20% - 60%)</option>
                  <option value="Alto">Alto (&gt; 60%)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Impacto</label>
                <select
                  value={impact}
                  onChange={(e) => setImpact(e.target.value as any)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
                >
                  <option value="Baixo">Baixo</option>
                  <option value="Médio">Médio</option>
                  <option value="Alto">Alto</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Consequências</label>
              <textarea
                rows={2}
                placeholder="Impacto em prazos, custos ou continuidade dos sistemas..."
                value={consequences}
                onChange={(e) => setConsequences(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Estratégia de Mitigação</label>
              <textarea
                rows={2}
                placeholder="Ações preventivas para reduzir a probabilidade..."
                value={mitigationStrategy}
                onChange={(e) => setMitigationStrategy(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block font-semibold text-slate-700 mb-1">Plano de Contingência</label>
              <input
                type="text"
                placeholder="Ação corretiva em caso de ocorrência do risco..."
                value={contingencyPlan}
                onChange={(e) => setContingencyPlan(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-2">
            <button
              type="button"
              onClick={() => setShowShowForm(false)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition cursor-pointer"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 bg-red-600 hover:bg-red-500 text-white rounded-lg text-xs font-bold transition shadow-2xs cursor-pointer"
            >
              Salvar Evento de Risco
            </button>
          </div>
        </form>
      )}

      {/* Visual Heatmap Matrix 3x3 */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
        <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
          <AlertTriangle className="w-4 h-4 text-amber-500" />
          <span>Matriz de Dispersão Probabilidade x Impacto (3x3)</span>
        </h3>

        <div className="overflow-x-auto">
          <div className="min-w-[500px] grid grid-cols-4 gap-2 text-xs text-center font-bold">
            {/* Header row */}
            <div className="p-2 text-slate-400 font-semibold text-left">Impacto \ Probabil.</div>
            <div className="p-2 bg-slate-100 rounded-lg text-slate-700">Baixo (&lt;20%)</div>
            <div className="p-2 bg-slate-100 rounded-lg text-slate-700">Médio (20-60%)</div>
            <div className="p-2 bg-slate-100 rounded-lg text-slate-700">Alto (&gt;60%)</div>

            {/* Impact: Alto */}
            <div className="p-2 bg-slate-100 rounded-lg text-slate-700 flex items-center justify-center">Impacto Alto</div>
            <div className="p-2 bg-amber-100/70 rounded-lg text-amber-900 min-h-[60px] text-left border border-amber-300/50">
              {getMatrixRisks('Baixo', 'Alto').map(r => (
                <span key={r.id} className="inline-block px-1.5 py-0.5 bg-white text-amber-800 rounded font-extrabold mr-1 mb-1 border border-amber-300">
                  {r.id}: {r.riskName.slice(0, 18)}...
                </span>
              ))}
            </div>
            <div className="p-2 bg-red-100/80 rounded-lg text-red-900 min-h-[60px] text-left border border-red-300/60">
              {getMatrixRisks('Médio', 'Alto').map(r => (
                <span key={r.id} className="inline-block px-1.5 py-0.5 bg-white text-red-800 rounded font-extrabold mr-1 mb-1 border border-red-300">
                  {r.id}: {r.riskName.slice(0, 18)}...
                </span>
              ))}
            </div>
            <div className="p-2 bg-red-200 rounded-lg text-red-950 min-h-[60px] text-left border border-red-400">
              {getMatrixRisks('Alto', 'Alto').map(r => (
                <span key={r.id} className="inline-block px-1.5 py-0.5 bg-white text-red-900 rounded font-extrabold mr-1 mb-1 border border-red-500 shadow-2xs">
                  {r.id}: {r.riskName.slice(0, 18)}...
                </span>
              ))}
            </div>

            {/* Impact: Médio */}
            <div className="p-2 bg-slate-100 rounded-lg text-slate-700 flex items-center justify-center">Impacto Médio</div>
            <div className="p-2 bg-emerald-100/70 rounded-lg text-emerald-900 min-h-[60px] text-left border border-emerald-300/50">
              {getMatrixRisks('Baixo', 'Médio').map(r => (
                <span key={r.id} className="inline-block px-1.5 py-0.5 bg-white text-emerald-800 rounded font-extrabold mr-1 mb-1 border border-emerald-300">
                  {r.id}
                </span>
              ))}
            </div>
            <div className="p-2 bg-amber-100/70 rounded-lg text-amber-900 min-h-[60px] text-left border border-amber-300/50">
              {getMatrixRisks('Médio', 'Médio').map(r => (
                <span key={r.id} className="inline-block px-1.5 py-0.5 bg-white text-amber-800 rounded font-extrabold mr-1 mb-1 border border-amber-300">
                  {r.id}: {r.riskName.slice(0, 18)}...
                </span>
              ))}
            </div>
            <div className="p-2 bg-red-100/80 rounded-lg text-red-900 min-h-[60px] text-left border border-red-300/60">
              {getMatrixRisks('Alto', 'Médio').map(r => (
                <span key={r.id} className="inline-block px-1.5 py-0.5 bg-white text-red-800 rounded font-extrabold mr-1 mb-1 border border-red-300">
                  {r.id}: {r.riskName.slice(0, 18)}...
                </span>
              ))}
            </div>

            {/* Impact: Baixo */}
            <div className="p-2 bg-slate-100 rounded-lg text-slate-700 flex items-center justify-center">Impacto Baixo</div>
            <div className="p-2 bg-emerald-100/70 rounded-lg text-emerald-900 min-h-[60px] text-left border border-emerald-300/50">
              {getMatrixRisks('Baixo', 'Baixo').map(r => (
                <span key={r.id} className="inline-block px-1.5 py-0.5 bg-white text-emerald-800 rounded font-extrabold mr-1 mb-1 border border-emerald-300">
                  {r.id}
                </span>
              ))}
            </div>
            <div className="p-2 bg-emerald-100/70 rounded-lg text-emerald-900 min-h-[60px] text-left border border-emerald-300/50">
              {getMatrixRisks('Médio', 'Baixo').map(r => (
                <span key={r.id} className="inline-block px-1.5 py-0.5 bg-white text-emerald-800 rounded font-extrabold mr-1 mb-1 border border-emerald-300">
                  {r.id}
                </span>
              ))}
            </div>
            <div className="p-2 bg-amber-100/70 rounded-lg text-amber-900 min-h-[60px] text-left border border-amber-300/50">
              {getMatrixRisks('Alto', 'Baixo').map(r => (
                <span key={r.id} className="inline-block px-1.5 py-0.5 bg-white text-amber-800 rounded font-extrabold mr-1 mb-1 border border-amber-300">
                  {r.id}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Risks Table Detailed */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
          <FileText className="w-4 h-4 text-sky-600" />
          <span>Tabela Detalhada de Riscos, Mitigação e Contingência</span>
        </h3>

        <div className="space-y-4">
          {risks.map((risk) => (
            <div
              key={risk.id}
              className="p-4 bg-slate-50/70 rounded-xl border border-slate-200 space-y-3"
            >
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 border-b border-slate-200/80 pb-2">
                <div className="flex items-center space-x-2">
                  <span className="font-black text-xs text-red-600 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                    {risk.id}
                  </span>
                  <h4 className="text-xs font-bold text-slate-900">
                    {risk.riskName}
                  </h4>
                </div>
                <div className="flex items-center space-x-2 text-[11px]">
                  <span className="px-2 py-0.5 rounded font-bold bg-amber-100 text-amber-800 border border-amber-300">
                    Probabilidade: {risk.probability}
                  </span>
                  <span className="px-2 py-0.5 rounded font-bold bg-red-100 text-red-800 border border-red-300">
                    Impacto: {risk.impact}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
                  <span className="font-bold text-slate-700 block mb-0.5">Consequências:</span>
                  <p className="text-slate-600">{risk.consequences}</p>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
                  <span className="font-bold text-sky-700 block mb-0.5">Estratégia de Mitigação:</span>
                  <p className="text-slate-600">{risk.mitigationStrategy}</p>
                </div>

                <div className="bg-white p-2.5 rounded-lg border border-slate-200/80">
                  <span className="font-bold text-emerald-700 block mb-0.5">Plano de Contingência:</span>
                  <p className="text-slate-600">{risk.contingencyPlan}</p>
                </div>
              </div>

              {risk.affectedInitiatives && risk.affectedInitiatives.length > 0 && (
                <div className="pt-2 border-t border-slate-200/60 flex items-center space-x-2 text-[11px]">
                  <span className="font-bold text-slate-500">Iniciativas Afetadas:</span>
                  <div className="flex flex-wrap gap-1">
                    {risk.affectedInitiatives.map(id => {
                      const found = initiatives.find(i => i.id === id);
                      return (
                        <button
                          key={id}
                          onClick={() => found && onSelectInitiative(found)}
                          className="px-2 py-0.5 bg-sky-50 text-sky-700 rounded text-[10px] font-bold border border-sky-200 hover:underline cursor-pointer"
                        >
                          {id} {found ? `(${found.title.slice(0, 15)}...)` : ''}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
