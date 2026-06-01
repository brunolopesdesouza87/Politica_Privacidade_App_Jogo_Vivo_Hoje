import { Shield, Sparkles, AlertCircle, Info, Landmark, HelpCircle, Mail, KeyRound, Lock, ArrowUpRight } from 'lucide-react';
import { PolicyConfig } from '../types';
import { motion } from 'motion/react';

interface BentoDashboardProps {
  config: PolicyConfig;
}

export function BentoDashboard({ config }: BentoDashboardProps) {
  const {
    appName,
    developerName,
    contactEmail,
    adType,
    useAnalytics,
    collectDeviceIdentifier,
    retentionPeriod,
    appType,
  } = config;

  const appTypeName = appType === 'free' ? 'gratuito' : appType === 'freemium' ? 'gratuito com compras' : 'pago';

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-10">
      
      {/* 1. Main Intro Card (col-span-8 row-span-2) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="md:col-span-8 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col justify-center min-h-[220px]"
      >
        <div className="bg-indigo-50 w-12 h-12 rounded-full flex items-center justify-center mb-4 text-indigo-600">
          <Shield className="w-6 h-6" />
        </div>
        <h2 className="text-xl font-bold text-slate-800 mb-2 font-display">
          Compromisso com a Transparência
        </h2>
        <p className="text-slate-600 leading-relaxed text-sm">
          Nós do canal do aplicativo <strong>{appName}</strong> desenvolvido por <strong>{developerName}</strong> valorizamos a sua privacidade. Esta política descreve de forma clara e limpa como coletamos e usamos informações para fornecer a melhor experiência esportiva e de futebol no Android. Ao usar este serviço {appTypeName}, você concorda com as práticas descritas no documento ao lado.
        </p>
      </motion.div>

      {/* 2. AdMob / Third Party Highlight (col-span-4 row-span-3) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="md:col-span-4 bg-gradient-to-br from-indigo-600 to-violet-700 text-white rounded-3xl p-6 shadow-md flex flex-col justify-between min-h-[300px]"
      >
        <div>
          <div className="flex justify-between items-start mb-4">
            <span className="px-3 py-1 bg-indigo-500/50 backdrop-blur-xs rounded-full text-[10px] font-extrabold uppercase tracking-widest text-indigo-100 border border-indigo-400/25">
              Rede de Anúncios
            </span>
            <Sparkles className="w-6 h-6 text-indigo-200 opacity-80" />
          </div>
          <h2 className="text-2xl font-black mb-3 font-display uppercase tracking-tight">
            Monetização & AdMob
          </h2>
          <p className="text-indigo-100 text-sm leading-relaxed">
            {adType !== 'none' ? (
              <>
                Utilizamos o SDK do <strong>Google AdMob</strong> para monetizar o aplicativo. Estes parceiros podem processar identificadores de publicidade (como o Android Advertising ID) para personalizar anúncios esportivos e analisar o tráfego de partidas de futebol.
              </>
            ) : (
              <>
                Este aplicativo está configurado no momento <strong>sem exibição de anúncios</strong> de terceiros. Caso seja ativada a monetização futura, atualizaremos esta cláusula sob as diretrizes do Google AdMob.
              </>
            )}
          </p>
        </div>
        
        <div className="mt-4 pt-4 border-t border-indigo-500/30 text-[11px] text-indigo-200/90 italic">
          Em total conformidade com as exigências técnicas do Google Play Services.
        </div>
      </motion.div>

      {/* 3. Data Collection Card (col-span-4) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="md:col-span-4 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs"
      >
        <h3 className="text-xs font-bold text-slate-400 uppercase mb-4 tracking-widest font-display">
          Dados Coletados
        </h3>
        <ul className="space-y-4">
          <li className="flex items-start">
            <div className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5 mr-3 shrink-0" />
            <p className="text-xs text-slate-600">
              {collectDeviceIdentifier ? (
                <><strong>Identificadores Móveis:</strong> ID de publicidade automática (GAID) do sistema Android.</>
              ) : (
                <><strong>IDs Técnicos:</strong> Apenas dados anônimos locais sem fins publicitários.</>
              )}
            </p>
          </li>
          <li className="flex items-start">
            <div className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5 mr-3 shrink-0" />
            <p className="text-xs text-slate-600">
              {useAnalytics ? (
                <><strong>Análise de Engajamento:</strong> Visualização de placares, canais e estatísticas pelo Firebase.</>
              ) : (
                <><strong>Eventos Básicos:</strong> Logs padrão de erros de carregamento técnico do aplicativo.</>
              )}
            </p>
          </li>
          <li className="flex items-start">
            <div className="w-2 h-2 rounded-full bg-indigo-600 mt-1.5 mr-3 shrink-0" />
            <p className="text-xs text-slate-600">
              <strong>Localização Geral:</strong> IP transmitido para entrega regionalizada de canais de futebol.
            </p>
          </li>
        </ul>
      </motion.div>

      {/* 4. User Rights Card (col-span-4) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.3 }}
        className="md:col-span-4 bg-slate-900 text-white rounded-3xl p-6 flex flex-col justify-between"
      >
        <div>
          <h3 className="text-indigo-400 font-bold text-xs uppercase mb-3 tracking-widest font-display">
            Seus Direitos (LGPD)
          </h3>
          <p className="text-slate-300 text-xs leading-relaxed">
            Você possui controle total sobre os seus dados de publicidade por meio das configurações de privacidade integradas ao seu dispositivo Android.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 mt-4">
          <span className="text-[9px] font-semibold bg-slate-800 text-slate-300 px-2 py-1 rounded-sm border border-slate-700">
            Redefinir GAID
          </span>
          <span className="text-[9px] font-semibold bg-slate-800 text-slate-300 px-2 py-1 rounded-sm border border-slate-700">
            Opt-out de Ads
          </span>
        </div>
      </motion.div>

      {/* 5. Contact & Security Card (col-span-4) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        className="md:col-span-4 bg-emerald-50 rounded-3xl p-5 border border-emerald-150 flex items-center justify-between"
      >
        <div className="space-y-1">
          <h4 className="text-emerald-800 font-extrabold text-sm font-display">Segurança Ativa</h4>
          <p className="text-emerald-600 text-[10px] uppercase font-bold tracking-tight">
            Retenção temporária: {retentionPeriod.split(' ou ')[0]}
          </p>
        </div>
        <div className="bg-emerald-500 text-white p-2.5 rounded-2xl shadow-xs">
          <Lock className="w-5 h-5" />
        </div>
      </motion.div>

      {/* 6. Footer / Legal Info (col-span-12) */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.5 }}
        className="md:col-span-12 bg-white rounded-3xl p-6 border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div className="flex items-center gap-3">
          <div className="bg-indigo-50 text-indigo-600 p-2 rounded-xl">
            <Mail className="w-4 h-4" />
          </div>
          <div className="text-xs text-slate-500">
            Para dúvidas de privacidade ou solicitações de exclusão de dados, contate:
            <a href={`mailto:${contactEmail}`} className="block text-indigo-600 font-extrabold hover:underline">
              {contactEmail}
            </a>
          </div>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-[10px] text-slate-400 leading-normal uppercase font-bold tracking-wider">
            Canal de Suporte Jurídico e Técnico ao Android<br />
            © {new Date().getFullYear()} Jogo ao Vivo Hoje.
          </p>
        </div>
      </motion.div>

    </div>
  );
}
