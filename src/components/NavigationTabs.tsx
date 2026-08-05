import React from 'react';
import {
  LayoutDashboard,
  ListChecks,
  ShieldAlert,
  CircleDollarSign,
  Sparkles
} from 'lucide-react';

export type TabType = 'dashboard' | 'initiatives' | 'risks' | 'budget' | 'ai_reports';

interface NavigationTabsProps {
  activeTab: TabType;
  onSelectTab: (tab: TabType) => void;
  initiativesCount: number;
  risksCount: number;
}

export const NavigationTabs: React.FC<NavigationTabsProps> = ({
  activeTab,
  onSelectTab,
  initiativesCount,
  risksCount
}) => {
  const tabs = [
    { id: 'dashboard' as TabType, label: 'Painel Estratégico', icon: LayoutDashboard },
    { id: 'initiatives' as TabType, label: 'Inventário de Iniciativas', icon: ListChecks, badge: initiativesCount },
    { id: 'risks' as TabType, label: 'Gestão de Riscos', icon: ShieldAlert, badge: risksCount },
    { id: 'budget' as TabType, label: 'Plano Orçamentário', icon: CircleDollarSign },
    { id: 'ai_reports' as TabType, label: 'Relatórios & IA', icon: Sparkles },
  ];

  return (
    <nav className="bg-white border-b border-slate-200 sticky top-[73px] z-20 shadow-2xs">
      <div className="max-w-7xl mx-auto px-4 overflow-x-auto no-scrollbar">
        <div className="flex space-x-1 py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-md text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 text-white border border-slate-900 shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-sky-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
                {tab.badge !== undefined && (
                  <span
                    className={`ml-1 px-1.5 py-0.2 rounded text-[10px] font-bold ${
                      isActive
                        ? 'bg-sky-400 text-slate-950'
                        : 'bg-slate-100 text-slate-600 border border-slate-200'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
