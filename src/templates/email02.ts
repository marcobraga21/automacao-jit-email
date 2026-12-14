import { EmailTemplateContent } from '../types/index.js';

export function getEmail02(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Seguindo contato: Soluções escaláveis para a ${empresa}`;

  const bodyHtml = `
<div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto;">
  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Espero que sua semana na <strong>${empresa}</strong> esteja sendo produtiva.</p>

  <p>Na minha mensagem anterior, mencionei como nossa abordagem de automação pode acelerar entregas e eliminar tarefas manuais repetitivas.</p>

  <p>Empresas do setor têm alcançado reduções de até 40% no tempo de processamento operacional após estruturarem fluxos integrados com o Google Workspace e ferramentas baseadas em nuvem.</p>
  <p>Gostaria de compartilhar um breve estudo de caso de como aplicamos isso na prática. Poderia me indicar qual o melhor dia desta semana para um papo rápido de 10 minutos?</p>

  <p style="margin-top: 24px;">
    Um abraço,<br>
    <strong>Equipe de Parcerias e Inovação</strong>
  </p>
</div>
  `.trim();

  const bodyText = `
Olá, ${destinatario},

Espero que sua semana na ${empresa} esteja sendo produtiva.

Na minha mensagem anterior, mencionei como nossa abordagem de automação pode acelerar entregas e eliminar tarefas manuais repetitivas.

Empresas do setor têm alcançado reduções de até 40% no tempo de processamento operacional após estruturarem fluxos integrados com o Google Workspace e ferramentas baseadas em nuvem.

Gostaria de compartilhar um breve estudo de caso de como aplicamos isso na prática. Poderia me indicar qual o melhor dia desta semana para um papo rápido de 10 minutos?

Um abraço,
Equipe de Parcerias e Inovação
  `.trim();

  return { subject, bodyHtml, bodyText };
}
