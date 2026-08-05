import React, { useState } from 'react';
import { Initiative } from '../types';
import { formatCurrencyBRL, getCategoryLabel } from '../utils/prioritization';
import { CircleDollarSign, Building2, FileSpreadsheet, PieChart, CheckCircle2 } from 'lucide-react';

interface BudgetsPanelProps {
  initiatives: Initiative[];
  onSelectInitiative: (initiative: Initiative) => void;
}

export const BudgetsPanel: React.FC<BudgetsPanelProps> = ({ initiatives, onSelectInitiative }) => {
  const [selectedUnit, setSelectedUnit] = useState<string>('ALL');

  const budgetInitiatives = initiatives.filter(i => (i.budgetPlanned || 0) > 0);
  const totalBudget = initiatives.reduce((sum, i) => sum + (i.budgetPlanned || 0), 0);

  // Filtered by unit
  const filtered = selectedUnit === 'ALL'
    ? budgetInitiatives
    : budgetInitiatives.filter(i => i.demandantUnit === selectedUnit);

  const filteredTotal = filtered.reduce((sum, i) => sum + (i.budgetPlanned || 0), 0);

  // Group by demandant unit for chart/summary
  const unitsMap: { [unit: string]: number } = {};
  initiatives.forEach(i => {
    if (i.budgetPlanned && i.budgetPlanned > 0) {
      unitsMap[i.demandantUnit] = (unitsMap[i.demandantUnit] || 0) + i.budgetPlanned;
    }
  });

  const uniqueUnits = Object.keys(unitsMap).sort();

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-900 shadow-2xs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-700 uppercase tracking-wider mb-1">
              <CircleDollarSign className="w-4 h-4 text-emerald-600" />
              <span>Anexo III do PDTI 2024-2027</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Plano Orçamentário de TI
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Estimativa de recursos financeiros alocados para o atendimento do Inventário de Necessidades do Ministério da Defesa, em consonância com o Portal de Compras do Governo Federal (PGC/PAC).
            </p>
          </div>

          <div className="bg-emerald-50/80 p-4 rounded-lg border border-emerald-200 text-right min-w-[200px]">
            <span className="text-[11px] font-bold text-emerald-800 block uppercase tracking-wider">Orçamento Geral Previsto</span>
            <div className="text-2xl font-black text-emerald-700 my-1">{formatCurrencyBRL(totalBudget)}</div>
            <span className="text-[10px] text-emerald-600 font-medium">
              {budgetInitiatives.length} iniciativas orçadas
            </span>
          </div>
        </div>
      </div>

      {/* Filter and Demandant Units Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Units Summary */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
          <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
            <Building2 className="w-4 h-4 text-emerald-600" />
            <span>Distribuição por Unidade Demandante</span>
          </h3>

          <div className="space-y-2">
            <button
              onClick={() => setSelectedUnit('ALL')}
              className={`w-full p-2.5 rounded-lg border text-left text-xs transition flex justify-between items-center cursor-pointer ${
                selectedUnit === 'ALL'
                  ? 'border-emerald-600 bg-emerald-50 font-bold text-emerald-900'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
              }`}
            >
              <span>Todas as Unidades</span>
              <span className="font-extrabold">{formatCurrencyBRL(totalBudget)}</span>
            </button>

            {uniqueUnits.map((unit) => {
              const amount = unitsMap[unit];
              const isSelected = selectedUnit === unit;
              return (
                <button
                  key={unit}
                  onClick={() => setSelectedUnit(unit)}
                  className={`w-full p-2.5 rounded-lg border text-left text-xs transition flex justify-between items-center cursor-pointer ${
                    isSelected
                      ? 'border-emerald-600 bg-emerald-50 font-bold text-emerald-900'
                      : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="truncate pr-2">{unit}</span>
                  <span className="font-extrabold text-emerald-700 shrink-0">
                    {formatCurrencyBRL(amount)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Allocation Table */}
        <div className="lg:col-span-2 bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center space-x-2">
                <FileSpreadsheet className="w-4 h-4 text-sky-600" />
                <span>Detalhamento dos Recursos ({filtered.length} itens)</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Filtro selecionado: <strong>{selectedUnit === 'ALL' ? 'Todas as Unidades' : selectedUnit}</strong> &bull; Total: <strong>{formatCurrencyBRL(filteredTotal)}</strong>
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-2.5 w-16">ID</th>
                  <th className="p-2.5 min-w-[200px]">Iniciativa / Projeto</th>
                  <th className="p-2.5">OE-TI / Ação</th>
                  <th className="p-2.5">Demandante</th>
                  <th className="p-2.5">PGC / PAC</th>
                  <th className="p-2.5 text-right font-extrabold">Previsão R$</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-800">
                {filtered.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => onSelectInitiative(item)}
                    className="hover:bg-slate-50 transition cursor-pointer"
                  >
                    <td className="p-2.5 font-extrabold text-sky-600">
                      {item.id}
                    </td>
                    <td className="p-2.5">
                      <div className="font-bold text-slate-900">
                        {item.title}
                      </div>
                      <span className="text-[10px] text-slate-500">
                        {item.category} - {getCategoryLabel(item.category)}
                      </span>
                    </td>
                    <td className="p-2.5 text-[11px]">
                      <span className="font-semibold text-slate-700">
                        {item.oeTiId}
                      </span>
                      <br />
                      <span className="text-[10px] text-slate-400">{item.aeId}</span>
                    </td>
                    <td className="p-2.5 text-[11px] font-medium">
                      {item.demandantUnit}
                    </td>
                    <td className="p-2.5 text-[11px]">
                      <span className="px-2 py-0.5 bg-slate-100 text-slate-700 rounded font-semibold border border-slate-200">
                        {item.pgcPacCode || 'N/L'}
                      </span>
                    </td>
                    <td className="p-2.5 text-right font-extrabold text-emerald-700">
                      {formatCurrencyBRL(item.budgetPlanned)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
