import { EmailTemplateContent } from '../types/index.js';

export function getEmail07(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Diagnóstico precoce de falhas em máquinas rotativas na ${empresa}`;
  const ctaUrl = process.env.DEFAULT_CTA_URL || 'https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20análise%20de%20vibração.';

  const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
    <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg" alt="Domingos Guerra — Confiabilidade Industrial" style="max-height: 50px; width: auto; display: block; margin-bottom: 12px;" />
    <h2 style="color: #13293D; margin: 0; font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Domingos Guerra — Confiabilidade Industrial</h2>
    <p style="color: #D96B27; margin: 4px 0 0 0; font-size: 12px; font-weight: 600;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Além da integridade elétrica, a saúde mecânica das máquinas rotativas (motores, bombas, compressores e ventiladores) é o coração pulsante da produção na <strong>${empresa}</strong>.</p>

  <p>Nossa engenharia aplica soluções avançadas em análise de vibração e acelerômetros de alta precisão, detectando desbalanceamentos, desalinhamentos e falhas em rolamentos meses antes de qualquer sintoma perceptível.</p>

  <p>Antecipar-se à quebra mecânica evita danos colaterais caríssimos ao eixo e assegura a máxima disponibilidade operacional do parque fabril.</p>

  <!-- Botão CTA Clicável -->
  <div style="text-align: center; margin: 32px 0;">
    <a href="${ctaUrl}" target="_blank" style="background-color: #D96B27; color: #FFFFFF; padding: 12px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; font-family: 'Montserrat', sans-serif; display: inline-block; box-shadow: 0 4px 6px rgba(217, 107, 39, 0.2);">
      Conhecer Soluções de Vibração
    </a>
  </div>

  <p>Como é feito o monitoramento dinâmico das máquinas críticas na <strong>${empresa}</strong> hoje?</p>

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

Além da integridade elétrica, a saúde mecânica das máquinas rotativas (motores, bombas, compressores e ventiladores) é o coração pulsante da produção na ${empresa}.

Nossa engenharia aplica soluções avançadas em análise de vibração e acelerômetros de alta precisão, detectando desbalanceamentos, desalinhamentos e falhas em rolamentos meses antes de qualquer sintoma perceptível.

Antecipar-se à quebra mecânica evita danos colaterais caríssimos ao eixo e assegura a máxima disponibilidade operacional do parque fabril.

Para conhecer nossas soluções de vibração, acesse: ${ctaUrl}

Como é feito o monitoramento dinâmico das máquinas críticas na ${empresa} hoje?

Atenciosamente,
Domingos Drumond Guerra
Diretor Técnico | Domingos Guerra — Confiabilidade Industrial
  `.trim();

  return { subject, bodyHtml, bodyText };
}
