import React, { useState, useEffect } from 'react';
import { Initiative, RiskItem, SwotItem, InitiativeStatus, StatusHistoryLog, PriorityCriteria } from './types';
import { INITIAL_INITIATIVES, INITIAL_RISKS, INITIAL_SWOT } from './data/initialData';
import { Header } from './components/Header';
import { NavigationTabs, TabType } from './components/NavigationTabs';
import { StrategicDashboard } from './components/StrategicDashboard';
import { InitiativesList } from './components/InitiativesList';
import { PrioritizationCalculator } from './components/PrioritizationCalculator';
import { RiskManagementPanel } from './components/RiskManagementPanel';
import { BudgetsPanel } from './components/BudgetsPanel';
import { PetiStrategyPanel } from './components/PetiStrategyPanel';
import { InitiativeModal } from './components/InitiativeModal';
import { InitiativeDetailDrawer } from './components/InitiativeDetailDrawer';
import { AiAssistantModal } from './components/AiAssistantModal';
import { calculatePriorityScore } from './utils/prioritization';

export default function App() {
  // LocalStorage state initialization
  const [initiatives, setInitiatives] = useState<Initiative[]>(() => {
    const saved = localStorage.getItem('md_pdti_initiatives');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_INITIATIVES;
  });

  const [risks, setRisks] = useState<RiskItem[]>(() => {
    const saved = localStorage.getItem('md_pdti_risks');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_RISKS;
  });

  const [swotItems, setSwotItems] = useState<SwotItem[]>(() => {
    const saved = localStorage.getItem('md_peti_swot');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_SWOT;
  });

  // UI state
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedInitiativeForDetail, setSelectedInitiativeForDetail] = useState<Initiative | null>(null);
  const [editingInitiative, setEditingInitiative] = useState<Initiative | null>(null);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isAiAssistantOpen, setIsAiAssistantOpen] = useState<boolean>(false);

  // Sync state to LocalStorage
  useEffect(() => {
    localStorage.setItem('md_pdti_initiatives', JSON.stringify(initiatives));
  }, [initiatives]);

  useEffect(() => {
    localStorage.setItem('md_pdti_risks', JSON.stringify(risks));
  }, [risks]);

  useEffect(() => {
    localStorage.setItem('md_peti_swot', JSON.stringify(swotItems));
  }, [swotItems]);

  // Reset to original MD data
  const handleResetData = () => {
    if (window.confirm('Deseja restaurar as iniciativas e dados originais do PDTI & PETI (2024-2027) do Ministério da Defesa?')) {
      setInitiatives(INITIAL_INITIATIVES);
      setRisks(INITIAL_RISKS);
      setSwotItems(INITIAL_SWOT);
      localStorage.removeItem('md_pdti_initiatives');
      localStorage.removeItem('md_pdti_risks');
      localStorage.removeItem('md_peti_swot');
    }
  };

  // Export CSV
  const handleExportCsv = () => {
    const headers = ['ID', 'Título', 'Problema', 'Categoria', 'Demandante', 'Status', 'Pontuação PNC', 'OE-TI', 'Ação AE', 'Orçamento R$', 'PGC/PAC', 'Progresso %', 'Início', 'Término'];
    const rows = initiatives.map(i => [
      i.id,
      `"${i.title.replace(/"/g, '""')}"`,
      `"${i.problem.replace(/"/g, '""')}"`,
      i.category,
      `"${i.demandantUnit}"`,
      i.status,
      i.priorityScore,
      i.oeTiId,
      i.aeId,
      i.budgetPlanned || 0,
      i.pgcPacCode || 'N/L',
      i.progressPercent,
      `${i.startSemester} ${i.startYear}`,
      `${i.endSemester} ${i.endYear}`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `PDTI_MD_Iniciativas_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Create or Update Initiative
  const handleSaveInitiative = (savedInitiative: Initiative) => {
    setInitiatives((prev) => {
      const existsIndex = prev.findIndex(i => i.id === savedInitiative.id);
      if (existsIndex >= 0) {
        const copy = [...prev];
        copy[existsIndex] = savedInitiative;
        return copy;
      }
      return [savedInitiative, ...prev];
    });

    if (selectedInitiativeForDetail && selectedInitiativeForDetail.id === savedInitiative.id) {
      setSelectedInitiativeForDetail(savedInitiative);
    }
  };

  // Update Status directly
  const handleUpdateStatus = (id: string, newStatus: InitiativeStatus) => {
    setInitiatives(prev => prev.map(i => {
      if (i.id === id) {
        return {
          ...i,
          status: newStatus,
          progressPercent: newStatus === 'Concluída' ? 100 : i.progressPercent
        };
      }
      return i;
    }));
  };

  // Add History Log
  const handleAddHistoryLog = (
    initiativeId: string,
    log: StatusHistoryLog,
    newStatus?: InitiativeStatus,
    newProgress?: number
  ) => {
    setInitiatives(prev => prev.map(i => {
      if (i.id === initiativeId) {
        const updatedStatus = newStatus || i.status;
        const updatedProgress = newProgress !== undefined ? newProgress : i.progressPercent;
        const updatedLogs = [log, ...(i.historyLogs || [])];

        const updated = {
          ...i,
          status: updatedStatus,
          progressPercent: updatedProgress,
          historyLogs: updatedLogs
        };

        if (selectedInitiativeForDetail?.id === initiativeId) {
          setSelectedInitiativeForDetail(updated);
        }

        return updated;
      }
      return i;
    }));
  };

  // Add Risk
  const handleAddRisk = (newRisk: RiskItem) => {
    setRisks(prev => [newRisk, ...prev]);
  };

  // Add SWOT
  const handleAddSwot = (newItem: SwotItem) => {
    setSwotItems(prev => [...prev, newItem]);
  };

  // Apply score from Calculator tab to create a new initiative
  const handleApplyScoreFromCalculator = (criteria: PriorityCriteria, calculatedScore: number) => {
    setEditingInitiative(null);
    setIsModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-sky-500 selection:text-white">
      {/* Sticky Top Header */}
      <Header
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        onOpenNewModal={() => {
          setEditingInitiative(null);
          setIsModalOpen(true);
        }}
        onResetData={handleResetData}
        onExportCsv={handleExportCsv}
        onOpenAiAssistant={() => setIsAiAssistantOpen(true)}
      />

      {/* Navigation Tabs */}
      <NavigationTabs
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        initiativesCount={initiatives.length}
        risksCount={risks.length}
      />

      {/* Main View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
        {activeTab === 'dashboard' && (
          <StrategicDashboard
            initiatives={initiatives}
            onSelectInitiative={(init) => setSelectedInitiativeForDetail(init)}
            onNavigateToTab={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'initiatives' && (
          <InitiativesList
            initiatives={initiatives}
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            onSelectInitiative={(init) => setSelectedInitiativeForDetail(init)}
            onEditInitiative={(init) => {
              setEditingInitiative(init);
              setIsModalOpen(true);
            }}
            onOpenNewModal={() => {
              setEditingInitiative(null);
              setIsModalOpen(true);
            }}
            onUpdateStatus={handleUpdateStatus}
          />
        )}

        {activeTab === 'risks' && (
          <RiskManagementPanel
            risks={risks}
            initiatives={initiatives}
            onAddRisk={handleAddRisk}
            onSelectInitiative={(init) => setSelectedInitiativeForDetail(init)}
          />
        )}

        {activeTab === 'budget' && (
          <BudgetsPanel
            initiatives={initiatives}
            onSelectInitiative={(init) => setSelectedInitiativeForDetail(init)}
          />
        )}

        {activeTab === 'ai_reports' && (
          <div className="space-y-6">
            <div className="bg-white border border-slate-200 rounded-xl p-6 text-slate-900 shadow-2xs">
              <h2 className="text-xl font-bold mb-1 tracking-tight">Central de Relatórios & Inteligência Artificial</h2>
              <p className="text-xs text-slate-600 leading-relaxed mb-4">
                Gere pareceres executivos para o Comitê de Governança (CG-MD) e analise a aderência do PDTI/PETI.
              </p>
              <button
                onClick={() => setIsAiAssistantOpen(true)}
                className="mt-4 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold rounded-xl text-xs transition cursor-pointer"
              >
                Abrir Copilot de IA Gemini
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Modals & Drawers */}
      <InitiativeModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingInitiative(null);
        }}
        onSave={handleSaveInitiative}
        editingInitiative={editingInitiative}
        existingCount={initiatives.length}
      />

      <InitiativeDetailDrawer
        initiative={selectedInitiativeForDetail}
        onClose={() => setSelectedInitiativeForDetail(null)}
        onEdit={(init) => {
          setEditingInitiative(init);
          setIsModalOpen(true);
        }}
        onAddHistoryLog={handleAddHistoryLog}
      />

      <AiAssistantModal
        isOpen={isAiAssistantOpen}
        onClose={() => setIsAiAssistantOpen(false)}
        initiatives={initiatives}
        risks={risks}
      />

      {/* Institutional Footer */}
      <footer className="bg-white border-t border-slate-200 text-slate-600 text-xs py-6 mt-12 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-2">
          <div>
            <span className="font-bold text-slate-900">Ministério da Defesa</span> &bull; Administração Central
            <p className="text-[11px] text-slate-500">Departamento de Tecnologia da Informação e Comunicação (DETIC/SEORI/SG)</p>
          </div>
          <div className="text-right text-[11px] text-slate-500">
            <span>Plano Diretor de TI (PDTI 2024-2027) Versão 2.0</span>
            <br />
            <span>Plano Estratégico de TI (PETI 2024-2027)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
