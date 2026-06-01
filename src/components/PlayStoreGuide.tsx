import { CheckSquare, Shield, HelpCircle, Code, HelpCircle as HelpIcon, ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface PlayStoreGuideProps {
  appName: string;
}

export function PlayStoreGuide({ appName }: PlayStoreGuideProps) {
  return (
    <div className="space-y-6">
      {/* Introduction Card */}
      <div className="bg-gradient-to-r from-indigo-600 to-violet-700 text-white p-6 rounded-3xl shadow-xs">
        <h3 className="font-display font-extrabold text-lg sm:text-xl">Guia Completo de Publicação na Google Play</h3>
        <p className="text-xs text-indigo-100 mt-1 max-w-2xl">
          Siga estas instruções passo a passo para garantir que o seu aplicativo <strong>"{appName}"</strong> seja aprovado rapidamente na revisão da Google Play Store e as suas impressões de anúncios do <strong>Google AdMob</strong> funcionem corretamente.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Step 1 */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 font-display">1</span>
            <h4 className="font-display font-bold text-slate-800 text-sm">Hospedar e Obter Link</h4>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            AdMob e Google Play exigem que sua política de privacidade esteja acessível através de uma <strong>URL pública direta</strong> que carregue sem autenticação ou logins.
          </p>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 space-y-1">
            <p className="text-xs font-semibold text-slate-700">Alternativas para Hospedar:</p>
            <ul className="list-disc pl-4 text-[11px] text-slate-500 space-y-1">
              <li><strong>GitHub Pages:</strong> Crie um repositório gratuito e suba o arquivo <code className="bg-indigo-50 text-indigo-700 px-1 py-0.5 rounded">index.html</code> que você copiou da aba de HTML.</li>
              <li><strong>Blogger / WordPress:</strong> Crie uma página fixa (fora do feed de posts) e cole o texto.</li>
              <li><strong>Firebase Hosting:</strong> Perfeito para quem já usa Firebase no app.</li>
            </ul>
          </div>
        </div>

        {/* Step 2 */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 font-display">2</span>
            <h4 className="font-display font-bold text-slate-800 text-sm">Play Console: Inserir Link</h4>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Insira o link gerado diretamente no painel do desenvolvedor de seu aplicativo:
          </p>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-[11px] text-slate-500 space-y-1.5">
            <p>1. Acesse o <strong className="text-slate-700">Google Play Console</strong>.</p>
            <p>2. Selecione seu app <strong className="text-slate-700">"{appName}"</strong>.</p>
            <p>3. No menu lateral, role até <strong className="text-slate-700">Conteúdo do App</strong> (último item em Políticas).</p>
            <p>4. Clique em <strong className="text-slate-700">Política de Privacidade</strong> e preencha com a URL pública.</p>
          </div>
        </div>

        {/* Step 3 */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-2xs">
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 font-display">3</span>
            <h4 className="font-display font-bold text-slate-800 text-sm">AdMob: GDPR & Consentimento</h4>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            Se seu público incluir países europeus ou usuários brasileiros sob LGPD, você precisará configurar o formulário de consentimento:
          </p>
          <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-[11px] text-slate-500 space-y-1.5">
            <p>1. Acesse o console do <strong className="text-slate-700">AdMob</strong>.</p>
            <p>2. Clique em <strong className="text-slate-700">Privacidade e mensagens</strong>.</p>
            <p>3. Ative as mensagens de regulamentações como <strong className="text-slate-700">GDPR</strong>.</p>
            <p>4. Vincule o link desta mesma Política de Privacidade na caixa de diálogo de consentimento da mensagem.</p>
          </div>
        </div>
      </div>

      {/* Play Console Data Safety Checklist Detail  */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 space-y-4 shadow-2xs">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-2">
          <CheckSquare className="h-5 w-5 text-indigo-600" />
          <h4 className="font-display font-extrabold text-slate-800 text-base">
            Como responder o formulário de "Segurança dos Dados" (Data Safety) no Play Console
          </h4>
        </div>
        
        <p className="text-xs text-slate-500 max-w-4xl">
          No Play Console, você precisará preencher uma declaração detalhada de segurança dos dados sobre o que o seu app faz. Copiar o texto da política é apenas metade do caminho — você também deve declarar no console as seguintes respostas exatas para estar em total conformidade com o SDK do AdMob:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="border border-slate-100 rounded-2xl p-4 space-y-3 bg-slate-50">
            <p className="font-semibold text-slate-700 border-b border-slate-200 pb-1.5 uppercase tracking-wider text-[10px]">
              Item 1: Coleta de Dispositivo e Outros IDs
            </p>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              <li>Marque <strong className="text-slate-800">SIM</strong> para a pergunta se o aplicativo coleta ou compartilha algum dos tipos de dados do usuário exigidos.</li>
              <li>Abaixo de <strong className="text-slate-800">Identificadores de Dispositivo ou outros IDs</strong>, marque que os dados são <strong className="text-slate-800">Coletados</strong> E <strong className="text-slate-800">Compartilhados</strong>.</li>
            </ul>
          </div>

          <div className="border border-slate-100 rounded-2xl p-4 space-y-3 bg-slate-50">
            <p className="font-semibold text-slate-700 border-b border-slate-200 pb-1.5 uppercase tracking-wider text-[10px]">
              Item 2: Finalidades da Coleta
            </p>
            <ul className="list-disc pl-4 space-y-1 text-slate-600">
              <li>Marque que os dados são transmitidos de forma <strong className="text-slate-800">Criptografada em Trânsito</strong>.</li>
              <li>Marque que os usuários podem <strong className="text-slate-800">solicitar a exclusão</strong> (ou redefinição do ID de anúncio).</li>
              <li>Selecione <strong className="text-slate-800">Publicidade/Monetização</strong> como o motivo da coleta do identificador.</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-2 flex items-center gap-2 justify-center rounded-2xl bg-indigo-50 text-indigo-800 border border-indigo-100 text-xs py-2.5 px-4 font-medium">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" />
          Seguindo estes passos detalhados, o app "Jogo ao Vivo Hoje" estará 100% seguro contra suspensões ou rejeições de políticas.
        </div>
      </div>
    </div>
  );
}
