import { EmailTemplateContent } from '../types/index.js';

export function getEmail03(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Casos de sucesso em automação e eficiência para a ${empresa}`;

  const bodyHtml = `
<div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto;">
  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Imagino que a rotina na <strong>${empresa}</strong> esteja intensa, por isso serei bem direto.</p>

  <p>Muitas lideranças técnicas com quem conversamos relatam o desafio de manter sistemas legados sincronizados sem impactar a operação diária. Desenvolvemos uma metodologia ágil que conecta planilhas, CRMs, e-mails e APIs em poucas semanas, sem necessidade de reescrever toda a sua infraestrutura.</p>

  <p>Você teria disponibilidade para conversarmos na quarta-feira às 14h ou prefere outro horário?</p>

  <p style="margin-top: 24px;">
    Atenciosamente,<br>
    <strong>Equipe de Parcerias e Inovação</strong>
  </p>
</div>
  `.trim();

  const bodyText = `
Olá, ${destinatario},

Imagino que a rotina na ${empresa} esteja intensa, por isso serei bem direto.

Muitas lideranças técnicas com quem conversamos relatam o desafio de manter sistemas legados sincronizados sem impactar a operação diária. Desenvolvemos uma metodologia ágil que conecta planilhas, CRMs, e-mails e APIs em poucas semanas, sem necessidade de reescrever toda a sua infraestrutura.

Você teria disponibilidade para conversarmos na quarta-feira às 14h ou prefere outro horário?

Atenciosamente,
Equipe de Parcerias e Inovação
  `.trim();

  return { subject, bodyHtml, bodyText };
}
