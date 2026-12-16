import { EmailTemplateContent } from '../types/index.js';

export function getEmail10(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Último contato: Diagnóstico técnico personalizado para a ${empresa}`;
  const ctaUrl = process.env.DEFAULT_CTA_URL || 'https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20agendar%20nosso%20diagnóstico%20técnico.';

  const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
    <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg" alt="Domingos Guerra — Confiabilidade Industrial" style="max-height: 50px; width: auto; display: block; margin-bottom: 12px;" />
    <h2 style="color: #13293D; margin: 0; font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Domingos Guerra — Confiabilidade Industrial</h2>
    <p style="color: #D96B27; margin: 4px 0 0 0; font-size: 12px; font-weight: 600;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Enviei algumas mensagens anteriores abordando como nossas soluções em janelas JIT, vibração, cabos especiais e conformidade NR-10 podem elevar a performance da <strong>${empresa}</strong>.</p>

  <p>Como imagino que sua rotina seja extremamente dinâmica, este será meu último e-mail desta sequência para não sobrecarregar sua caixa de entrada.</p>

  <p>Deixo nossos canais abertos e à disposição caso precisem de suporte especializado em engenharia preditiva e proteção de ativos no futuro. Sucesso contínuo nos projetos da <strong>${empresa}</strong>!</p>

  <!-- Botão CTA Clicável -->
  <div style="text-align: center; margin: 32px 0;">
    <a href="${ctaUrl}" target="_blank" style="background-color: #D96B27; color: #FFFFFF; padding: 12px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; font-family: 'Montserrat', sans-serif; display: inline-block; box-shadow: 0 4px 6px rgba(217, 107, 39, 0.2);">
      Agendar Conversa com Engenharia
    </a>
  </div>

  <p>Forte abraço e ótimos negócios!</p>

  <div style="margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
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

Enviei algumas mensagens anteriores abordando como nossas soluções em janelas JIT, vibração, cabos especiais e conformidade NR-10 podem elevar a performance da ${empresa}.

Como imagino que sua rotina seja extremamente dinâmica, este será meu último e-mail desta sequência para não sobrecarregar sua caixa de entrada.

Deixo nossos canais abertos e à disposição caso precisem de suporte especializado em engenharia preditiva e proteção de ativos no futuro. Sucesso contínuo nos projetos da ${empresa}!

Para agendar uma conversa com nossa engenharia, acesse: ${ctaUrl}

Forte abraço e ótimos negócios!

Atenciosamente,
Domingos Drumond Guerra
Diretor Técnico | Domingos Guerra — Confiabilidade Industrial
  `.trim();

  return { subject, bodyHtml, bodyText };
}
