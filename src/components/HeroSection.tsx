import { Shield, Sparkles, AlertCircle, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroSectionProps {
  appName: string;
  updateDate: string;
}

export function HeroSection({ appName, updateDate }: HeroSectionProps) {
  return (
    <header className="border-b border-slate-200 bg-white pt-10 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 uppercase tracking-wider mb-3"
          >
            <Shield className="h-3 w-3" />
            Conformidade Play Store & AdMob
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl sm:text-5xl font-black tracking-tighter text-indigo-700 uppercase font-display"
          >
            {appName}
          </motion.h1>
          <p className="text-slate-500 font-semibold mt-1 font-display">
            Central de Política de Privacidade • Versão 1.0.2
          </p>
        </div>
        
        <div className="flex flex-col gap-3 w-full md:w-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-left md:text-right bg-slate-50 border border-slate-250 p-4 rounded-3xl md:min-w-[200px]"
          >
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-display">Última Atualização</span>
            <p className="text-sm font-extrabold text-slate-700 mt-0.5 flex items-center md:justify-end gap-1.5">
              <Calendar className="h-4 w-4 text-indigo-600" />
              {updateDate}
            </p>
          </motion.div>
        </div>
      </div>
      
      {/* Disclaimer Tip */}
      <div className="mx-auto max-w-7xl mt-6">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex items-start gap-3 rounded-2xl border border-indigo-150 bg-indigo-50/20 p-4 text-left text-xs text-indigo-900"
        >
          <AlertCircle className="h-4 w-4 shrink-0 text-indigo-600 mt-0.5" />
          <div>
            <span className="font-bold">Dica de Customização:</span> Você pode regular as regras, o e-mail de suporte e dados específicos do aplicativo <strong>{appName}</strong> pelo organizador lateral. Os códigos exportados em Markdown e HTML são adaptados imediatamente!
          </div>
        </motion.div>
      </div>
    </header>
  );
}
