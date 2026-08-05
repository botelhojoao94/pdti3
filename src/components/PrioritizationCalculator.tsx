import React, { useState } from 'react';
import { PriorityCriteria } from '../types';
import { calculatePriorityScore, CRITERIA_WEIGHTS, getPriorityTier } from '../utils/prioritization';
import { Calculator, Info, ShieldCheck, Cpu, ArrowRight, Sparkles } from 'lucide-react';

interface PrioritizationCalculatorProps {
  onApplyScore?: (criteria: PriorityCriteria, calculatedScore: number) => void;
}

export const PrioritizationCalculator: React.FC<PrioritizationCalculatorProps> = ({ onApplyScore }) => {
  const [criteria, setCriteria] = useState<PriorityCriteria>({
    legalRequirement: 3,
    peoAlignment: 5,
    scope: 3,
    transversality: 5,
    effort: 3,
    domainKnowledge: 5,
  });

  const score = calculatePriorityScore(criteria);
  const tier = getPriorityTier(score);

  // PNC Calculations
  const legalPnc = criteria.legalRequirement * CRITERIA_WEIGHTS.legalRequirement;
  const peoPnc = criteria.peoAlignment * CRITERIA_WEIGHTS.peoAlignment;
  const scopePnc = criteria.scope * CRITERIA_WEIGHTS.scope;
  const transPnc = criteria.transversality * CRITERIA_WEIGHTS.transversality;
  const effortPnc = criteria.effort * CRITERIA_WEIGHTS.effort;
  const domainPnc = criteria.domainKnowledge * CRITERIA_WEIGHTS.domainKnowledge;

  const totalCriticidade = legalPnc + peoPnc + scopePnc; // Max 60
  const totalComplexidade = transPnc + effortPnc + domainPnc; // Max 120

  const updateCriteria = (key: keyof PriorityCriteria, value: number) => {
    setCriteria((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-5 text-slate-900 shadow-2xs">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <div className="flex items-center space-x-2 text-xs font-bold text-sky-700 uppercase tracking-wider mb-1">
              <Calculator className="w-4 h-4 text-sky-600" />
              <span>Metodologia Oficial do PDTI 2024-2027 (Item 7.2)</span>
            </div>
            <h2 className="text-xl font-bold text-slate-900 tracking-tight">
              Simulador & Calculadora de Priorização
            </h2>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">
              Cálculo automático de prioridade ($PNC = POS \times PC$) combinando 3 critérios de Criticidade (peso total 24) e 3 critérios de Complexidade (peso total 12).
            </p>
          </div>

          <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 text-center min-w-[200px]">
            <span className="text-[11px] font-bold text-slate-600 block uppercase tracking-wider">Pontuação Total PNC</span>
            <div className="text-3xl font-black text-slate-900 my-1">{score} <span className="text-xs text-slate-500 font-normal">/ 180 pts</span></div>
            <span className={`inline-block px-2.5 py-0.5 rounded text-xs font-bold ${tier.badgeBg}`}>
              {tier.label}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Options on Left, Mathematical Breakdown on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 cols): 6 Criteria Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Group 1: Aspecto CRITICIDADE */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <ShieldCheck className="w-5 h-5 text-red-500" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  1. Aspectos de Criticidade (Peso Total: 24 &bull; Relação 2:1)
                </h3>
                <p className="text-xs text-slate-500">
                  Mede a importância da necessidade para o Ministério da Defesa e para a sociedade. Quanto maior a criticidade, maior a prioridade.
                </p>
              </div>
            </div>

            {/* Critério 1: Determinação Legal */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Determinação Legal ou Recomendação de Órgãos de Controle (TCU, CGU, MP)
                </span>
                <span className="font-semibold text-slate-500 text-[11px]">
                  Peso: <strong>10</strong> &bull; Subtotal: <strong className="text-blue-600">{legalPnc} pts</strong>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { value: 5, label: '5 Pts (Com prazo no PDTI)', desc: 'Determinação com prazo determinado dentro da vigência do PDTI.' },
                  { value: 3, label: '3 Pts (Sem prazo ou longo)', desc: 'Determinação sem prazo fixado ou além da vigência do PDTI.' },
                  { value: 1, label: '1 Pt (Sem determinação)', desc: 'Não há determinação legal ou recomendação de órgãos de controle.' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateCriteria('legalRequirement', opt.value as any)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                      criteria.legalRequirement === opt.value
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 font-bold text-blue-900 dark:text-blue-200 ring-2 ring-blue-500/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold mb-0.5">{opt.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Critério 2: Alinhamento ao PEO */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Alinhamento ao Planejamento Estratégico Organizacional (PEO-MD 2024-2027)
                </span>
                <span className="font-semibold text-slate-500 text-[11px]">
                  Peso: <strong>8</strong> &bull; Subtotal: <strong className="text-blue-600">{peoPnc} pts</strong>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  { value: 5, label: '5 Pts (Relacionamento Direto)', desc: 'A necessidade está descrita explicitamente como objetivo ou projeto no PEO.' },
                  { value: 3, label: '3 Pts (Relacionamento Indireto)', desc: 'A necessidade apoia uma política pública ou objetivo descrito no PEO.' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateCriteria('peoAlignment', opt.value as any)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                      criteria.peoAlignment === opt.value
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 font-bold text-blue-900 dark:text-blue-200 ring-2 ring-blue-500/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold mb-0.5">{opt.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Critério 3: Abrangência */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Abrangência (Público e Processos Impactados)
                </span>
                <span className="font-semibold text-slate-500 text-[11px]">
                  Peso: <strong>6</strong> &bull; Subtotal: <strong className="text-blue-600">{scopePnc} pts</strong>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { value: 5, label: '5 Pts (Sociedade)', desc: 'Impacto direto e oferta de serviços para os cidadãos brasileiros.' },
                  { value: 3, label: '3 Pts (Transversal ACMD)', desc: 'Impacta processos de trabalho em mais de uma área da Administração Central.' },
                  { value: 1, label: '1 Pt (Uma Secretaria)', desc: 'Impacta somente uma Secretaria ou unidade equivalente do MD.' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateCriteria('scope', opt.value as any)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                      criteria.scope === opt.value
                        ? 'border-blue-600 bg-blue-50 dark:bg-blue-950/60 font-bold text-blue-900 dark:text-blue-200 ring-2 ring-blue-500/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold mb-0.5">{opt.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Group 2: Aspecto COMPLEXIDADE */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center space-x-2 border-b border-slate-100 dark:border-slate-800 pb-3">
              <Cpu className="w-5 h-5 text-indigo-500" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                  2. Aspectos de Complexidade (Peso Total: 12)
                </h3>
                <p className="text-xs text-slate-500">
                  Trata do grau de facilidade técnica para atendimento. Menor complexidade e menor esforço resultam em maior pontuação.
                </p>
              </div>
            </div>

            {/* Critério 4: Transversalidade */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Transversalidade dos Insumos e Parcerias
                </span>
                <span className="font-semibold text-slate-500 text-[11px]">
                  Peso: <strong>5</strong> &bull; Subtotal: <strong className="text-blue-600">{transPnc} pts</strong>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { value: 5, label: '5 Pts (Unidade Solicitante)', desc: 'Insumos, regras e dados estão concentrados apenas na unidade demandante.' },
                  { value: 3, label: '3 Pts (Múltiplas Unidades)', desc: 'Envolve mais de uma unidade organizacional da ACMD.' },
                  { value: 1, label: '1 Pt (Parcerias Externas)', desc: 'Exige celebração de acordos ou parcerias com instituições externas.' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateCriteria('transversality', opt.value as any)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                      criteria.transversality === opt.value
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 font-bold text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold mb-0.5">{opt.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Critério 5: Esforço */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Esforço Estimado para Entrega do DETIC
                </span>
                <span className="font-semibold text-slate-500 text-[11px]">
                  Peso: <strong>4</strong> &bull; Subtotal: <strong className="text-blue-600">{effortPnc} pts</strong>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { value: 5, label: '5 Pts (< 6 Meses)', desc: 'Entrega rápida da solução em menos de 6 meses de desenvolvimento.' },
                  { value: 3, label: '3 Pts (6 a 12 Meses)', desc: 'Esforço médio de desenvolvimento estimado entre 6 e 12 meses.' },
                  { value: 1, label: '1 Pt (> 12 Meses)', desc: 'Projeto complexo de longo prazo com duração superior a 12 meses.' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateCriteria('effort', opt.value as any)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                      criteria.effort === opt.value
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 font-bold text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold mb-0.5">{opt.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Critério 6: Domínio da Necessidade */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-800 dark:text-slate-200">
                  Domínio da Necessidade e Mapeamento
                </span>
                <span className="font-semibold text-slate-500 text-[11px]">
                  Peso: <strong>3</strong> &bull; Subtotal: <strong className="text-blue-600">{domainPnc} pts</strong>
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  { value: 5, label: '5 Pts (Pleno Conhecimento)', desc: 'Processos de trabalho mapeados e estudos internos finalizados.' },
                  { value: 3, label: '3 Pts (Razoável Conhecimento)', desc: 'Estudos iniciais de viabilidade técnica já concluídos.' },
                  { value: 1, label: '1 Pt (Estudos Futuros)', desc: 'Previsão de mapear processos ou realizar estudos no futuro.' },
                ].map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => updateCriteria('domainKnowledge', opt.value as any)}
                    className={`p-2.5 rounded-xl border text-left text-xs transition cursor-pointer ${
                      criteria.domainKnowledge === opt.value
                        ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 font-bold text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/20'
                        : 'border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 text-slate-700 dark:text-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <div className="font-bold mb-0.5">{opt.label}</div>
                    <div className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column (1 col): Formula Summary & Actions */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm space-y-4 sticky top-36">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <Calculator className="w-4 h-4 text-blue-600" />
              <span>Resumo do Cálculo ($PNC = POS \times PC$)</span>
            </h3>

            <div className="space-y-2 text-xs divide-y divide-slate-100 dark:divide-slate-800">
              <div className="pt-1 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">1. Legal ({criteria.legalRequirement} x 10)</span>
                <span className="font-bold text-slate-900 dark:text-white">{legalPnc} pts</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">2. PEO ({criteria.peoAlignment} x 8)</span>
                <span className="font-bold text-slate-900 dark:text-white">{peoPnc} pts</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">3. Abrangência ({criteria.scope} x 6)</span>
                <span className="font-bold text-slate-900 dark:text-white">{scopePnc} pts</span>
              </div>
              <div className="pt-2 flex justify-between font-bold text-blue-600 bg-blue-50 dark:bg-blue-950/40 p-2 rounded-lg">
                <span>Subtotal Criticidade:</span>
                <span>{totalCriticidade} pts</span>
              </div>

              <div className="pt-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">4. Transversalidade ({criteria.transversality} x 5)</span>
                <span className="font-bold text-slate-900 dark:text-white">{transPnc} pts</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">5. Esforço ({criteria.effort} x 4)</span>
                <span className="font-bold text-slate-900 dark:text-white">{effortPnc} pts</span>
              </div>
              <div className="pt-2 flex justify-between">
                <span className="text-slate-600 dark:text-slate-400">6. Domínio ({criteria.domainKnowledge} x 3)</span>
                <span className="font-bold text-slate-900 dark:text-white">{domainPnc} pts</span>
              </div>
              <div className="pt-2 flex justify-between font-bold text-indigo-600 bg-indigo-50 dark:bg-indigo-950/40 p-2 rounded-lg">
                <span>Subtotal Complexidade:</span>
                <span>{totalComplexidade} pts</span>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-3">
              <div className="flex justify-between items-center text-sm font-extrabold mb-1">
                <span className="text-slate-900 dark:text-white">Pontuação Total Final:</span>
                <span className="text-2xl text-blue-600 dark:text-blue-400">{score}</span>
              </div>
              <p className="text-[10px] text-slate-500">
                Limites teóricos do PDTI MD: Mínimo 36 pontos, Máximo 180 pontos.
              </p>
            </div>

            {onApplyScore && (
              <button
                type="button"
                onClick={() => onApplyScore(criteria, score)}
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl text-xs transition flex items-center justify-center space-x-2 shadow cursor-pointer"
              >
                <span>Usar Score no Form de Nova Iniciativa</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
