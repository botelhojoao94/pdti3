import React from 'react';
import { Initiative, StrategicObjective } from '../types';
import { STRATEGIC_OBJECTIVES } from '../data/initialData';
import { formatCurrencyBRL, getCategoryLabel, getPriorityTier } from '../utils/prioritization';
import { CheckCircle2, Clock, AlertCircle, CircleCheck, BarChart3, ShieldCheck, DollarSign, Award, ChevronRight } from 'lucide-react';

interface StrategicDashboardProps {
  initiatives: Initiative[];
  onSelectInitiative: (initiative: Initiative) => void;
  onNavigateToTab: (tabName: any) => void;
}

export const StrategicDashboard: React.FC<StrategicDashboardProps> = ({
  initiatives,
  onSelectInitiative,
  onNavigateToTab
}) => {
  const total = initiatives.length;
  const completed = initiatives.filter(i => i.status === 'Concluída').length;
  const inProgress = initiatives.filter(i => i.status === 'Em Andamento').length;
  const pending = initiatives.filter(i => i.status === 'Pendente').length;
  const suspended = initiatives.filter(i => i.status === 'Suspensa').length;
  const canceled = initiatives.filter(i => i.status === 'Cancelada').length;

  const totalBudget = initiatives.reduce((sum, i) => sum + (i.budgetPlanned || 0), 0);
  const avgPriority = total > 0 ? Math.round(initiatives.reduce((sum, i) => sum + i.priorityScore, 0) / total) : 0;

  // Categories breakdown
  const categories: Array<{ code: 'NA' | 'NC' | 'ND' | 'NE' | 'NI' | 'NL' | 'NO'; label: string }> = [
    { code: 'NA', label: 'Análise de Dados' },
    { code: 'NC', label: 'Serviços Contínuos e Projetos' },
    { code: 'ND', label: 'Desenvolvimento e Aplicações' },
    { code: 'NE', label: 'Infraestrutura e Equipamentos' },
    { code: 'NI', label: 'Inteligência Artificial' },
    { code: 'NL', label: 'Licenciamento de Software' },
    { code: 'NO', label: 'Outras Necessidades' },
  ];

  // Top 5 Prioritized Initiatives
  const topPrioritized = [...initiatives]
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
        {/* Total Initiatives */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Iniciativas Mapeadas</span>
            <BarChart3 className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-2xl font-bold text-slate-900">{total}</div>
          <p className="text-[11px] text-slate-500 mt-1">
            Média de Pontos: <strong className="text-sky-600">{avgPriority} / 180</strong>
          </p>
        </div>

        {/* Completed */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Concluídas</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-bold text-emerald-600">{completed}</div>
          <p className="text-[11px] text-slate-500 mt-1">
            {total > 0 ? Math.round((completed / total) * 100) : 0}% do inventário
          </p>
        </div>

        {/* In Progress */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Em Andamento</span>
            <Clock className="w-4 h-4 text-sky-500" />
          </div>
          <div className="text-2xl font-bold text-sky-600">{inProgress}</div>
          <p className="text-[11px] text-slate-500 mt-1">
            {total > 0 ? Math.round((inProgress / total) * 100) : 0}% do inventário
          </p>
        </div>

        {/* Pending */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Pendentes</span>
            <AlertCircle className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-bold text-amber-600">{pending}</div>
          <p className="text-[11px] text-slate-500 mt-1">
            Aguardando execução
          </p>
        </div>

        {/* Suspended / Canceled */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Suspensas/Canc.</span>
            <CircleCheck className="w-4 h-4 text-slate-400" />
          </div>
          <div className="text-2xl font-bold text-slate-700">{suspended + canceled}</div>
          <p className="text-[11px] text-slate-500 mt-1">
            {suspended} susp. / {canceled} canc.
          </p>
        </div>

        {/* Total Budget */}
        <div className="bg-white border border-slate-200 rounded-lg p-4 shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Orçamento Previsto</span>
            <DollarSign className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-base font-extrabold text-emerald-700 truncate">
            {formatCurrencyBRL(totalBudget)}
          </div>
          <p className="text-[11px] text-slate-500 mt-1 truncate">
            Anexo III do PDTI MD
          </p>
        </div>
      </div>

      {/* Strategic Objectives (OE-TI) Status */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
              <Award className="w-5 h-5 text-sky-600" />
              <span>Objetivos Estratégicos de TI (OE-TI) e Indicadores PETI</span>
            </h3>
            <p className="text-xs text-slate-500">
              Desempenho por objetivo estratégico e metas de entrega pactuadas.
            </p>
          </div>
          <button
            onClick={() => onNavigateToTab('initiatives')}
            className="text-xs font-semibold text-sky-600 hover:text-sky-800 flex items-center space-x-1"
          >
            <span>Ver Inventário</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {STRATEGIC_OBJECTIVES.map((oe) => {
            const oeInitiatives = initiatives.filter(i => i.oeTiId === oe.id);
            const oeCompleted = oeInitiatives.filter(i => i.status === 'Concluída').length;
            const oeInProgress = oeInitiatives.filter(i => i.status === 'Em Andamento').length;
            const percentComplete = oeInitiatives.length > 0
              ? Math.round((oeCompleted / oeInitiatives.length) * 100)
              : 0;

            return (
              <div
                key={oe.id}
                className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between hover:border-sky-300 transition"
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="px-2 py-0.5 bg-sky-100 text-sky-800 font-bold text-[11px] rounded-md border border-sky-200">
                      {oe.id}
                    </span>
                    <span className="text-xs font-bold text-slate-700">
                      {oeInitiatives.length} {oeInitiatives.length === 1 ? 'iniciativa' : 'iniciativas'}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-slate-900 line-clamp-2 mb-2">
                    {oe.name}
                  </h4>
                  <div className="text-[11px] text-slate-600 bg-white p-2 rounded-lg border border-slate-200 space-y-1 mb-3">
                    <p><strong>Indicador:</strong> {oe.indicator}</p>
                    <p className="text-sky-600"><strong>Meta:</strong> {oe.target}</p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] text-slate-500 mb-1">
                    <span>Progresso de Conclusão</span>
                    <span className="font-bold text-slate-700">{percentComplete}%</span>
                  </div>
                  <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden flex">
                    <div
                      className="bg-emerald-500 h-full transition-all"
                      style={{ width: `${percentComplete}%` }}
                    />
                    <div
                      className="bg-sky-500 h-full transition-all"
                      style={{
                        width: `${oeInitiatives.length > 0 ? Math.round((oeInProgress / oeInitiatives.length) * 100) : 0}%`
                      }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                    <span>{oeCompleted} concluídas</span>
                    <span>{oeInProgress} em andamento</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Two column grid: Top Prioritized & Categories Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 5 Prioritized Initiatives */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <ShieldCheck className="w-5 h-5 text-amber-500" />
                  <span>Iniciativas Prioritárias (Maior Pontuação PNC)</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Ações de maior relevância legal, alinhamento PEO e impacto social/transversal.
                </p>
              </div>
              <button
                onClick={() => onNavigateToTab('initiatives')}
                className="text-xs font-semibold text-sky-600 hover:text-sky-800 flex items-center space-x-1"
              >
                <span>Ver Todas</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              {topPrioritized.map((init) => {
                const tier = getPriorityTier(init.priorityScore);
                return (
                  <div
                    key={init.id}
                    onClick={() => onSelectInitiative(init)}
                    className="p-3 bg-slate-50 hover:bg-sky-50/60 border border-slate-200 rounded-xl transition cursor-pointer flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center space-x-2 mb-1">
                        <span className="font-bold text-xs text-sky-600">{init.id}</span>
                        <span className="text-[10px] px-1.5 py-0.5 bg-slate-200 text-slate-700 rounded font-semibold">
                          {init.category}
                        </span>
                        <span className="text-[10px] text-slate-500 truncate">{init.demandantUnit}</span>
                      </div>
                      <h4 className="text-xs font-bold text-slate-900 truncate">
                        {init.title}
                      </h4>
                    </div>

                    <div className="text-right flex flex-col items-end shrink-0">
                      <div className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${tier.badgeBg}`}>
                        {init.priorityScore} pts
                      </div>
                      <span className="text-[10px] text-slate-500 mt-1">{init.status}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5 text-indigo-500" />
                  <span>Distribuição por Categoria de Necessidade</span>
                </h3>
                <p className="text-xs text-slate-500">
                  Inventário de TI agrupado nos 7 tipos definidos no PDTI MD.
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {categories.map((cat) => {
                const catInitiatives = initiatives.filter(i => i.category === cat.code);
                const count = catInitiatives.length;
                const catBudget = catInitiatives.reduce((sum, i) => sum + (i.budgetPlanned || 0), 0);
                const percentage = total > 0 ? Math.round((count / total) * 100) : 0;

                return (
                  <div key={cat.code} className="p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                    <div className="flex justify-between items-center text-xs mb-1">
                      <div className="flex items-center space-x-2 min-w-0">
                        <span className="font-extrabold text-xs px-1.5 py-0.5 bg-sky-100 text-sky-800 rounded border border-sky-200">
                          {cat.code}
                        </span>
                        <span className="font-bold text-slate-800 truncate">{cat.label}</span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="font-bold text-slate-900">{count} itens</span>
                        <span className="text-slate-400 text-[11px] ml-1">({percentage}%)</span>
                      </div>
                    </div>

                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="bg-indigo-600 h-full rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-slate-500 mt-1">
                      <span>Orçamento estimado:</span>
                      <span className="font-semibold text-slate-700">{formatCurrencyBRL(catBudget)}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
