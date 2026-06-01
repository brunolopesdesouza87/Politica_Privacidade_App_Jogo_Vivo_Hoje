import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Eye, Copy, Sliders, Smartphone, AlertOctagon, HelpCircle, FileText, CheckCircle } from 'lucide-react';
import { HeroSection } from './components/HeroSection';
import { Customizer } from './components/Customizer';
import { PolicyVisual } from './components/PolicyVisual';
import { CodeExport } from './components/CodeExport';
import { PlayStoreGuide } from './components/PlayStoreGuide';
import { PolicyConfig, initialConfig, generatePolicySections, compileToHTML } from './types';

export default function App() {
  const [config, setConfig] = useState<PolicyConfig>(initialConfig);
  const [activeTab, setActiveTab] = useState<'visual' | 'code' | 'guide'>('visual');

  // Compute sections dynamically based on state
  const sections = useMemo(() => generatePolicySections(config), [config]);

  // Handle downloading policy as index.html file
  const handleDownloadHTML = () => {
    const htmlContent = compileToHTML(config);
    const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'politica_privacidade_jogo_ao_vivo_hoje.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col antialiased selection:bg-indigo-500 selection:text-white">
      {/* Interactive Hero Banner */}
      <HeroSection appName={config.appName} updateDate={config.updateDate} />

      {/* Main Content Grid */}
      <main className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10 flex-1">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Interative Customizer Controls */}
          <div className="lg:col-span-1 space-y-6">
            <div className="sticky top-6 space-y-6">
              <Customizer config={config} onChange={setConfig} />

              {/* Quick Summary Info Card */}
              <div className="rounded-3xl border border-slate-200 bg-white p-5 space-y-3 shadow-2xs">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-indigo-600 shrink-0" />
                  <p className="text-xs font-bold text-slate-800 uppercase tracking-wide">Status da Política</p>
                </div>
                <div className="grid grid-cols-2 gap-3 text-xs leading-normal">
                  <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">Play Store</span>
                    <strong className="text-indigo-700 font-bold mt-0.5 block">Pronta</strong>
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-3 border border-slate-100">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold tracking-wider">AdMob Ads</span>
                    <strong className="text-indigo-700 font-bold mt-0.5 block">Pronta</strong>
                  </div>
                </div>

                <button
                  onClick={handleDownloadHTML}
                  type="button"
                  id="dl_html_btn"
                  className="w-full mt-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs py-2.5 px-4 transition-all duration-200 shadow-xs flex items-center justify-center gap-2 active:scale-98 cursor-pointer"
                >
                  <FileText className="h-4 w-4" />
                  Baixar HTML da Política
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Viewers, Exporters & Manual Guides */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* View Selector Tabs */}
            <div className="border-b border-slate-200 flex flex-wrap gap-2">
              <button
                onClick={() => setActiveTab('visual')}
                type="button"
                id="main_tab_visual"
                className={`py-3 px-4 font-display font-bold text-sm tracking-wide border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'visual'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                }`}
              >
                <Eye className="h-4 w-4" />
                Leitor da Política
              </button>
              <button
                onClick={() => setActiveTab('code')}
                type="button"
                id="main_tab_code"
                className={`py-3 px-4 font-display font-bold text-sm tracking-wide border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'code'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                }`}
              >
                <Copy className="h-4 w-4" />
                Copiar Markdown / HTML
              </button>
              <button
                onClick={() => setActiveTab('guide')}
                type="button"
                id="main_tab_guide"
                className={`py-3 px-4 font-display font-bold text-sm tracking-wide border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                  activeTab === 'guide'
                    ? 'border-indigo-600 text-indigo-700'
                    : 'border-transparent text-slate-500 hover:text-slate-800 hover:border-slate-300'
                }`}
              >
                <HelpCircle className="h-4 w-4" />
                Como Subir no Play Console?
              </button>
            </div>

            {/* Tab Swappers with animations */}
            <div className="pt-2">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === 'visual' && (
                    <PolicyVisual sections={sections} config={config} />
                  )}

                  {activeTab === 'code' && (
                    <CodeExport config={config} />
                  )}

                  {activeTab === 'guide' && (
                    <PlayStoreGuide appName={config.appName} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

          </div>

        </div>
      </main>

      {/* Styled Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 mt-12 bg-radial from-slate-50 to-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-sm font-semibold text-slate-700 font-display">
            Politica de Privacidade para {config.appName}
          </p>
          <p className="text-xs text-slate-400 max-w-xl mx-auto leading-relaxed">
            Este gerador e visualizador de políticas é uma ferramenta de conformidade técnica para simplificar a publicação na Google Play Store. Certifique-se sempre de manter seu e-mail de suporte ativo para atender requisições de usuários sob a LGPD brasileira.
          </p>
          <p className="text-[11px] text-slate-400 pt-2">
            &copy; {new Date().getFullYear()} {config.developerName}. Todos os direitos reservados.
          </p>
        </div>
      </footer>
    </div>
  );
}
