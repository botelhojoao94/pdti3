import React, { useState } from 'react';
import { Initiative, RiskItem } from '../types';
import { X, Sparkles, Send, Copy, Check, FileText, ShieldAlert, BarChart, Loader2 } from 'lucide-react';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initiatives: Initiative[];
  risks: RiskItem[];
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  initiatives,
  risks
}) => {
  const [prompt, setPrompt] = useState('');
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [task, setTask] = useState<'custom' | 'executive_summary' | 'risk_assessment' | 'prioritization_help'>('custom');

  if (!isOpen) return null;

  const handleRunAi = async (overrideTask?: string, customPromptText?: string) => {
    setLoading(true);
    setResponse('');

    const selectedTask = overrideTask || task;
    const finalPrompt = customPromptText || prompt || 'Analise o status geral do PDTI e proponha melhorias de governança.';

    try {
      const res = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: finalPrompt,
          task: selectedTask,
          context: {
            totalInitiatives: initiatives.length,
            completed: initiatives.filter(i => i.status === 'Concluída').length,
            inProgress: initiatives.filter(i => i.status === 'Em Andamento').length,
            pending: initiatives.filter(i => i.status === 'Pendente').length,
            totalBudgetR$: initiatives.reduce((sum, i) => sum + (i.budgetPlanned || 0), 0),
            sampleInitiatives: initiatives.slice(0, 10).map(i => ({ id: i.id, title: i.title, score: i.priorityScore, status: i.status })),
            sampleRisks: risks.map(r => ({ id: r.id, name: r.riskName, prob: r.probability, impact: r.impact }))
          }
        })
      });

      const data = await res.json();
      if (data.error) {
        setResponse(`Erro na resposta da IA: ${data.error}`);
      } else {
        setResponse(data.result);
      }
    } catch (err: any) {
      setResponse(`Falha ao conectar com o servidor: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(response);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 overflow-y-auto">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-3xl w-full shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="bg-white px-6 py-4 text-slate-900 flex justify-between items-center border-b border-slate-200 shadow-2xs">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-amber-500" />
            <div>
              <h2 className="text-base font-bold text-slate-900">Assistente de IA & Governança PDTI MD</h2>
              <p className="text-xs text-slate-500">Powered by Gemini 2.5 Flash API</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-4 text-xs">
          {/* Preset Task Buttons */}
          <div className="space-y-2">
            <span className="font-bold text-slate-700 block">
              Ações Rápidas de Análise Inteligente:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  setTask('executive_summary');
                  handleRunAi('executive_summary', 'Elabore um relatório executivo consolidado do PDTI 2024-2027 para apresentação ao Comitê de Governança (CG-MD).');
                }}
                className="p-3 bg-sky-50/60 hover:bg-sky-100/70 border border-sky-200 rounded-xl text-left transition cursor-pointer flex flex-col justify-between"
              >
                <FileText className="w-4 h-4 text-sky-600 mb-1" />
                <span className="font-bold text-sky-900">Parecer Executivo CG-MD</span>
                <span className="text-[10px] text-slate-500 mt-0.5">Relatório consolidado de entregas e metas</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTask('risk_assessment');
                  handleRunAi('risk_assessment', 'Avalie a exposição aos riscos orçamentários e cibernéticos do PDTI e sugira ações de mitigação prioritárias.');
                }}
                className="p-3 bg-rose-50/60 hover:bg-rose-100/70 border border-rose-200 rounded-xl text-left transition cursor-pointer flex flex-col justify-between"
              >
                <ShieldAlert className="w-4 h-4 text-rose-600 mb-1" />
                <span className="font-bold text-rose-900">Análise da Matriz de Riscos</span>
                <span className="text-[10px] text-slate-500 mt-0.5">Recomendações para os riscos de maior impacto</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setTask('prioritization_help');
                  handleRunAi('prioritization_help', 'Avalie o equilíbrio entre as iniciativas das categorias NA, NC, ND, NE, NI, NL e NO com base na regra de criticidade e esforço.');
                }}
                className="p-3 bg-amber-50/60 hover:bg-amber-100/70 border border-amber-200 rounded-xl text-left transition cursor-pointer flex flex-col justify-between"
              >
                <BarChart className="w-4 h-4 text-amber-600 mb-1" />
                <span className="font-bold text-amber-900">Avaliação do Portfólio</span>
                <span className="text-[10px] text-slate-500 mt-0.5">Gargalos e priorização de recursos de TI</span>
              </button>
            </div>
          </div>

          {/* Custom Query Input */}
          <div className="space-y-2 pt-2 border-t border-slate-100">
            <label className="font-semibold text-slate-700 block">
              Ou faça uma pergunta personalizada ao assistente:
            </label>
            <div className="flex space-x-2">
              <input
                type="text"
                placeholder="Ex: Quais são as iniciativas com maior orçamento na categoria de Infraestrutura?"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleRunAi()}
                className="flex-1 bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:outline-none focus:bg-white focus:border-sky-500"
              />
              <button
                type="button"
                onClick={() => handleRunAi()}
                disabled={loading}
                className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl transition flex items-center space-x-1.5 shadow-2xs cursor-pointer disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin text-sky-400" /> : <Send className="w-4 h-4 text-sky-400" />}
                <span>Analisar</span>
              </button>
            </div>
          </div>

          {/* Response Display Box */}
          {(loading || response) && (
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 mt-4">
              <div className="flex justify-between items-center border-b border-slate-200 pb-2">
                <span className="font-bold text-slate-800 flex items-center space-x-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>Parecer Emitido pela IA</span>
                </span>
                {response && (
                  <button
                    onClick={handleCopy}
                    className="flex items-center space-x-1 text-[11px] font-semibold text-sky-600 hover:underline cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copiado!' : 'Copiar Texto'}</span>
                  </button>
                )}
              </div>

              {loading ? (
                <div className="py-8 text-center text-slate-500 space-y-2">
                  <Loader2 className="w-6 h-6 animate-spin text-sky-600 mx-auto" />
                  <p className="font-semibold text-xs">Analisando o PDTI e gerando parecer estratégico...</p>
                </div>
              ) : (
                <div className="whitespace-pre-wrap text-slate-800 font-sans leading-relaxed text-xs max-h-[300px] overflow-y-auto p-1">
                  {response}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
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
