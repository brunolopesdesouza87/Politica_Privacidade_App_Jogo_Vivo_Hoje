export interface PolicyConfig {
  appName: string;
  contactEmail: string;
  updateDate: string;
  developerName: string;
  adType: 'admob' | 'admob_and_others' | 'none';
  useAnalytics: boolean;
  collectDeviceIdentifier: boolean;
  retentionPeriod: string;
  hasInAppPurchases: boolean;
  appType: 'free' | 'freemium' | 'paid';
}

export const initialConfig: PolicyConfig = {
  appName: "Jogo ao Vivo Hoje",
  contactEmail: "brunuslife@gmail.com",
  updateDate: "1 de Junho de 2026",
  developerName: "Brunus Developer",
  adType: "admob",
  useAnalytics: true,
  collectDeviceIdentifier: true,
  retentionPeriod: "6 meses ou enquanto necessário para o fornecimento dos anúncios",
  hasInAppPurchases: false,
  appType: "free"
};

export interface PolicySection {
  id: string;
  title: string;
  markdownContent: string;
  htmlContent: string;
}

// Generates sections for visual, markdown, and HTML views
export function generatePolicySections(config: PolicyConfig): PolicySection[] {
  const {
    appName,
    contactEmail,
    updateDate,
    developerName,
    adType,
    useAnalytics,
    collectDeviceIdentifier,
    retentionPeriod,
    appType,
  } = config;

  const appTypeName = appType === 'free' ? 'gratuito' : appType === 'freemium' ? 'gratuito com compras no aplicativo' : 'pago';

  return [
    {
      id: "introducao",
      title: "1. Informações Gerais e Aceite",
      markdownContent: `Esta Política de Privacidade governa o aplicativo **${appName}**, desenvolvido por **${developerName}**. O aplicativo é oferecido como um serviço **${appTypeName}** e foi projetado para ser distribuído na plataforma Google Play Store.

Ao baixar, instalar e utilizar o **${appName}**, você concorda com a coleta e o uso de informações em relação a esta política. As informações que coletamos são usadas para fornecer e melhorar o serviço através da exibição de anúncios pertinentes e diagnóstico do aplicativo. Não usaremos ou compartilharemos suas informações com ninguém, exceto conforme descrito nesta Política de Privacidade.

Se decidir utilizá-lo, você concorda com as regras de coleta de informações listadas abaixo.`,
      htmlContent: `<p>Esta Política de Privacidade governa o aplicativo <strong>${appName}</strong>, desenvolvido por <strong>${developerName}</strong>. O aplicativo é oferecido como um serviço <strong>${appTypeName}</strong> e foi projetado para ser distribuído na plataforma Google Play Store.</p>
<p>Ao baixar, instalar e utilizar o <strong>${appName}</strong>, você concorda com a coleta e o uso de informações em relação a esta política. As informações que coletamos são usadas para fornecer e melhorar o serviço através da exibição de anúncios pertinentes e diagnóstico do aplicativo. Não usaremos ou compartilharemos suas informações com ninguém, exceto conforme descrito nesta Política de Privacidade.</p>
<p>Se decidir utilizá-lo, você concorda com as regras de coleta de informações listadas abaixo.</p>`
    },
    {
      id: "tipo-esportes",
      title: "2. Natureza do Serviço (Futebol e Jogos ao Vivo)",
      markdownContent: `O aplicativo **${appName}** fornece informações em tempo real sobre partidas de futebol, transmissões, estatísticas, tabelas e notícias esportivas. 

**Nota de Isenção de Responsabilidade:** O aplicativo atua como um indexador ou agregador de informações públicas do mundo dos esportes. Não hospedamos transmissões de vídeo diretamente protegidas por direitos autorais, e respeitamos estritamente as diretrizes da Google Play Store sobre direitos intelectuais de canais de transmissão de futebol e torneios de futebol.`,
      htmlContent: `<p>O aplicativo <strong>${appName}</strong> fornece informações em tempo real sobre partidas de futebol, transmissões, estatísticas, tabelas e notícias esportivas.</p>
<p><strong>Nota de Isenção de Responsabilidade:</strong> O aplicativo atua como um indexador ou agregador de informações públicas do mundo dos esportes. Não hospedamos transmissões de vídeo diretamente protegidas por direitos autorais, e respeitamos estritamente as diretrizes da Google Play Store sobre direitos intelectuais de canais de transmissão de futebol e torneios de futebol.</p>`
    },
    {
      id: "coleta-de-dados",
      title: "3. Coleta e Uso de Informações",
      markdownContent: `Para uma melhor experiência de uso e em conformidade com as regras da Google Play, podemos exigir que você nos forneça certas informações de identificação não pessoal.

${collectDeviceIdentifier ? `* **Identificadores de Dispositivo:** Coletamos e processamos identificadores de publicidade instalados de fábrica no seu dispositivo (como o Google Advertising ID - GAID) para que possamos fornecer anúncios relevantes através das redes de publicidade.
* **Dados de Uso do Aparelho:** Informações técnicas sobre o tipo do seu dispositivo móvel, versão do sistema operacional, IDs de hardware únicos e dados sobre engajamento dentro do aplicativo (telas visualizadas, notícias de jogos selecionadas, etc.).` : `* **Dados Técnicos Básicos:** Coletamos apenas informações não identificáveis para diagnóstico de erros e manutenção operacional para o sistema Android.`}

Estas informações não são utilizadas para identificar diretamente o usuário por nome ou dados sensíveis em nossos sistemas de armazenamento local.`,
      htmlContent: `<p>Para uma melhor experiência de uso e em conformidade com as regras da Google Play, podemos exigir que você nos forneça certas informações de identificação não pessoal.</p>
<ul>
${collectDeviceIdentifier ? `  <li><strong>Identificadores de Dispositivo:</strong> Coletamos e processamos identificadores de publicidade instalados de fábrica no seu dispositivo (como o Google Advertising ID - GAID) para que possamos fornecer anúncios relevantes através das redes de publicidade.</li>
  <li><strong>Dados de Uso do Aparelho:</strong> Informações técnicas sobre o tipo do seu dispositivo móvel, versão do sistema operacional, IDs de hardware únicos e dados sobre engajamento dentro do aplicativo (telas visualizadas, notícias de jogos selecionadas, etc.).</li>` : `  <li><strong>Dados Técnicos Básicos:</strong> Coletamos apenas informações não identificáveis para diagnóstico de erros e manutenção operacional para o sistema Android.</li>`}
</ul>
<p>Estas informações não são utilizadas para identificar diretamente o usuário por nome ou dados sensíveis em nossos sistemas de armazenamento local.</p>`
    },
    {
      id: "servicos-terceiros",
      title: "4. Serviços de Terceiros e AdMob",
      markdownContent: `O aplicativo utiliza serviços de terceiros que podem coletar informações usadas para identificá-lo nos termos de suas próprias políticas aplicáveis.

Abaixo está a listagem dos principais parceiros de serviços integrados ao **${appName}** e os links para as suas respectivas Políticas de Privacidade:

${adType !== 'none' ? `* **Google AdMob:** Usado para monetizar o aplicativo mostrando anúncios no rodapé, tela cheia ou conteúdo patrocinado sobre futebol. Coleta identificadores de publicidade do usuário para veiculação de anúncios.  
  [Visualizar Política de Privacidade do Google AdMob](https://support.google.com/admob/answer/6128543?hl=pt-BR)` : ""}
* **Google Play Services:** Fundamental para a infraestrutura técnica do aplicativo Android.  
  [Visualizar Política de Privacidade do Google Play Services](https://policies.google.com/privacy)
${useAnalytics ? `* **Google Analytics para Firebase:** Usado para entender como os usuários navegam e usam as guias de jogos ao vivo.  
  [Visualizar Política de Privacidade do Firebase](https://firebase.google.com/support/privacy)` : ""}

Recomendamos que você leia atentamente as políticas destes terceiros para entender como eles utilizam seus dados técnicos de publicidade.`,
      htmlContent: `<p>O aplicativo utiliza serviços de terceiros que podem coletar informações usadas para identificá-lo nos termos de suas próprias políticas aplicáveis.</p>
<p>Abaixo está a listagem dos principais parceiros de serviços integrados ao <strong>${appName}</strong> e os links para as suas respectivas Políticas de Privacidade:</p>
<ul>
${adType !== 'none' ? `  <li><strong>Google AdMob:</strong> Usado para monetizar o aplicativo mostrando anúncios no rodapé, tela cheia ou conteúdo patrocinado sobre futebol. Coleta identificadores de publicidade do usuário para veiculação de anúncios. <br>
  <a href="https://support.google.com/admob/answer/6128543?hl=pt-BR" target="_blank" rel="noopener noreferrer">Visualizar Política de Privacidade do Google AdMob</a></li>` : ""}
  <li><strong>Google Play Services:</strong> Fundamental para a infraestrutura técnica do aplicativo Android. <br>
  <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Visualizar Política de Privacidade do Google Play Services</a></li>
${useAnalytics ? `  <li><strong>Google Analytics para Firebase:</strong> Usado para entender como os usuários navegam e usam as guias de jogos ao vivo. <br>
  <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">Visualizar Política de Privacidade do Firebase</a></li>` : ""}
</ul>
<p>Recomendamos que você leia atentamente as políticas destes terceiros para entender como eles utilizam seus dados técnicos de publicidade.</p>`
    },
    {
      id: "cookies",
      title: "5. Cookies e Tecnologias de Anúncios",
      markdownContent: `Cookies são pequenos arquivos com uma quantidade reduzida de dados que são comumente usados como identificadores anônimos exclusivos. No âmbito de aplicativos para dispositivos móveis, em vez de cookies de navegadores tradicionais, são utilizadas tecnologias nativas de SDKs como identificadores móveis.

O **${appName}** não cria cookies de forma direta em seu código-fonte local de armazenamento persistente. No entanto, o SDK do **Google AdMob** integrado para monetização pode empregar tecnologias de rastreamento de anúncios para otimizar exibições, gerar campanhas contextuais ou personalizadas de futebol/esportes, e prevenir fraudes e spams publicitários.

Você pode optar por limitar a personalização de anúncios ou redefinir o seu Identificador de Publicidade (Ad ID) acessando o painel de configurações do seu sistema operacional Android em **Configurações > Google > Anúncios** nas opções de privacidade de anúncios.`,
      htmlContent: `<p>Cookies são pequenos arquivos com uma quantidade reduzida de dados que são comumente usados como identificadores anônimos exclusivos. No âmbito de aplicativos para dispositivos móveis, em vez de cookies de navegadores tradicionais, são utilizadas tecnologias nativas de SDKs como identificadores móveis.</p>
<p>O <strong>${appName}</strong> não cria cookies de forma direta em seu código-fonte local de armazenamento persistente. No entanto, o SDK do <strong>Google AdMob</strong> integrado para monetização pode empregar tecnologias de rastreamento de anúncios para otimizar exibições, gerar campanhas contextuais ou personalizadas de futebol/esportes, e prevenir fraudes e spams publicitários.</p>
<p>Você pode optar por limitar a personalização de anúncios ou redefinir o seu Identificador de Publicidade (Ad ID) acessando o painel de configurações do seu sistema operacional Android em <strong>Configurações > Google > Anúncios</strong> nas opções de privacidade de anúncios.</p>`
    },
    {
      id: "lgpd-brasil",
      title: "6. Direitos dos Usuários (LGPD & GDPR)",
      markdownContent: `Em total respeito à **Lei Geral de Proteção de Dados (LGPD)** do Brasil e ao Regulamento Geral sobre a Proteção de Dados (GDPR) da União Europeia, asseguramos aos nossos usuários o controle sobre seus dados coletados:

* **Direito de Redefinição e Exclusão:** Como coletamos majoritariamente o ID de publicidade móvel, o usuário pode a qualquer momento redefinir e desativar a coleta de publicidade personalizada diretamente nos menus do Android.
* **Transparência:** Garantimos transparência absoluta sobre quais SDKs estão no aplicativo de futebol (Google AdMob, etc.).
* **Consentimento de Anúncios (Europa/UK):** Apresentamos uma tela de conformidade do Google UMP (User Messaging Platform) aos usuários em jurisdições que exigem consentimento expresso antes de exibir qualquer anúncio sob a marca AdMob.

Quaisquer dúvidas ou solicitações em relação a esta política e à LGPD podem ser enviadas diretamente para o nosso canal de e-mail em **${contactEmail}**.`,
      htmlContent: `<p>Em total respeito à <strong>Lei Geral de Proteção de Dados (LGPD)</strong> do Brasil e ao Regulamento Geral sobre a Proteção de Dados (GDPR) da União Europeia, asseguramos aos nossos usuários o controle sobre seus dados coletados:</p>
<ul>
  <li><strong>Direito de Redefinição e Exclusão:</strong> Como coletamos majoritariamente o ID de publicidade móvel, o usuário pode a qualquer momento redefinir e desativar a coleta de publicidade personalizada diretamente nos menus do Android.</li>
  <li><strong>Transparência:</strong> Garantimos transparência absoluta sobre quais SDKs estão no aplicativo de futebol (Google AdMob, etc.).</li>
  <li><strong>Consentimento de Anúncios (Europa/UK):</strong> Apresentamos uma tela de conformidade do Google UMP (User Messaging Platform) aos usuários em jurisdições que exigem consentimento expresso antes de exibir qualquer anúncio sob a marca AdMob.</li>
</ul>
<p>Quaisquer dúvidas ou solicitações em relação a esta política e à LGPD podem ser enviadas diretamente para o nosso canal de e-mail em <strong>${contactEmail}</strong>.</p>`
    },
    {
      id: "seguranca",
      title: "7. Segurança e Retenção",
      markdownContent: `Valorizamos a sua confiança em nos fornecer seus dados técnicos essenciais. Portanto, nos esforçamos para usar meios comercialmente aceitáveis de protegê-los. Lembramos, contudo, que nenhum método de transmissão pela Internet ou método de armazenamento eletrônico é 100% seguro e confiável, e não podemos garantir sua segurança absoluta.

Os identificadores coletados pelo Google AdMob são retidos temporariamente pela rede de anúncios pelo período padrão necessário de **${retentionPeriod}**, visando a entrega técnica de anúncios dinâmicos e conformidade com políticas antifraude.`,
      htmlContent: `<p>Valorizamos a sua confiança em nos fornecer seus dados técnicos essenciais. Portanto, nos esforçamos para usar meios comercialmente aceitáveis de protegê-los. Lembramos, contudo, que nenhum método de transmissão pela Internet ou método de armazenamento eletrônico é 100% seguro e confiável, e não podemos garantir sua segurança absoluta.</p>
<p>Os identificadores coletados pelo Google AdMob são retidos temporariamente pela rede de anúncios pelo período padrão necessário de <strong>${retentionPeriod}</strong>, visando a entrega técnica de anúncios dinâmicos e conformidade com políticas antifraude.</p>`
    },
    {
      id: "privacidade-infantil",
      title: "8. Privacidade de Crianças (COPPA)",
      markdownContent: `Estes serviços não se dirigem a pessoas menores de 13 anos de idade de maneira intencional. Não coletamos intencionalmente informações de identificação pessoal de crianças menores de 13 anos.

Se você é pai ou responsável e sabe que seu filho nos forneceu dados de navegação, por favor, entre em contato através do e-mail **${contactEmail}** para que possamos adotar as medidas necessárias imediatas e interromper qualquer entrega de anúncios personalizados para este dispositivo móvel.`,
      htmlContent: `<p>Estes serviços não se dirigem a pessoas menores de 13 anos de idade de maneira intencional. Não coletamos intencionalmente informações de identificação pessoal de crianças menores de 13 anos.</p>
<p>Se você é pai ou responsável e sabe que seu filho nos forneceu dados de navegação, por favor, entre em contato através do e-mail <strong>${contactEmail}</strong> para que possamos adotar as medidas necessárias imediatas e interromper qualquer entrega de anúncios personalizados para este dispositivo móvel.</p>`
    },
    {
      id: "alteracoes",
      title: "9. Alterações nesta Política de Privacidade",
      markdownContent: `Podemos atualizar nossa Política de Privacidade de tempos em tempos para refletir mudanças regulatórias do Google Play Console ou melhorias técnicas. Dessa forma, é recomendável que você revise esta página periodicamente para verificar quaisquer atualizações ou alterações.

Esta política é efetiva e foi atualizada em **${updateDate}**. Todas as alterações entram em vigor imediatamente após sua publicação oficial nesta página de suporte técnico.`,
      htmlContent: `<p>Podemos atualizar nossa Política de Privacidade de tempos em tempos para refletir mudanças regulatórias do Google Play Console ou melhorias técnicas. Dessa forma, é recomendável que você revise esta página periodicamente para verificar quaisquer atualizações ou alterações.</p>
<p>Esta política é efetiva e foi atualizada em <strong>${updateDate}</strong>. Todas as alterações entram em vigor imediatamente após sua publicação oficial nesta página de suporte técnico.</p>`
    },
    {
      id: "contato",
      title: "10. Fale Conosco e Suporte",
      markdownContent: `Se você tiver dúvidas, sugestões ou solicitações relativas aos seus dados de publicidade e políticas do app **${appName}**, sinta-se à vontade para nos contatar.

* **Canal de E-mail Responsável:** [${contactEmail}](mailto:${contactEmail})
* **Desenvolvedor:** ${developerName}
* **Assunto no E-mail:** Privacidade - Jogo ao Vivo Hoje

Responderemos a todos os pedidos de esclarecimento técnico sobre a proteção de dados o mais breve possível.`,
      htmlContent: `<p>Se você tiver dúvidas, sugestões ou solicitações relativas aos seus dados de publicidade e políticas do app <strong>${appName}</strong>, sinta-se à vontade para nos contatar.</p>
<ul>
  <li><strong>Canal de E-mail Responsável:</strong> <a href="mailto:${contactEmail}">${contactEmail}</a></li>
  <li><strong>Desenvolvedor:</strong> ${developerName}</li>
  <li><strong>Assunto no E-mail:</strong> Privacidade - Jogo ao Vivo Hoje</li>
</ul>
<p>Responderemos a todos os pedidos de esclarecimento técnico sobre a proteção de dados o mais breve possível.</p>`
    }
  ];
}

export function compileToMarkdown(config: PolicyConfig): string {
  const sections = generatePolicySections(config);
  let md = `# Política de Privacidade\n\n`;
  md += `**Aplicativo:** ${config.appName}\n`;
  md += `**Última Atualização:** ${config.updateDate}\n`;
  md += `**Desenvolvedor:** ${config.developerName}\n`;
  md += `**E-mail de Contato:** ${config.contactEmail}\n\n`;
  md += `---\n\n`;

  sections.forEach((section) => {
    md += `## ${section.title}\n\n${section.markdownContent}\n\n`;
  });

  return md;
}

export function compileToHTML(config: PolicyConfig): string {
  const sections = generatePolicySections(config);
  let html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Política de Privacidade - ${config.appName}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; line-height: 1.6; color: #333; max-width: 800px; margin: 0 auto; padding: 20px; background-color: #fafafa; }
        h1 { color: #1a56db; border-bottom: 2px solid #eaeaea; padding-bottom: 10px; }
        h2 { color: #111827; margin-top: 30px; border-bottom: 1px solid #f3f4f6; padding-bottom: 8px; }
        p, li { font-size: 15px; color: #4b5563; }
        a { color: #2563eb; text-decoration: none; }
        a:hover { text-decoration: underline; }
        .meta-box { background: #f3f4f6; border-radius: 8px; padding: 15px; margin-bottom: 30px; font-size: 14px; border-left: 4px solid #1a56db; }
        .footer { text-align: center; margin-top: 50px; font-size: 12px; color: #9ca3af; border-top: 1px solid #eaeaea; padding-top: 20px; }
        ul { padding-left: 20px; }
        li { margin-bottom: 10px; }
    </style>
</head>
<body>

    <h1>Política de Privacidade</h1>
    
    <div class="meta-box">
        <strong>Aplicativo:</strong> ${config.appName}<br>
        <strong>Última Atualização:</strong> ${config.updateDate}<br>
        <strong>Desenvolvedor:</strong> ${config.developerName}<br>
        <strong>Contato:</strong> <a href="mailto:${config.contactEmail}">${config.contactEmail}</a>
    </div>

`;

  sections.forEach((section) => {
    html += `    <!-- ${section.id} -->\n    <h2>${section.title}</h2>\n    ${section.htmlContent.split('\n').map(line => '    ' + line).join('\n')}\n\n`;
  });

  html += `    <div class="footer">
        Este documento foi gerado para cumprir com as diretrizes do Google Play Console, AdMob e LGPD.<br>
        &copy; ${new Date().getFullYear()} ${config.developerName}. Todos os direitos reservados.
    </div>

</body>
</html>`;

  return html;
}
