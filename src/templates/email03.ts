import { EmailTemplateContent } from '../types/index.js';

export function getEmail03(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `O impacto financeiro de paradas não planejadas na ${empresa}`;
  const ctaUrl = process.env.DEFAULT_CTA_URL || 'https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20avaliar%20a%20redução%20de%20paradas%20na%20nossa%20planta.';

  const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
    <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg" alt="Domingos Guerra — Confiabilidade Industrial" style="max-height: 50px; width: auto; display: block; margin-bottom: 12px;" />
    <h2 style="color: #13293D; margin: 0; font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Domingos Guerra — Confiabilidade Industrial</h2>
    <p style="color: #D96B27; margin: 4px 0 0 0; font-size: 12px; font-weight: 600;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Nos contatos anteriores, conversamos sobre o alinhamento normativo e os pontos cegos térmicos. Hoje, quero abordar um indicador que afeta diretamente o resultado financeiro da <strong>${empresa}</strong>: o custo das paradas não planejadas.</p>

  <p>Estudos de engenharia de manutenção apontam que intervenções corretivas emergenciais chegam a custar até dez vezes mais do que ações preditivas planejadas, além do impacto severo na OEE e nos prazos de entrega.</p>

  <p>Substituir a cultura do "consertar após quebrar" por um monitoramento inteligente de ativos é o divisor de águas entre plantas industriais reativas e líderes de mercado altamente eficientes.</p>

  <!-- Botão CTA Clicável -->
  <div style="text-align: center; margin: 32px 0;">
    <a href="${ctaUrl}" target="_blank" style="background-color: #D96B27; color: #FFFFFF; padding: 12px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; font-family: 'Montserrat', sans-serif; display: inline-block; box-shadow: 0 4px 6px rgba(217, 107, 39, 0.2);">
      Avaliar Eficiência Operacional
    </a>
  </div>

  <p>Qual tem sido o maior gargalo em paradas não programadas na <strong>${empresa}</strong> ultimamente?</p>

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

Nos contatos anteriores, conversamos sobre o alinhamento normativo e os pontos cegos térmicos. Hoje, quero abordar um indicador que afeta diretamente o resultado financeiro da ${empresa}: o custo das paradas não planejadas.

Estudos de engenharia de manutenção apontam que intervenções corretivas emergenciais chegam a custar até dez vezes mais do que ações preditivas planejadas, além do impacto severo na OEE e nos prazos de entrega.

Substituir a cultura do "consertar após quebrar" por um monitoramento inteligente de ativos é o divisor de águas entre plantas industriais reativas e líderes de mercado altamente eficientes.

Para avaliar oportunidades de redução de paradas, acesse: ${ctaUrl}

Qual tem sido o maior gargalo em paradas não programadas na ${empresa} ultimamente?

Atenciosamente,
Domingos Drumond Guerra
Diretor Técnico | Domingos Guerra — Confiabilidade Industrial
  `.trim();

  return { subject, bodyHtml, bodyText };
}
