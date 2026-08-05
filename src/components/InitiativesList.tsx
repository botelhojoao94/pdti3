import React, { useState } from 'react';
import { Initiative, InitiativeCategory, InitiativeStatus } from '../types';
import { getPriorityTier, getCategoryLabel, formatCurrencyBRL } from '../utils/prioritization';
import { Search, Filter, Plus, Edit2, Eye, LayoutGrid, Table as TableIcon, ArrowUpDown, Clock, CheckCircle2, AlertCircle, AlertTriangle } from 'lucide-react';

interface InitiativesListProps {
  initiatives: Initiative[];
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onSelectInitiative: (initiative: Initiative) => void;
  onEditInitiative: (initiative: Initiative) => void;
  onOpenNewModal: () => void;
  onUpdateStatus: (id: string, newStatus: InitiativeStatus) => void;
}

export const InitiativesList: React.FC<InitiativesListProps> = ({
  initiatives,
  searchTerm,
  onSearchChange,
  onSelectInitiative,
  onEditInitiative,
  onOpenNewModal,
  onUpdateStatus,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedPriorityTier, setSelectedPriorityTier] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'score' | 'id' | 'title' | 'budget' | 'progress'>('score');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');

  // Filter logic
  const filtered = initiatives.filter((init) => {
    const matchesSearch =
      init.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      init.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      init.problem.toLowerCase().includes(searchTerm.toLowerCase()) ||
      init.demandantUnit.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategory = selectedCategory === 'ALL' || init.category === selectedCategory;
    const matchesStatus = selectedStatus === 'ALL' || init.status === selectedStatus;

    let matchesPriority = true;
    if (selectedPriorityTier === 'CRITICA') matchesPriority = init.priorityScore >= 140;
    else if (selectedPriorityTier === 'ALTA') matchesPriority = init.priorityScore >= 115 && init.priorityScore < 140;
    else if (selectedPriorityTier === 'MEDIA') matchesPriority = init.priorityScore >= 90 && init.priorityScore < 115;
    else if (selectedPriorityTier === 'BAIXA') matchesPriority = init.priorityScore < 90;

    return matchesSearch && matchesCategory && matchesStatus && matchesPriority;
  });

  // Sort logic
  const sorted = [...filtered].sort((a, b) => {
    let factor = sortOrder === 'asc' ? 1 : -1;
    if (sortBy === 'score') return (a.priorityScore - b.priorityScore) * factor;
    if (sortBy === 'id') return a.id.localeCompare(b.id) * factor;
    if (sortBy === 'title') return a.title.localeCompare(b.title) * factor;
    if (sortBy === 'budget') return ((a.budgetPlanned || 0) - (b.budgetPlanned || 0)) * factor;
    if (sortBy === 'progress') return (a.progressPercent - b.progressPercent) * factor;
    return 0;
  });

  const categories = [
    { code: 'ALL', label: 'Todas as Categorias' },
    { code: 'NA', label: 'NA - Análise de Dados' },
    { code: 'NC', label: 'NC - Serviços Contínuos' },
    { code: 'ND', label: 'ND - Desenvolvimento e Aplicações' },
    { code: 'NE', label: 'NE - Infraestrutura e Equipamentos' },
    { code: 'NI', label: 'NI - Inteligência Artificial' },
    { code: 'NL', label: 'NL - Licenciamento de Software' },
    { code: 'NO', label: 'NO - Outras Necessidades' },
  ];

  const statuses = [
    { code: 'ALL', label: 'Todos os Status' },
    { code: 'Pendente', label: 'Pendente' },
    { code: 'Em Andamento', label: 'Em Andamento' },
    { code: 'Concluída', label: 'Concluída' },
    { code: 'Suspensa', label: 'Suspensa' },
    { code: 'Cancelada', label: 'Cancelada' },
  ];

  const priorityTiers = [
    { code: 'ALL', label: 'Todas as Faixas de Prioridade' },
    { code: 'CRITICA', label: 'Crítica / Muito Alta (140 - 180)' },
    { code: 'ALTA', label: 'Alta Prioridade (115 - 139)' },
    { code: 'MEDIA', label: 'Média Prioridade (90 - 114)' },
    { code: 'BAIXA', label: 'Baixa Prioridade (36 - 89)' },
  ];

  const getStatusBadge = (status: InitiativeStatus) => {
    switch (status) {
      case 'Concluída':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800">
            <CheckCircle2 className="w-3 h-3" />
            <span>Concluída</span>
          </span>
        );
      case 'Em Andamento':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-sky-100 text-sky-800 dark:bg-sky-950/80 dark:text-sky-300 border border-sky-200 dark:border-sky-800">
            <Clock className="w-3 h-3 animate-spin" />
            <span>Em Andamento</span>
          </span>
        );
      case 'Pendente':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-950/80 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
            <AlertCircle className="w-3 h-3" />
            <span>Pendente</span>
          </span>
        );
      case 'Suspensa':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border border-slate-300 dark:border-slate-700">
            <AlertTriangle className="w-3 h-3" />
            <span>Suspensa</span>
          </span>
        );
      case 'Cancelada':
        return (
          <span className="inline-flex items-center space-x-1 px-2.5 py-0.5 rounded-md text-[11px] font-semibold bg-red-100 text-red-800 dark:bg-red-950/80 dark:text-red-300 border border-red-200 dark:border-red-800">
            <span>Cancelada</span>
          </span>
        );
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Filter Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs space-y-3">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-slate-800" />
            <h2 className="text-sm font-bold text-slate-900">
              Inventário de Necessidades do PDTI ({sorted.length} de {initiatives.length})
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Toggle View Mode */}
            <div className="bg-slate-100 p-0.5 rounded-md flex space-x-1 border border-slate-200">
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded text-xs font-semibold flex items-center space-x-1 transition cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <TableIcon className="w-3.5 h-3.5" />
                <span>Tabela</span>
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`p-1.5 rounded text-xs font-semibold flex items-center space-x-1 transition cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-white text-slate-900 shadow-2xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Cards</span>
              </button>
            </div>

            {/* Create Button */}
            <button
              onClick={onOpenNewModal}
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold transition flex items-center space-x-1 cursor-pointer shadow-2xs"
            >
              <Plus className="w-3.5 h-3.5 text-sky-400" />
              <span>Cadastrar Iniciativa</span>
            </button>
          </div>
        </div>

        {/* Filters Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 pt-2 border-t border-slate-100 text-xs">
          {/* Category Filter */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
              Categoria
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md p-1.5 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
            >
              {categories.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
              Status de Execução
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md p-1.5 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
            >
              {statuses.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {/* Priority Tier Filter */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
              Pontuação de Prioridade
            </label>
            <select
              value={selectedPriorityTier}
              onChange={(e) => setSelectedPriorityTier(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-md p-1.5 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
            >
              {priorityTiers.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.label}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div>
            <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-0.5">
              Ordenar por
            </label>
            <div className="flex space-x-1">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="w-full bg-slate-50 border border-slate-200 rounded-md p-1.5 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
              >
                <option value="score">Pontuação PNC</option>
                <option value="id">Código ID</option>
                <option value="title">Título</option>
                <option value="budget">Orçamento R$</option>
                <option value="progress">Progresso %</option>
              </select>
              <button
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-2 py-1 bg-slate-100 border border-slate-200 rounded-md text-slate-600 hover:bg-slate-200 transition"
                title="Inverter ordem"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Table / Grid Content */}
      {sorted.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-12 text-center text-slate-500 space-y-2">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-sm font-bold text-slate-800">
            Nenhuma iniciativa encontrada
          </h3>
          <p className="text-xs">
            Tente ajustar os termos de busca ou remover os filtros aplicados.
          </p>
        </div>
      ) : viewMode === 'table' ? (
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                <tr>
                  <th className="p-3 w-16">ID</th>
                  <th className="p-3 min-w-[220px]">Iniciativa / Problema</th>
                  <th className="p-3 w-32">Tipo / Categoria</th>
                  <th className="p-3 min-w-[140px]">Unidade Demandante</th>
                  <th className="p-3 w-28 text-center">Prioridade</th>
                  <th className="p-3 w-28">Previsão</th>
                  <th className="p-3 w-32">Status</th>
                  <th className="p-3 w-28">Progresso</th>
                  <th className="p-3 w-24 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-800">
                {sorted.map((init) => {
                  const tier = getPriorityTier(init.priorityScore);
                  return (
                    <tr
                      key={init.id}
                      className="hover:bg-slate-50/80 transition group"
                    >
                      <td className="p-3 font-extrabold text-sky-600">
                        {init.id}
                      </td>
                      <td className="p-3">
                        <div className="font-bold text-slate-900 group-hover:text-sky-600 transition">
                          {init.title}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                          {init.problem}
                        </p>
                      </td>
                      <td className="p-3">
                        <span className="font-semibold px-2 py-0.5 bg-slate-100 text-slate-800 rounded border border-slate-200 text-[10px]">
                          {init.category} - {getCategoryLabel(init.category).slice(0, 15)}...
                        </span>
                      </td>
                      <td className="p-3 text-[11px] font-medium text-slate-700">
                        {init.demandantUnit}
                      </td>
                      <td className="p-3 text-center">
                        <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-extrabold ${tier.badgeBg}`}>
                          {init.priorityScore} pts
                        </span>
                      </td>
                      <td className="p-3 text-[11px] text-slate-600 whitespace-nowrap">
                        {init.startSemester} {init.startYear} <br />
                        <span className="text-[10px] text-slate-400">Até {init.endSemester} {init.endYear}</span>
                      </td>
                      <td className="p-3">{getStatusBadge(init.status)}</td>
                      <td className="p-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              className="bg-sky-600 h-full rounded-full"
                              style={{ width: `${init.progressPercent}%` }}
                            />
                          </div>
                          <span className="text-[11px] font-bold text-slate-700">
                            {init.progressPercent}%
                          </span>
                        </div>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        <button
                          onClick={() => onSelectInitiative(init)}
                          title="Ver Detalhes"
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => onEditInitiative(init)}
                          title="Editar Iniciativa"
                          className="p-1.5 bg-sky-50 hover:bg-sky-100 text-sky-700 rounded-md transition cursor-pointer"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* Cards View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {sorted.map((init) => {
            const tier = getPriorityTier(init.priorityScore);
            return (
              <div
                key={init.id}
                className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs hover:shadow-xs transition flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-sm text-sky-600">
                        {init.id}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-100 text-slate-700 rounded border border-slate-200">
                        {init.category}
                      </span>
                    </div>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${tier.badgeBg}`}>
                      {init.priorityScore} pts
                    </span>
                  </div>

                  <h3
                    onClick={() => onSelectInitiative(init)}
                    className="text-sm font-bold text-slate-900 cursor-pointer hover:text-sky-600 transition mb-1"
                  >
                    {init.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                    {init.problem}
                  </p>

                  <div className="bg-slate-50 p-2 rounded-lg text-[11px] space-y-1 mb-3 text-slate-700 border border-slate-200/60">
                    <p><strong>Demandante:</strong> {init.demandantUnit}</p>
                    <p><strong>Alinhamento:</strong> {init.oeTiId} &bull; {init.aeId}</p>
                    <p><strong>Orçamento:</strong> {formatCurrencyBRL(init.budgetPlanned)}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>{getStatusBadge(init.status)}</div>
                    <span className="text-[11px] font-bold text-slate-600">
                      Progresso: {init.progressPercent}%
                    </span>
                  </div>

                  <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      className="bg-sky-600 h-full rounded-full transition-all"
                      style={{ width: `${init.progressPercent}%` }}
                    />
                  </div>

                  <div className="flex justify-between items-center pt-1">
                    <span className="text-[10px] text-slate-400">
                      {init.startSemester} {init.startYear} - {init.endSemester} {init.endYear}
                    </span>
                    <div className="flex space-x-1">
                      <button
                        onClick={() => onSelectInitiative(init)}
                        className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded text-xs font-semibold transition cursor-pointer"
                      >
                        Detalhes
                      </button>
                      <button
                        onClick={() => onEditInitiative(init)}
                        className="px-2 py-1 bg-sky-50 hover:bg-sky-100 text-sky-700 rounded text-xs font-semibold transition cursor-pointer"
                      >
                        Editar
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
