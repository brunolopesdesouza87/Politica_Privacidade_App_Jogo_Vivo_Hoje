import { Settings, ShieldAlert, BadgeInfo, Mail, User, Sparkles, Smartphone, Landmark, Calendar } from 'lucide-react';
import { PolicyConfig } from '../types';

interface CustomizerProps {
  config: PolicyConfig;
  onChange: (newConfig: PolicyConfig) => void;
}

export function Customizer({ config, onChange }: CustomizerProps) {
  const updateField = (field: keyof PolicyConfig, value: any) => {
    onChange({
      ...config,
      [field]: value,
    });
  };

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-4 mb-6">
        <div className="rounded-2xl bg-indigo-50 p-2.5 text-indigo-600">
          <Settings className="h-5 w-5" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-slate-800 font-display">Personalizar Política</h2>
          <p className="text-xs text-slate-500">Edite os dados abaixo para gerar sua política sob medida</p>
        </div>
      </div>

      <div className="space-y-5">
        {/* App Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Smartphone className="h-3 w-3 text-indigo-600" />
            Nome do Aplicativo
          </label>
          <input
            type="text"
            id="cfg_app_name"
            value={config.appName}
            onChange={(e) => updateField('appName', e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-hidden"
            placeholder="Ex: Jogo ao Vivo Hoje"
          />
        </div>

        {/* Developer / Company Name */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <User className="h-3 w-3 text-indigo-600" />
            Nome do Desenvolvedor / Empresa
          </label>
          <input
            type="text"
            id="cfg_dev_name"
            value={config.developerName}
            onChange={(e) => updateField('developerName', e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-hidden"
            placeholder="Ex: Brunus Developer"
          />
        </div>

        {/* Contact Email */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Mail className="h-3 w-3 text-indigo-600" />
            E-mail de Suporte / Contato
          </label>
          <input
            type="email"
            id="cfg_email"
            value={config.contactEmail}
            onChange={(e) => updateField('contactEmail', e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-hidden"
            placeholder="Ex: contato@app.com"
          />
          <p className="mt-1 text-[11px] text-slate-400">Canal onde os usuários e o Google podem mandar requisições de privacidade.</p>
        </div>

        {/* Update Date */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <Calendar className="h-3 w-3 text-indigo-600" />
            Data de Última Atualização
          </label>
          <input
            type="text"
            id="cfg_date"
            value={config.updateDate}
            onChange={(e) => updateField('updateDate', e.target.value)}
            className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-hidden"
            placeholder="Ex: 1 de Junho de 2026"
          />
        </div>

        {/* App Pricing Mode */}
        <div>
          <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
            Modelo do Aplicativo
          </label>
          <div className="grid grid-cols-3 gap-2">
            {(['free', 'freemium', 'paid'] as const).map((type) => (
              <button
                key={type}
                type="button"
                id={`cfg_apptype_${type}`}
                onClick={() => updateField('appType', type)}
                className={`rounded-xl py-2 text-xs font-semibold border transition-all ${
                  config.appType === type
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700 font-semibold'
                    : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {type === 'free' ? 'Gratuito' : type === 'freemium' ? 'Freemium' : 'Pago'}
              </button>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 pt-4 mt-4 space-y-4">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Regras de Monetização & Dados</h3>

          {/* Ad Type */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Política de Anúncios (Monetização)
            </label>
            <select
              id="cfg_ad_type"
              value={config.adType}
              onChange={(e) => updateField('adType', e.target.value as any)}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/30 focus:outline-hidden"
            >
              <option value="admob">Apenas Google AdMob (Recomendado)</option>
              <option value="admob_and_others">AdMob + Outras Redes</option>
              <option value="none">Nenhum criador de anúncios ativos</option>
            </select>
          </div>

          {/* Collect Mobile Advertising Identifier Toggle */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="cfg_collect_gaid"
              checked={config.collectDeviceIdentifier}
              onChange={(e) => updateField('collectDeviceIdentifier', e.target.checked)}
              className="mt-1 h-4 w-4 rounded-sm border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <div>
              <label htmlFor="cfg_collect_gaid" className="text-sm font-semibold text-slate-700 cursor-pointer">
                Coleta de ID de Publicidade (GAID)
              </label>
              <p className="text-xs text-slate-400">
                Obrigatório para aplicativos com AdMob. Comunica ao usuário que o app lê o Google Advertising ID para otimizar anúncios de futebol.
              </p>
            </div>
          </div>

          {/* Firebase Analytics Toggle */}
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="cfg_use_analytics"
              checked={config.useAnalytics}
              onChange={(e) => updateField('useAnalytics', e.target.checked)}
              className="mt-1 h-4 w-4 rounded-sm border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <div>
              <label htmlFor="cfg_use_analytics" className="text-sm font-semibold text-slate-700 cursor-pointer">
                Usar Google Analytics/Firebase
              </label>
              <p className="text-xs text-slate-400">
                Informa que você analisa estatísticas de engajamento do usuário (telas, cliques, retenção) anonimamente.
              </p>
            </div>
          </div>
        </div>

        {/* Play Store Info Box */}
        <div className="rounded-2xl bg-indigo-50/50 border border-indigo-150 p-4">
          <div className="flex items-start gap-2.5">
            <BadgeInfo className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-indigo-800 uppercase tracking-wide">Dica de Validação</h4>
              <p className="text-xs text-indigo-700 leading-normal mt-1">
                Ao subir o <strong>"Jogo ao Vivo Hoje"</strong> na Play Store, o link desta política preenchida deve ser inserido no menu <strong>Conteúdo do App &gt; Política de Privacidade</strong> do seu Play Console.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
