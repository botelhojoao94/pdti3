import React, { useState } from 'react';
import { Initiative, InitiativeStatus, StatusHistoryLog } from '../types';
import { getPriorityTier, getCategoryLabel, formatCurrencyBRL } from '../utils/prioritization';
import { X, Clock, CheckCircle2, AlertCircle, Edit2, Send, History, DollarSign, Calendar, Building, Award, Shield } from 'lucide-react';

interface InitiativeDetailDrawerProps {
  initiative: Initiative | null;
  onClose: () => void;
  onEdit: (initiative: Initiative) => void;
  onAddHistoryLog: (initiativeId: string, log: StatusHistoryLog, newStatus?: InitiativeStatus, newProgress?: number) => void;
}

export const InitiativeDetailDrawer: React.FC<InitiativeDetailDrawerProps> = ({
  initiative,
  onClose,
  onEdit,
  onAddHistoryLog
}) => {
  const [logNote, setLogNote] = useState('');
  const [newStatus, setNewStatus] = useState<InitiativeStatus>('Em Andamento');
  const [newProgress, setNewProgress] = useState<number>(50);

  if (!initiative) return null;

  const tier = getPriorityTier(initiative.priorityScore);

  const handleAddLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!logNote.trim()) return;

    const newLog: StatusHistoryLog = {
      id: `log-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      author: initiative.demandantUnit || 'DETIC',
      note: logNote,
      statusFrom: initiative.status,
      statusTo: newStatus,
      progressPercent: newProgress
    };

    onAddHistoryLog(initiative.id, newLog, newStatus, newProgress);
    setLogNote('');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
      <div className="bg-white w-full max-w-2xl h-full shadow-2xl overflow-y-auto border-l border-slate-200 flex flex-col justify-between">
        {/* Top Header */}
        <div>
          <div className="bg-white text-slate-900 p-6 sticky top-0 z-10 border-b border-slate-200 flex justify-between items-start shadow-2xs">
            <div className="space-y-1 pr-4">
              <div className="flex items-center space-x-2">
                <span className="font-extrabold text-sky-600 text-sm">{initiative.id}</span>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700 border border-slate-200">
                  {initiative.category} - {getCategoryLabel(initiative.category)}
                </span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${tier.badgeBg}`}>
                  {initiative.priorityScore} pts ({tier.label})
                </span>
              </div>
              <h2 className="text-lg font-bold text-slate-900">{initiative.title}</h2>
              <p className="text-xs text-slate-500 font-medium">
                Unidade Demandante: <strong className="text-slate-800">{initiative.demandantUnit}</strong>
              </p>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body Content */}
          <div className="p-6 space-y-6 text-xs text-slate-800">
            {/* Action Bar */}
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="flex items-center space-x-2">
                <span className="font-bold text-slate-500">Status Atual:</span>
                <span className="font-extrabold text-sm text-sky-600">{initiative.status}</span>
                <span className="text-slate-400 text-[11px]">({initiative.progressPercent}% concluído)</span>
              </div>

              <button
                onClick={() => {
                  onEdit(initiative);
                  onClose();
                }}
                className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white font-bold rounded-lg transition flex items-center space-x-1.5 cursor-pointer shadow-2xs"
              >
                <Edit2 className="w-3.5 h-3.5" />
                <span>Editar Dados</span>
              </button>
            </div>

            {/* Problem Statement */}
            <div className="space-y-1.5 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <span className="font-bold text-slate-900 text-xs uppercase tracking-wider block">
                Problema a ser Resolvido / Justificativa
              </span>
              <p className="text-slate-600 leading-relaxed">
                {initiative.problem}
              </p>
            </div>

            {/* Strategic Details Grid */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Objetivo Estratégico</span>
                <div className="font-bold text-sky-600 flex items-center space-x-1">
                  <Award className="w-3.5 h-3.5" />
                  <span>{initiative.oeTiId}</span>
                </div>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Ação Estratégica</span>
                <div className="font-bold text-indigo-600 flex items-center space-x-1">
                  <Shield className="w-3.5 h-3.5" />
                  <span>{initiative.aeId}</span>
                </div>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Orçamento R$ Previsto</span>
                <div className="font-extrabold text-emerald-700 flex items-center space-x-1">
                  <DollarSign className="w-3.5 h-3.5" />
                  <span>{formatCurrencyBRL(initiative.budgetPlanned)}</span>
                </div>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Código PGC / PAC</span>
                <div className="font-bold text-slate-800">
                  {initiative.pgcPacCode || 'N/L'}
                </div>
              </div>

              <div className="p-3 bg-white rounded-xl border border-slate-200 space-y-1 col-span-2 shadow-2xs">
                <span className="text-[10px] font-bold text-slate-400 uppercase block">Vigência & Período Estimado</span>
                <div className="font-bold text-slate-800 flex items-center space-x-2">
                  <Calendar className="w-4 h-4 text-sky-600" />
                  <span>
                    Início: {initiative.startSemester} {initiative.startYear} &bull; Término previsto: {initiative.endSemester} {initiative.endYear}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Status Log Update Form */}
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3">
              <h3 className="font-bold text-slate-900 text-xs flex items-center space-x-1.5">
                <History className="w-4 h-4 text-sky-600" />
                <span>Registrar Atualização de Acompanhamento</span>
              </h3>

              <form onSubmit={handleAddLog} className="space-y-3">
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[10px] font-semibold mb-1 text-slate-700">Novo Status</label>
                    <select
                      value={newStatus}
                      onChange={(e) => setNewStatus(e.target.value as InitiativeStatus)}
                      className="w-full bg-white border border-slate-200 rounded-lg p-1.5 text-slate-900"
                    >
                      <option value="Em Andamento">Em Andamento</option>
                      <option value="Concluída">Concluída</option>
                      <option value="Pendente">Pendente</option>
                      <option value="Suspensa">Suspensa</option>
                      <option value="Cancelada">Cancelada</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[10px] font-semibold mb-1 text-slate-700">Novo Progresso: {newProgress}%</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={newProgress}
                      onChange={(e) => setNewProgress(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold mb-1 text-slate-700">Nota de Acompanhamento *</label>
                  <input
                    type="text"
                    required
                    placeholder="Ex: Homologação concluída e termo de recebimento emitido."
                    value={logNote}
                    onChange={(e) => setLogNote(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-lg p-2 text-slate-900"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition flex items-center justify-center space-x-1.5 shadow-2xs cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-sky-400" />
                  <span>Adicionar Registro ao Histórico</span>
                </button>
              </form>
            </div>

            {/* History Logs Timeline */}
            <div className="space-y-3">
              <h3 className="font-bold text-slate-900 text-xs">
                Histórico de Evolução & Marcos ({initiative.historyLogs?.length || 0})
              </h3>

              <div className="space-y-2 border-l-2 border-slate-200 pl-4 ml-1">
                {(initiative.historyLogs || []).map((log) => (
                  <div key={log.id} className="relative space-y-1 bg-slate-50 p-3 rounded-xl border border-slate-200">
                    <span className="absolute -left-[21px] top-3.5 w-2.5 h-2.5 rounded-full bg-sky-600 border-2 border-white"></span>
                    <div className="flex justify-between items-center text-[10px] text-slate-500">
                      <span className="font-bold text-slate-700">{log.author}</span>
                      <span>{log.date}</span>
                    </div>
                    <p className="text-slate-800 font-medium">{log.note}</p>
                    {log.statusTo && (
                      <div className="text-[10px] font-bold text-sky-600">
                        Status &bull; {log.statusTo} ({log.progressPercent || 0}%)
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Close Button */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold rounded-xl transition cursor-pointer"
          >
            Fechar
          </button>
        </div>
      </div>
    </div>
  );
};
