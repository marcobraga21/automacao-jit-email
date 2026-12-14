import { EmailTemplateContent } from '../types/index.js';

export function getEmail05(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Último contato: Parceria em automação com a ${empresa}`;

  const bodyHtml = `
<div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto;">
  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Tentei contato anteriormente para avaliarmos sinergias em automação de processos na <strong>${empresa}</strong>.</p>

  <p>Como não obtive retorno, imagino que o momento não seja propício. Não pretendo insistir caso não seja prioridade no momento.</p>

  <p>De qualquer forma, deixo nossos canais abertos caso precisem de suporte especializado em arquiteturas escaláveis e integrações no futuro. Sucesso nos projetos da <strong>${empresa}</strong>!</p>

  <p style="margin-top: 24px;">
    Atenciosamente,<br>
    <strong>Equipe de Parcerias e Inovação</strong>
  </p>
</div>
  `.trim();

  const bodyText = `
Olá, ${destinatario},

Tentei contato anteriormente para avaliarmos sinergias em automação de processos na ${empresa}.

Como não obtive retorno, imagino que o momento não seja propício. Não pretendo insistir caso não seja prioridade no momento.

De qualquer forma, deixo nossos canais abertos caso precisem de suporte especializado em arquiteturas escaláveis e integrações no futuro. Sucesso nos projetos da ${empresa}!

Atenciosamente,
Equipe de Parcerias e Inovação
  `.trim();

  return { subject, bodyHtml, bodyText };
}
