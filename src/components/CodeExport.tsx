import { useState } from 'react';
import { Copy, Check, FileCode, Command, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PolicyConfig, compileToMarkdown, compileToHTML } from '../types';

interface CodeExportProps {
  config: PolicyConfig;
}

export function CodeExport({ config }: CodeExportProps) {
  const [activeTab, setActiveTab] = useState<'markdown' | 'html'>('markdown');
  const [copied, setCopied] = useState(false);

  const markdownCode = compileToMarkdown(config);
  const htmlCode = compileToHTML(config);
  const currentCode = activeTab === 'markdown' ? markdownCode : htmlCode;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCode);
    setCopied(true);
    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl border border-slate-200 bg-white shadow-xs overflow-hidden">
        {/* Card Header & Format Selector Tabs */}
        <div className="flex flex-col sm:flex-row items-slate sm:items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4 gap-4">
          <div className="flex items-center gap-2">
            <FileCode className="h-5 w-5 text-indigo-600" />
            <div>
              <h3 className="font-display font-bold text-slate-800">Exportar Código Gerado</h3>
              <p className="text-xs text-slate-400">Escolha o formato e copie para usar no seu site ou Play Console</p>
            </div>
          </div>
          
          <div className="flex bg-slate-200/60 rounded-xl p-0.5 self-start sm:self-auto">
            <button
              onClick={() => setActiveTab('markdown')}
              type="button"
              id="export_tab_md"
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wider transition-all duration-200 ${
                activeTab === 'markdown'
                  ? 'bg-white text-slate-800 shadow-xs ring-1 ring-black/5'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              Markdown (.md)
            </button>
            <button
              onClick={() => setActiveTab('html')}
              type="button"
              id="export_tab_html"
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wider transition-all duration-200 ${
                activeTab === 'html'
                  ? 'bg-white text-slate-800 shadow-xs ring-1 ring-black/5'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              HTML (.html)
            </button>
          </div>
        </div>

        {/* Dynamic Action Bar */}
        <div className="flex justify-between items-center px-6 py-3 bg-slate-900 border-b border-slate-800 text-slate-400 text-xs">
          <span className="font-mono text-[10px] tracking-wider text-slate-500 font-semibold uppercase">
            {activeTab === 'markdown' ? 'MARKDOWN SOURCE CODE' : 'HTML LANDING DOCUMENT'}
          </span>
          <button
            onClick={handleCopy}
            type="button"
            id="copy_code_btn"
            className="flex items-center gap-1.5 rounded-lg bg-indigo-600 text-white font-semibold px-4 py-1.5 transition-all hover:bg-indigo-500 active:scale-95"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" />
                <span>Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Copiar Código</span>
              </>
            )}
          </button>
        </div>

        {/* Code Display Area */}
        <div className="relative">
          <textarea
            readOnly
            id="code_textarea"
            value={currentCode}
            className="w-full h-96 bg-slate-950 p-6 text-indigo-300 font-mono text-xs leading-relaxed overflow-y-auto outline-hidden border-0 resize-none focus:ring-0"
          />
        </div>
      </div>

      {/* Copy-Success Helper Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-5 border border-slate-200 rounded-3xl bg-white space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="h-4 w-4 text-indigo-600" />
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">Como usar o Markdown?</h4>
          </div>
          <p className="text-xs text-slate-600 leading-normal">
            1. Perfeito para hospedar no <strong>GitHub/GitLab Pages</strong> ou em canais estáticos.
          </p>
          <p className="text-xs text-slate-600 leading-normal">
            2. Crie um arquivo chamado <code className="bg-slate-100 text-pink-600 rounded px-1 py-0.5">politica.md</code> em seu repositório de suporte e o link estará pronto.
          </p>
        </div>

        <div className="p-5 border border-slate-200 rounded-3xl bg-white space-y-2">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 className="h-4 w-4 text-indigo-600" />
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wide">Como usar o HTML?</h4>
          </div>
          <p className="text-xs text-slate-600 leading-normal">
            1. Perfeito para colocar no seu site próprio, no <strong>Blogger, WordPress</strong> ou para hospedar no Google Drive.
          </p>
          <p className="text-xs text-slate-600 leading-normal">
            2. Salve o código em um arquivo <code className="bg-slate-100 text-pink-600 rounded px-1 py-0.5">politica.html</code> para carregar no seu servidor web.
          </p>
        </div>
      </div>
    </div>
  );
}
