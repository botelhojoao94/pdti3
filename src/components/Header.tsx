import React from 'react';
import { Shield, Sparkles, RefreshCw, Download, Plus, Search } from 'lucide-react';

interface HeaderProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  onOpenNewModal: () => void;
  onResetData: () => void;
  onExportCsv: () => void;
  onOpenAiAssistant: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchTerm,
  onSearchChange,
  onOpenNewModal,
  onResetData,
  onExportCsv,
  onOpenAiAssistant
}) => {
  return (
    <header className="bg-white text-slate-900 border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
      {/* Top Banner Bar with MD Branding */}
      <div className="bg-slate-50 px-4 py-1.5 text-xs font-medium text-slate-600 border-b border-slate-200 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="inline-block w-2 h-2 rounded-full bg-sky-500 animate-pulse"></span>
          <span className="tracking-wider uppercase text-sky-700 font-bold text-[11px]">Ministério da Defesa</span>
          <span className="text-slate-300">|</span>
          <span className="text-slate-600 text-[11px]">Secretaria-Geral &bull; DETIC / SEORI</span>
        </div>
        <div className="hidden sm:flex items-center space-x-4 text-slate-500 text-[11px]">
          <span>Vigência: <strong className="text-slate-800">2024 - 2027 (v2.0)</strong></span>
          <span>Resolução: <strong className="text-slate-800">CG-MD nº 8/2025</strong></span>
        </div>
      </div>

      {/* Main Header Content */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Logo & Title */}
        <div className="flex items-center space-x-3">
          <div className="w-9 h-9 rounded-md bg-slate-900 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Shield className="w-5 h-5 text-sky-400" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-base font-bold tracking-tight text-slate-900 font-sans">
                Gestão de Iniciativas Estratégicas
              </h1>
              <span className="px-2 py-0.5 text-[10px] uppercase tracking-wider font-semibold bg-sky-50 text-sky-800 border border-sky-200 rounded-md">
                PETI &bull; PDTI
              </span>
            </div>
            <p className="text-xs text-slate-500 font-normal">
              Ministério da Defesa &bull; Ciclo 2024-2027
            </p>
          </div>
        </div>

        {/* Global Search and Action Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Search Input */}
          <div className="relative flex-1 min-w-[220px] max-w-xs">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Filtrar iniciativas (ID, título, unidade)..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-md text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:bg-white focus:border-sky-500 transition"
            />
          </div>

          {/* Export CSV Button */}
          <button
            onClick={onExportCsv}
            className="px-3 py-1.5 bg-white text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-md text-xs font-medium border border-slate-200 transition flex items-center space-x-1.5 cursor-pointer shadow-2xs"
          >
            <Download className="w-3.5 h-3.5 text-slate-500" />
            <span>Exportar PDTI</span>
          </button>

          {/* AI Assistant Button */}
          <button
            onClick={onOpenAiAssistant}
            className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 text-white font-semibold rounded-md text-xs transition flex items-center space-x-1.5 cursor-pointer shadow-xs"
          >
            <Sparkles className="w-3.5 h-3.5 fill-white text-white" />
            <span>Assistente IA</span>
          </button>

          {/* New Initiative Button */}
          <button
            onClick={onOpenNewModal}
            className="px-3.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-white rounded-md text-xs font-semibold transition flex items-center space-x-1.5 cursor-pointer shadow-xs"
          >
            <Plus className="w-3.5 h-3.5 text-sky-400" />
            <span>+ Nova Iniciativa</span>
          </button>

          {/* Reset Data */}
          <button
            onClick={onResetData}
            title="Restaurar dados originais do MD"
            className="p-1.5 bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 rounded-md border border-slate-200 transition cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
};
