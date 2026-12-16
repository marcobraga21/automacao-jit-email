import { EmailTemplateContent } from '../types/index.js';

export function getEmail02(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Seguindo contato: Confiabilidade e Proteção de Ativos na ${empresa}`;

  const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
  <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <h2 style="color: #13293D; margin: 0; font-size: 20px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Domingos Guerra — Confiabilidade Industrial</h2>
    <p style="color: #D96B27; margin: 4px 0 0 0; font-size: 12px; font-weight: 600;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Espero que sua semana na <strong>${empresa}</strong> esteja sendo produtiva.</p>

  <p>Na minha mensagem anterior, destaquei como nossa abordagem em engenharia preditiva pode eliminar paradas não programadas e proteger ativos críticos.</p>

  <p>Indústrias que implementam <strong>Janelas de Inspeção Termográfica (JIT)</strong> e monitoramento avançado de vibração alcançam reduções expressivas em custos de manutenção e conformidade rigorosa com normas como a NR-10.</p>

  <p>Gostaria de compartilhar um breve estudo de caso de como aplicamos essas tecnologias na prática. Poderia me indicar qual o melhor dia desta semana para um papo rápido de 10 minutos?</p>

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

Espero que sua semana na ${empresa} esteja sendo produtiva.

Na minha mensagem anterior, destaquei como nossa abordagem em engenharia preditiva pode eliminar paradas não programadas e proteger ativos críticos.

Indústrias que implementam Janelas de Inspeção Termográfica (JIT) e monitoramento avançado de vibração alcançam reduções expressivas em custos de manutenção e conformidade rigorosa com normas como a NR-10.

Gostaria de compartilhar um breve estudo de caso de como aplicamos essas tecnologias na prática. Poderia me indicar qual o melhor dia desta semana para um papo rápido de 10 minutos?

Atenciosamente,
Domingos Drumond Guerra
Diretor Técnico | Domingos Guerra — Confiabilidade Industrial
  `.trim();

  return { subject, bodyHtml, bodyText };
}
