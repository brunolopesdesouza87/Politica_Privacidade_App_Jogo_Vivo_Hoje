import { useState, useMemo } from 'react';
import { Search, ChevronRight, Hash, Eye, AlertCircle, CheckCircle2 } from 'lucide-react';
import { PolicySection, PolicyConfig } from '../types';
import { BentoDashboard } from './BentoDashboard';

interface PolicyVisualProps {
  sections: PolicySection[];
  config: PolicyConfig;
}

export function PolicyVisual({ sections, config }: PolicyVisualProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);

  // Filter sections by search term (ignoring case & common Portuguese accents)
  const filteredSections = useMemo(() => {
    if (!searchTerm.trim()) return sections;

    const cleanString = (str: string) =>
      str
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '');

    const term = cleanString(searchTerm);

    return sections.filter(
      (sec) =>
        cleanString(sec.title).includes(term) ||
        cleanString(sec.markdownContent).includes(term)
    );
  }, [sections, searchTerm]);

  // Jump to section in document
  const scrollToSection = (id: string) => {
    setActiveSectionId(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="space-y-8">
      {/* Dynamic Bento Grid Dashboard at the top */}
      <div>
        <h3 className="font-display font-black text-xs text-slate-400 uppercase tracking-widest mb-4">
          Resumo Interativo em Formato Bento Grid
        </h3>
        <BentoDashboard config={config} />
      </div>

      {/* Search Header */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-slate-100/50 p-5 rounded-3xl border border-slate-200">
        <div className="flex items-center gap-2">
          <Eye className="h-5 w-5 text-indigo-600" />
          <h3 className="font-display font-bold text-slate-800">Leitor Completo da Política</h3>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
          <input
            type="text"
            id="search_policy"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full rounded-2xl border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:outline-hidden focus:ring-1 focus:ring-indigo-500/30"
            placeholder="Pesquisar na política (ex: AdMob, LGPD)..."
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        {/* Table of Contents for desktop */}
        <aside className="hidden lg:block lg:col-span-1 sticky top-6 space-y-1 max-h-[70vh] overflow-y-auto pr-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-3 mb-2">Índice</p>
          {sections.map((sec) => (
            <button
              key={sec.id}
              type="button"
              id={`toc_${sec.id}`}
              onClick={() => scrollToSection(sec.id)}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-medium transition-all duration-200 flex items-center justify-between group ${
                activeSectionId === sec.id
                  ? 'bg-indigo-550/10 bg-indigo-50 text-indigo-700 font-semibold border-l-4 border-indigo-600 pl-2'
                  : 'text-slate-600 hover:bg-slate-100/50 hover:text-slate-900'
              }`}
            >
              <span className="truncate">{sec.title}</span>
              <ChevronRight className={`h-3.5 w-3.5 transition-transform duration-200 shrink-0 ${
                activeSectionId === sec.id ? 'translate-x-0.5 text-indigo-600' : 'opacity-0 group-hover:opacity-100 text-slate-400'
              }`} />
            </button>
          ))}
        </aside>

        {/* Sections Content Area */}
        <div className="lg:col-span-3 space-y-6">
          {filteredSections.length === 0 ? (
            <div className="text-center py-12 rounded-3xl bg-slate-50 border border-dashed border-slate-200">
              <AlertCircle className="h-8 w-8 text-amber-500 mx-auto mb-2" />
              <p className="text-slate-600 text-sm font-semibold">Nenhuma seção encontrada</p>
              <p className="text-slate-400 text-xs mt-1">Experimente buscar por outros termos como "dados", "cookies" ou "contato".</p>
            </div>
          ) : (
            filteredSections.map((sec) => (
              <article
                key={sec.id}
                id={sec.id}
                onClick={() => setActiveSectionId(sec.id)}
                className={`transition-all duration-300 rounded-3xl p-6 border ${
                  activeSectionId === sec.id
                    ? 'border-indigo-500/40 bg-indigo-50/10 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                  <Hash className="h-4 w-4 text-indigo-500/75 shrink-0" />
                  <h4 className="font-display font-bold text-slate-800 text-base sm:text-lg">
                    {sec.title}
                  </h4>
                </div>
                {/* Visual rich contents with nice list styling */}
                <div className="text-sm text-slate-600 leading-relaxed space-y-4">
                  {sec.markdownContent.split('\n\n').map((paragraph, idx) => {
                    // Check if bullet point
                    if (paragraph.startsWith('* ') || paragraph.startsWith('- ')) {
                      const listItems = paragraph.split('\n').map(li => li.replace(/^[\*\-]\s+/, ''));
                      return (
                        <ul key={idx} className="list-disc pl-5 space-y-2 mt-2">
                          {listItems.map((item, liIdx) => {
                            // Extract title-bold if exists (e.g. **Title:** text)
                            const boldMatch = item.match(/^\*\*(.*?)\*\*(.*)$/);
                            if (boldMatch) {
                              return (
                                <li key={liIdx} className="text-slate-600">
                                  <strong className="text-slate-800">{boldMatch[1]}</strong>
                                  {boldMatch[2]}
                                </li>
                              );
                            }
                            return <li key={liIdx} className="text-slate-600">{item}</li>;
                          })}
                        </ul>
                      );
                    }

                    // Replace simple Markdown inline bold matches (**text**) with HTML elements
                    const boldFormatted = paragraph.split('**').map((part, i) => {
                      if (i % 2 === 1) {
                        return <strong key={i} className="text-indigo-900 font-semibold">{part}</strong>;
                      }
                      return part;
                    });

                    return <p key={idx}>{boldFormatted}</p>;
                  })}
                </div>
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
