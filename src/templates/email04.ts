import { EmailTemplateContent } from '../types/index.js';

export function getEmail04(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Ideias rápidas em engenharia preditiva para a ${empresa}`;

  const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
  <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <h2 style="color: #13293D; margin: 0; font-size: 20px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Domingos Guerra — Confiabilidade Industrial</h2>
    <p style="color: #D96B27; margin: 4px 0 0 0; font-size: 12px; font-weight: 600;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Enviei alguns e-mails anteriores sobre como podemos ajudar a <strong>${empresa}</strong> a elevar a disponibilidade operacional e a segurança com nossas soluções em JIT e instrumentação preditiva.</p>

  <p>Se este não for o momento ideal ou se houver outra pessoa na <strong>${empresa}</strong> cuidando da engenharia de manutenção e confiabilidade, você poderia me redirecionar?</p>

  <p>Caso contrário, adoraria apresentar uma demonstração técnica de 10 minutos esta semana.</p>

  <div style="margin-top: 32px; border-top: 1px solid #e2e8f0; paddingTop: 16px;">
    <p style="margin: 0; color: #13293D; font-weight: bold;">Domingos Drumond Guerra</p>
    <p style="margin: 2px 0; color: #2B303A; font-size: 13px;">Diretor Técnico | <strong>Domingos Guerra — Confiabilidade Industrial</strong></p>
    <p style="margin: 2px 0; color: #718096; font-size: 12px;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>
</div>
  `.trim();

  const bodyText = `
DOMINGOS GUERRA — CONFIABILIDADE INDUSTRIAL
Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos

Olá, ${destinatario},

Enviei alguns e-mails anteriores sobre como podemos ajudar a ${empresa} a elevar a disponibilidade operacional e a segurança com nossas soluções em JIT e instrumentação preditiva.

Se este não for o momento ideal ou se houver outra pessoa na ${empresa} cuidando da engenharia de manutenção e confiabilidade, você poderia me redirecionar?

Caso contrário, adoraria apresentar uma demonstração técnica de 10 minutos esta semana.

Atenciosamente,
Domingos Drumond Guerra
Diretor Técnico | Domingos Guerra — Confiabilidade Industrial
  `.trim();

  return { subject, bodyHtml, bodyText };
}
