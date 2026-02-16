
import React, { useState, useEffect, useMemo } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area,
  BarChart, Bar, Legend
} from 'recharts';
import { 
  TrendingUp, Users, DollarSign, ShoppingCart, 
  Settings, Award, RefreshCw, ChevronRight, 
  AlertTriangle, CheckCircle2, Package, Globe, BarChart3
} from 'lucide-react';

import { 
  ProductType, BusinessModel, Platform, BusinessConfig, Metrics, RoundDecisions, SimulationState, Event 
} from './types';
import { 
  INITIAL_CASH, MAX_WEEKS, PRODUCT_PROFILES, MODEL_MODIFIERS, PLATFORM_PROFILES, RANDOM_EVENTS 
} from './constants';
import { getMarketFeedback } from './services/geminiService';

// --- Components ---

const MetricCard: React.FC<{ title: string; value: string | number; trend?: number; icon: React.ReactNode }> = ({ title, value, trend, icon }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
        {icon}
      </div>
      {trend !== undefined && (
        <span className={`text-xs font-semibold px-2 py-1 rounded-full ${trend >= 0 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {trend > 0 ? '+' : ''}{trend}%
        </span>
      )}
    </div>
    <p className="text-slate-500 text-sm font-medium uppercase tracking-wider">{title}</p>
    <h3 className="text-2xl font-bold text-slate-800 mt-1">{value}</h3>
  </div>
);

const SetupWizard: React.FC<{ onComplete: (config: BusinessConfig) => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [config, setConfig] = useState<Partial<BusinessConfig>>({
    name: '',
    initialBudget: INITIAL_CASH,
  });

  const next = () => setStep(s => s + 1);

  if (step === 1) {
    return (
      <div className="max-w-2xl mx-auto py-12 px-4">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Fundación del Negocio</h1>
        <p className="text-slate-600 mb-8 text-lg">Define la identidad de tu próxima empresa exitosa.</p>
        
        <div className="space-y-6 bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Nombre de la Tienda</label>
            <input 
              type="text" 
              className="w-full p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 transition-all outline-none text-lg" 
              placeholder="Ej. TechNova Solutions"
              value={config.name}
              onChange={(e) => setConfig({...config, name: e.target.value})}
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Tipo de Producto</label>
            <div className="grid grid-cols-2 gap-4">
              {Object.values(ProductType).map(t => (
                <button 
                  key={t}
                  onClick={() => setConfig({...config, productType: t})}
                  className={`p-4 rounded-xl border-2 transition-all text-left ${config.productType === t ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}
                >
                  <span className="font-bold block text-slate-800">{t}</span>
                  <span className="text-xs text-slate-500">Márgenes y CAC específicos del sector.</span>
                </button>
              ))}
            </div>
          </div>
          <button 
            disabled={!config.name || !config.productType}
            onClick={next}
            className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            Siguiente Paso <ChevronRight size={20} />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto py-12 px-4">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Modelo y Tecnología</h1>
      <p className="text-slate-600 mb-8 text-lg">Estas decisiones afectan tus costos fijos y eficiencia técnica.</p>
      
      <div className="space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Modelo de Negocio</label>
          <div className="grid grid-cols-1 gap-3">
            {Object.values(BusinessModel).map(m => (
              <button 
                key={m}
                onClick={() => setConfig({...config, businessModel: m})}
                className={`p-4 rounded-xl border-2 transition-all text-left flex justify-between items-center ${config.businessModel === m ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}
              >
                <div>
                  <span className="font-bold text-slate-800">{m}</span>
                  <p className="text-xs text-slate-500 mt-1">Impacto en flujo de caja y gestión de inventario.</p>
                </div>
                {config.businessModel === m && <CheckCircle2 className="text-indigo-600" />}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-tight">Plataforma Tecnológica</label>
          <div className="grid grid-cols-2 gap-4">
            {Object.values(Platform).map(p => (
              <button 
                key={p}
                onClick={() => setConfig({...config, platform: p})}
                className={`p-4 rounded-xl border-2 transition-all text-left ${config.platform === p ? 'border-indigo-600 bg-indigo-50' : 'border-slate-100 hover:border-indigo-200'}`}
              >
                <span className="font-bold block text-slate-800">{p}</span>
                <span className="text-xs text-slate-500">{p === Platform.SAAS ? 'Mayor estabilidad, mayor costo' : 'Control total, riesgo técnico'}</span>
              </button>
            ))}
          </div>
        </div>

        <button 
          disabled={!config.businessModel || !config.platform}
          onClick={() => onComplete(config as BusinessConfig)}
          className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
        >
          Iniciar Simulación <Package size={20} />
        </button>
      </div>
    </div>
  );
};

// --- Main App Logic ---

const App: React.FC = () => {
  const [state, setState] = useState<SimulationState>({
    config: null,
    currentWeek: 0,
    metricsHistory: [],
    decisions: {
      adsSpend: 5000,
      uxInvestment: 1000,
      logisticsImprovement: 1000,
      freeShipping: false,
      seoFocus: 5,
      remarketing: false,
    },
    events: [],
  });

  const [isLoading, setIsLoading] = useState(false);
  const [marketFeedback, setMarketFeedback] = useState<string>("");
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const currentMetrics = state.metricsHistory[state.metricsHistory.length - 1];

  const handleStart = (config: BusinessConfig) => {
    const initialMetrics: Metrics = {
      week: 0,
      traffic: 0,
      conversionRate: 0,
      avgOrderValue: 0,
      revenue: 0,
      cac: 0,
      grossMargin: 0,
      netProfit: 0,
      churnRate: 0,
      customerSat: 0.8,
      adsBudget: 0,
      cashFlow: config.initialBudget,
      ltv: 0,
      returns: 0
    };
    setState({ ...state, config, metricsHistory: [initialMetrics], currentWeek: 1 });
  };

  const calculateNextRound = async () => {
    if (!state.config) return;
    setIsLoading(true);

    // Business Logic Engine
    const profile = PRODUCT_PROFILES[state.config.productType];
    const model = MODEL_MODIFIERS[state.config.businessModel];
    const platform = PLATFORM_PROFILES[state.config.platform];

    const prevMetrics = state.metricsHistory[state.metricsHistory.length - 1];
    
    // 1. Marketing Funnel
    const cpc = 15 + (state.currentWeek * 0.5); // Baseline CPC grows over time
    const organicTraffic = 500 + (state.decisions.seoFocus * 200) + (state.currentWeek * 100);
    const paidTraffic = Math.floor(state.decisions.adsSpend / cpc);
    const totalTraffic = organicTraffic + (state.decisions.remarketing ? paidTraffic * 1.2 : paidTraffic);

    // 2. Conversion
    let baseConv = profile.baseConv * platform.convModifier;
    baseConv += (state.decisions.uxInvestment / 50000); // 10k inv = 0.2% boost
    if (state.decisions.freeShipping) baseConv *= 1.15;
    
    const randomEvent = Math.random() > 0.7 ? RANDOM_EVENTS[Math.floor(Math.random() * RANDOM_EVENTS.length)] : null;
    let trafficMultiplier = 1;
    let convMultiplier = 1;
    let costMultiplier = 1;

    if (randomEvent) {
      if (randomEvent.impactType === 'TRAFFIC') trafficMultiplier = randomEvent.impactValue;
      if (randomEvent.impactType === 'CONVERSION') convMultiplier = randomEvent.impactValue;
      if (randomEvent.impactType === 'COST') costMultiplier = randomEvent.impactValue;
      // Note: events added to state below
    }

    const finalTraffic = totalTraffic * trafficMultiplier;
    const finalConv = baseConv * convMultiplier;
    const orders = Math.floor(finalTraffic * finalConv);
    const revenue = orders * profile.baseAOV;

    // 3. Costs & Profit
    const adsCost = state.decisions.adsSpend * costMultiplier;
    const grossMarginPercent = profile.baseMargin + model.marginAdd;
    const grossMarginValue = revenue * grossMarginPercent;
    
    const variableCosts = (orders * 50) + (state.decisions.freeShipping ? orders * 100 : 0);
    const totalOperatingCosts = adsCost + state.decisions.uxInvestment + state.decisions.logisticsImprovement + model.fixedCost + platform.monthlyFee + variableCosts;
    
    const netProfit = grossMarginValue - totalOperatingCosts;
    const cac = orders > 0 ? adsCost / orders : 0;
    const cashFlow = prevMetrics.cashFlow + netProfit;
    const ltv = profile.baseAOV * 3; // Simplified

    const newMetrics: Metrics = {
      week: state.currentWeek,
      traffic: finalTraffic,
      conversionRate: finalConv,
      avgOrderValue: profile.baseAOV,
      revenue,
      cac,
      grossMargin: grossMarginValue,
      netProfit,
      churnRate: 0.05,
      customerSat: 0.8 + (state.decisions.logisticsImprovement / 10000),
      adsBudget: state.decisions.adsSpend,
      cashFlow,
      ltv,
      returns: orders * profile.returns
    };

    // AI Feedback
    const feedback = await getMarketFeedback(state.config, newMetrics, state.decisions, state.currentWeek);
    setMarketFeedback(feedback);

    setState(prev => ({
      ...prev,
      currentWeek: prev.currentWeek + 1,
      metricsHistory: [...prev.metricsHistory, newMetrics],
      events: randomEvent ? [randomEvent as Event] : [],
    }));

    setIsLoading(false);
  };

  // --- Render Helpers ---

  if (!state.config) {
    return <SetupWizard onComplete={handleStart} />;
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-slate-900 text-slate-400 p-6 flex flex-col border-r border-slate-800">
        <div className="mb-10">
          <h2 className="text-white text-xl font-bold flex items-center gap-2">
            <Globe className="text-indigo-400" /> E-Master
          </h2>
          <p className="text-xs mt-1 text-slate-500 uppercase font-semibold">Simulator v3.1</p>
        </div>

        <nav className="flex-1 space-y-2">
          <button 
            onClick={() => setShowLeaderboard(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${!showLeaderboard ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <BarChart3 size={20} /> Dashboard
          </button>
          <button 
            onClick={() => setShowLeaderboard(true)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${showLeaderboard ? 'bg-indigo-600 text-white' : 'hover:bg-slate-800'}`}
          >
            <Award size={20} /> Ranking Global
          </button>
        </nav>

        <div className="mt-auto pt-6 border-t border-slate-800">
          <div className="p-4 bg-slate-800 rounded-xl">
            <p className="text-xs uppercase text-slate-500 font-bold mb-1">Semana Actual</p>
            <p className="text-2xl font-bold text-white">{state.currentWeek} <span className="text-sm font-normal text-slate-400">/ {MAX_WEEKS}</span></p>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 bg-slate-50 overflow-y-auto p-4 md:p-10 pb-32">
        {showLeaderboard ? (
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Ranking de Equipos</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-slate-500 uppercase text-xs font-bold border-b">
                  <tr>
                    <th className="px-6 py-4">Equipo</th>
                    <th className="px-6 py-4">Modelo</th>
                    <th className="px-6 py-4">Ventas Totales</th>
                    <th className="px-6 py-4">Net Profit</th>
                    <th className="px-6 py-4">ROI Publicidad</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr className="bg-indigo-50/30">
                    <td className="px-6 py-4 font-bold text-slate-900">{state.config.name} (Tú)</td>
                    <td className="px-6 py-4">{state.config.businessModel}</td>
                    <td className="px-6 py-4 font-mono">${currentMetrics.revenue.toLocaleString()}</td>
                    <td className="px-6 py-4 font-mono text-green-600 font-bold">${currentMetrics.netProfit.toLocaleString()}</td>
                    <td className="px-6 py-4">{(currentMetrics.revenue / (currentMetrics.adsBudget || 1)).toFixed(2)}x</td>
                  </tr>
                  {[
                    { name: 'GrowthHacking Ltd', model: 'Dropshipping', sales: 450000, profit: 120000, roi: 3.5 },
                    { name: 'EcoGadgets', model: 'B2C Inventory', sales: 320000, profit: 95000, roi: 4.1 },
                    { name: 'SwiftServices', model: 'Subscription', sales: 280000, profit: -12000, roi: 1.2 },
                  ].map((team, i) => (
                    <tr key={i} className="hover:bg-slate-50">
                      <td className="px-6 py-4 font-semibold text-slate-700">{team.name}</td>
                      <td className="px-6 py-4 text-slate-500">{team.model}</td>
                      <td className="px-6 py-4 font-mono">${team.sales.toLocaleString()}</td>
                      <td className="px-6 py-4 font-mono text-green-600">${team.profit.toLocaleString()}</td>
                      <td className="px-6 py-4">{team.roi}x</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto space-y-8">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-3xl font-bold text-slate-900">{state.config.name}</h1>
                <p className="text-slate-500 flex items-center gap-2">
                  <span className="px-2 py-0.5 bg-slate-200 rounded text-xs font-bold uppercase">{state.config.productType}</span>
                  • {state.config.businessModel} • {state.config.platform}
                </p>
              </div>
              <div className="flex items-center gap-4 bg-white px-6 py-3 rounded-2xl shadow-sm border border-slate-200">
                <div className="text-right">
                  <p className="text-xs font-bold text-slate-400 uppercase">Caja Disponible</p>
                  <p className={`text-xl font-mono font-bold ${currentMetrics.cashFlow < 10000 ? 'text-red-600' : 'text-slate-900'}`}>
                    ${currentMetrics.cashFlow.toLocaleString()}
                  </p>
                </div>
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                  <DollarSign size={20} />
                </div>
              </div>
            </header>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard 
                title="Revenue (Semanal)" 
                value={`$${currentMetrics.revenue.toLocaleString()}`} 
                trend={currentMetrics.revenue > 0 ? 12 : 0} 
                icon={<TrendingUp size={24} />} 
              />
              <MetricCard 
                title="Visitantes" 
                value={currentMetrics.traffic.toLocaleString()} 
                trend={8} 
                icon={<Users size={24} />} 
              />
              <MetricCard 
                title="Tasa Conversión" 
                value={`${(currentMetrics.conversionRate * 100).toFixed(2)}%`} 
                trend={2} 
                icon={<ShoppingCart size={24} />} 
              />
              <MetricCard 
                title="CAC" 
                value={`$${currentMetrics.cac.toFixed(2)}`} 
                trend={-4} 
                icon={<BarChart3 size={24} />} 
              />
            </div>

            {/* AI Insights & Events */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-200 flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-amber-50 rounded-lg text-amber-600"><AlertTriangle size={20} /></div>
                  <h3 className="font-bold text-slate-800 text-lg">Market AI Insights</h3>
                </div>
                {marketFeedback ? (
                  <p className="text-slate-600 italic text-lg leading-relaxed">
                    "{marketFeedback}"
                  </p>
                ) : (
                  <p className="text-slate-400">Analizando el mercado... ejecuta una ronda para ver sugerencias estratégicas.</p>
                )}
              </div>

              <div className="bg-indigo-900 p-8 rounded-2xl shadow-xl text-white relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-indigo-200 font-bold uppercase text-xs tracking-widest mb-4">Noticias de última hora</h3>
                  {state.events.length > 0 ? (
                    <div>
                      <h4 className="text-xl font-bold mb-2">{state.events[0].title}</h4>
                      <p className="text-indigo-200/80">{state.events[0].description}</p>
                    </div>
                  ) : (
                    <p className="text-indigo-300">No hay eventos significativos esta semana. Mercado estable.</p>
                  )}
                </div>
                <div className="absolute top-[-20%] right-[-10%] opacity-10 scale-150 rotate-12">
                  <Globe size={200} />
                </div>
              </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <TrendingUp className="text-indigo-500" size={18} /> Histórico de Revenue & Profit
                </h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={state.metricsHistory}>
                      <defs>
                        <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                          <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="week" stroke="#94a3b8" />
                      <YAxis stroke="#94a3b8" />
                      <Tooltip 
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                      />
                      <Area type="monotone" dataKey="revenue" stroke="#4f46e5" fillOpacity={1} fill="url(#colorRev)" strokeWidth={3} />
                      <Area type="monotone" dataKey="netProfit" stroke="#10b981" fillOpacity={0} strokeWidth={2} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <Users className="text-indigo-500" size={18} /> Análisis de Embudo
                </h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={[currentMetrics]}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="week" hide />
                      <YAxis />
                      <Tooltip cursor={{fill: 'transparent'}} />
                      <Legend />
                      <Bar dataKey="traffic" name="Visitas" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={60} />
                      <Bar dataKey="revenue" name="Ingresos ($)" fill="#10b981" radius={[8, 8, 0, 0]} barSize={60} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Decisions Form */}
            <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">Decisiones Gerenciales - Semana {state.currentWeek}</h3>
                  <p className="text-slate-500">Ajusta tu estrategia antes de ejecutar la siguiente ronda.</p>
                </div>
                <div className="hidden md:flex items-center gap-2 text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg uppercase">
                  <Settings size={16} /> Panel de Control
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                {/* Marketing */}
                <div className="space-y-6">
                  <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest border-b pb-2">Marketing</h4>
                  <div>
                    <label className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                      Ads Spend Semanal <span>${state.decisions.adsSpend.toLocaleString()}</span>
                    </label>
                    <input 
                      type="range" min="0" max="50000" step="500"
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      value={state.decisions.adsSpend}
                      onChange={e => setState({...state, decisions: {...state.decisions, adsSpend: Number(e.target.value)}})}
                    />
                  </div>
                  <div>
                    <label className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                      Fuerza de SEO <span>{state.decisions.seoFocus} / 10</span>
                    </label>
                    <input 
                      type="range" min="1" max="10" step="1"
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                      value={state.decisions.seoFocus}
                      onChange={e => setState({...state, decisions: {...state.decisions, seoFocus: Number(e.target.value)}})}
                    />
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input 
                      type="checkbox" className="w-5 h-5 accent-indigo-600"
                      checked={state.decisions.remarketing}
                      onChange={e => setState({...state, decisions: {...state.decisions, remarketing: e.target.checked}})}
                    />
                    <span className="text-sm font-bold text-slate-700">Activar Remarketing (+20% tráfico cualificado)</span>
                  </label>
                </div>

                {/* Operations & Product */}
                <div className="space-y-6">
                  <h4 className="text-sm font-black text-slate-400 uppercase tracking-widest border-b pb-2">Operaciones & Producto</h4>
                  <div>
                    <label className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                      Inversión Logística <span>${state.decisions.logisticsImprovement.toLocaleString()}</span>
                    </label>
                    <input 
                      type="range" min="0" max="10000" step="500"
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                      value={state.decisions.logisticsImprovement}
                      onChange={e => setState({...state, decisions: {...state.decisions, logisticsImprovement: Number(e.target.value)}})}
                    />
                  </div>
                  <div>
                    <label className="flex justify-between text-sm font-bold text-slate-700 mb-2">
                      UX & Diseño <span>${state.decisions.uxInvestment.toLocaleString()}</span>
                    </label>
                    <input 
                      type="range" min="0" max="15000" step="500"
                      className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-teal-600"
                      value={state.decisions.uxInvestment}
                      onChange={e => setState({...state, decisions: {...state.decisions, uxInvestment: Number(e.target.value)}})}
                    />
                  </div>
                  <label className="flex items-center gap-3 cursor-pointer select-none">
                    <input 
                      type="checkbox" className="w-5 h-5 accent-teal-600"
                      checked={state.decisions.freeShipping}
                      onChange={e => setState({...state, decisions: {...state.decisions, freeShipping: e.target.checked}})}
                    />
                    <span className="text-sm font-bold text-slate-700">Ofrecer Envío Gratis (+15% Conv, -$$ margen)</span>
                  </label>
                </div>

                {/* Summary Panel */}
                <div className="bg-slate-50 p-6 rounded-2xl border border-dashed border-slate-300 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Resumen de Costos Semanales</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between text-slate-600"><span>Marketing:</span> <span>${(state.decisions.adsSpend).toLocaleString()}</span></div>
                      <div className="flex justify-between text-slate-600"><span>Estructura:</span> <span>${(MODEL_MODIFIERS[state.config.businessModel].fixedCost + PLATFORM_PROFILES[state.config.platform].monthlyFee).toLocaleString()}</span></div>
                      <div className="flex justify-between text-slate-600"><span>Inv. Tech/Ops:</span> <span>${(state.decisions.uxInvestment + state.decisions.logisticsImprovement).toLocaleString()}</span></div>
                      <div className="pt-2 border-t border-slate-200 flex justify-between font-bold text-slate-900 text-lg">
                        <span>Total Gasto:</span> 
                        <span>${(state.decisions.adsSpend + state.decisions.uxInvestment + state.decisions.logisticsImprovement + MODEL_MODIFIERS[state.config.businessModel].fixedCost + PLATFORM_PROFILES[state.config.platform].monthlyFee).toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                  
                  <p className="text-xs text-slate-500 mt-4 italic">El presupuesto se descontará del saldo total una vez ejecutada la ronda.</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Persistent Call to Action */}
      {!showLeaderboard && (
        <div className="fixed bottom-0 left-0 right-0 md:left-64 bg-white/80 backdrop-blur-md border-t border-slate-200 p-4 z-50 flex justify-center items-center shadow-2xl">
          <div className="max-w-4xl w-full flex items-center justify-between">
            <div className="hidden sm:block">
              <span className="text-sm font-bold text-slate-500 uppercase">Fase Actual: Gestión de Crecimiento</span>
            </div>
            <button 
              onClick={calculateNextRound}
              disabled={isLoading || state.currentWeek > MAX_WEEKS}
              className="bg-indigo-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all flex items-center gap-3 disabled:opacity-50"
            >
              {isLoading ? (
                <>
                  <RefreshCw className="animate-spin" /> Procesando Mercado...
                </>
              ) : (
                <>
                  Ejecutar Semana {state.currentWeek} <ChevronRight />
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
