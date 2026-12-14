import { EmailTemplateContent } from '../types/index.js';

export function getEmail04(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Ideias rápidas para otimizar fluxos na ${empresa}`;

  const bodyHtml = `
<div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto;">
  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Enviei alguns e-mails anteriores sobre como podemos ajudar a <strong>${empresa}</strong> a escalar seus processos de automação e integração de dados.</p>

  <p>Se este não for o momento ideal ou se houver outra pessoa na <strong>${empresa}</strong> cuidando dessa área de engenharia e novos projetos, você poderia me redirecionar?</p>

  <p>Caso contrário, adoraria apresentar uma demonstração de 10 minutos esta semana.</p>

  <p style="margin-top: 24px;">
    Atenciosamente,<br>
    <strong>Equipe de Parcerias e Inovação</strong>
  </p>
</div>
  `.trim();

  const bodyText = `
Olá, ${destinatario},

Enviei alguns e-mails anteriores sobre como podemos ajudar a ${empresa} a escalar seus processos de automação e integração de dados.

Se este não for o momento ideal ou se houver outra pessoa na ${empresa} cuidando dessa área de engenharia e novos projetos, você poderia me redirecionar?

Caso contrário, adoraria apresentar uma demonstração de 10 minutos esta semana.

Atenciosamente,
Equipe de Parcerias e Inovação
  `.trim();

  return { subject, bodyHtml, bodyText };
}
