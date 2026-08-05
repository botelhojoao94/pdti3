import React, { useState } from 'react';
import { SwotItem } from '../types';
import { STRATEGIC_OBJECTIVES } from '../data/initialData';
import { Compass, Target, Eye, Heart, Plus, ShieldCheck, Zap, AlertTriangle, TrendingUp } from 'lucide-react';

interface PetiStrategyPanelProps {
  swotItems: SwotItem[];
  onAddSwotItem: (newItem: SwotItem) => void;
}

export const PetiStrategyPanel: React.FC<PetiStrategyPanelProps> = ({ swotItems, onAddSwotItem }) => {
  const [showForm, setShowForm] = useState(false);
  const [swotType, setSwotType] = useState<'forcas' | 'fraquezas' | 'oportunidades' | 'ameacas'>('forcas');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const handleAddSwot = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newItem: SwotItem = {
      id: `SWOT-${Date.now()}`,
      type: swotType,
      title,
      description,
    };

    onAddSwotItem(newItem);
    setTitle('');
    setDescription('');
    setShowForm(false);
  };

  const forcas = swotItems.filter(i => i.type === 'forcas');
  const fraquezas = swotItems.filter(i => i.type === 'fraquezas');
  const oportunidades = swotItems.filter(i => i.type === 'oportunidades');
  const ameacas = swotItems.filter(i => i.type === 'ameacas');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-900 shadow-2xs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-sky-700 uppercase tracking-wider mb-1">
              <Compass className="w-4 h-4 text-sky-600" />
              <span>Plano Estratégico de Tecnologia da Informação (PETI 2024-2027)</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Direcionamento Estratégico & Mapa de TI
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Missão, Visão, Valores, Mapa Estratégico e Análise do Ambiente Interno e Externo (SWOT) para sustentação da transformação digital no Ministério da Defesa.
            </p>
          </div>
        </div>
      </div>

      {/* Mission, Vision, Values Triad */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Mission */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center space-x-2 text-blue-600 dark:text-blue-400">
            <Target className="w-5 h-5" />
            <h3 className="font-extrabold text-sm uppercase tracking-wider">Missão de TI</h3>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            "Prover solução de TI para impulsionar e otimizar os processos de negócio do Ministério da Defesa."
          </p>
        </div>

        {/* Vision */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400">
            <Eye className="w-5 h-5" />
            <h3 className="font-extrabold text-sm uppercase tracking-wider">Visão de TI</h3>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium bg-slate-50 dark:bg-slate-800/60 p-3 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
            "Ser reconhecida como uma unidade estratégica de gestão e inovação de solução."
          </p>
        </div>

        {/* Values */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-2">
          <div className="flex items-center space-x-2 text-amber-500">
            <Heart className="w-5 h-5" />
            <h3 className="font-extrabold text-sm uppercase tracking-wider">Valores Institucionais</h3>
          </div>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {['Eficiência', 'Ética', 'Integração', 'Inovação', 'Transparência'].map((val) => (
              <span
                key={val}
                className="px-2.5 py-1 bg-amber-50 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 font-bold text-xs rounded-lg border border-amber-200 dark:border-amber-800"
              >
                {val}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Strategic Map Diagram */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
        <div>
          <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
            <Compass className="w-5 h-5 text-blue-600" />
            <span>Mapa Estratégico da Tecnologia da Informação (PETI MD)</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Estruturado nas perspectivas de Resultados, Processos e Recursos.
          </p>
        </div>

        <div className="space-y-4 text-xs">
          {/* Perspective 1: RESULTADOS */}
          <div className="bg-emerald-50/70 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-800 dark:text-emerald-300 font-extrabold uppercase text-xs tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
              <span>Perspectiva 1: RESULTADOS</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-1 gap-2">
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-emerald-300 dark:border-emerald-700 shadow-sm flex items-center justify-between">
                <div>
                  <span className="font-extrabold text-emerald-700 dark:text-emerald-400">OE-TI 01</span>
                  <h4 className="font-bold text-slate-900 dark:text-white">Prover soluções de TI que agreguem valor ao negócio</h4>
                </div>
                <span className="text-[11px] font-semibold text-slate-500">Meta: IESTI &ge; 80%</span>
              </div>
            </div>
          </div>

          {/* Perspective 2: PROCESSOS */}
          <div className="bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-blue-800 dark:text-blue-300 font-extrabold uppercase text-xs tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500"></span>
              <span>Perspectiva 2: PROCESSOS INTERNOS</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-blue-300 dark:border-blue-700 shadow-sm">
                <span className="font-extrabold text-blue-700 dark:text-blue-400">OE-TI 02</span>
                <h4 className="font-bold text-slate-900 dark:text-white">Aperfeiçoar a Governança e Gestão de TI</h4>
                <p className="text-[11px] text-slate-500 mt-1">Meta: iGG-TI &ge; 70%</p>
              </div>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-blue-300 dark:border-blue-700 shadow-sm">
                <span className="font-extrabold text-blue-700 dark:text-blue-400">OE-TI 03</span>
                <h4 className="font-bold text-slate-900 dark:text-white">Incrementar o emprego de metodologias ágeis</h4>
                <p className="text-[11px] text-slate-500 mt-1">Meta: IESAG &ge; 70%</p>
              </div>
            </div>
          </div>

          {/* Perspective 3: RECURSOS */}
          <div className="bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-indigo-800 dark:text-indigo-300 font-extrabold uppercase text-xs tracking-wider">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500"></span>
              <span>Perspectiva 3: RECURSOS E APRENDIZADO</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-indigo-300 dark:border-indigo-700 shadow-sm">
                <span className="font-extrabold text-indigo-700 dark:text-indigo-400">OE-TI 04</span>
                <h4 className="font-bold text-slate-900 dark:text-white">Prover a resiliência e segurança cibernética</h4>
              </div>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-indigo-300 dark:border-indigo-700 shadow-sm">
                <span className="font-extrabold text-indigo-700 dark:text-indigo-400">OE-TI 05</span>
                <h4 className="font-bold text-slate-900 dark:text-white">Garantir a disponibilidade de serviços de TI</h4>
              </div>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-indigo-300 dark:border-indigo-700 shadow-sm">
                <span className="font-extrabold text-indigo-700 dark:text-indigo-400">OE-TI 06</span>
                <h4 className="font-bold text-slate-900 dark:text-white">Desenvolver competências técnicas e gerenciais</h4>
              </div>
              <div className="bg-white dark:bg-slate-900 p-3 rounded-xl border border-indigo-300 dark:border-indigo-700 shadow-sm">
                <span className="font-extrabold text-indigo-700 dark:text-indigo-400">OE-TI 07</span>
                <h4 className="font-bold text-slate-900 dark:text-white">Aprimorar a infraestrutura e sistemas</h4>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SWOT Matrix Section */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Zap className="w-5 h-5 text-amber-500" />
              <span>Matriz SWOT de TI (Análise do Ambiente Interno e Externo)</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Forças, Fraquezas, Oportunidades e Ameaças mapeadas no PETI MD.
            </p>
          </div>

          <button
            onClick={() => setShowForm(!showForm)}
            className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg text-xs transition flex items-center space-x-1.5 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{showForm ? 'Fechar Form' : 'Adicionar Item SWOT'}</span>
          </button>
        </div>

        {showForm && (
          <form onSubmit={handleAddSwot} className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div>
                <label className="block font-semibold mb-1">Tipo de Fator</label>
                <select
                  value={swotType}
                  onChange={(e) => setSwotType(e.target.value as any)}
                  className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                >
                  <option value="forcas">Força (Fator Interno Positivo)</option>
                  <option value="fraquezas">Fraqueza (Fator Interno Negativo)</option>
                  <option value="oportunidades">Oportunidade (Fator Externo Positivo)</option>
                  <option value="ameacas">Ameaça (Fator Externo Negativo)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold mb-1">Título do Fator *</label>
                <input
                  type="text"
                  required
                  placeholder="Ex: Adoção de Inteligência Artificial Gerativa"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block font-semibold mb-1">Descrição</label>
                <input
                  type="text"
                  placeholder="Detalhamento do fator estratégico..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <button
                type="submit"
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-lg text-xs transition cursor-pointer"
              >
                Salvar Item SWOT
              </button>
            </div>
          </form>
        )}

        {/* 2x2 SWOT Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* FORÇAS */}
          <div className="bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-emerald-800 dark:text-emerald-300 font-extrabold text-xs uppercase">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Forças (Fatores Internos)</span>
            </div>
            <div className="space-y-2">
              {forcas.map(item => (
                <div key={item.id} className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-emerald-200 dark:border-emerald-800 text-xs">
                  <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* FRAQUEZAS */}
          <div className="bg-amber-50/60 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-amber-800 dark:text-amber-300 font-extrabold text-xs uppercase">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Fraquezas (Fatores Internos)</span>
            </div>
            <div className="space-y-2">
              {fraquezas.map(item => (
                <div key={item.id} className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-amber-200 dark:border-amber-800 text-xs">
                  <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* OPORTUNIDADES */}
          <div className="bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-blue-800 dark:text-blue-300 font-extrabold text-xs uppercase">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Oportunidades (Fatores Externos)</span>
            </div>
            <div className="space-y-2">
              {oportunidades.map(item => (
                <div key={item.id} className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-blue-200 dark:border-blue-800 text-xs">
                  <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* AMEAÇAS */}
          <div className="bg-red-50/60 dark:bg-red-950/30 border border-red-200 dark:border-red-800/80 rounded-2xl p-4 space-y-2">
            <div className="flex items-center space-x-2 text-red-800 dark:text-red-300 font-extrabold text-xs uppercase">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              <span>Ameaças (Fatores Externos)</span>
            </div>
            <div className="space-y-2">
              {ameacas.map(item => (
                <div key={item.id} className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-red-200 dark:border-red-800 text-xs">
                  <h4 className="font-bold text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
