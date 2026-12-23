"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEmail01 = getEmail01;
function getEmail01(empresa, destinatario) {
    const subject = `Atualização Normativa: Nova NR-10 e Proteção Coletiva na ${empresa}`;
    const ctaUrl = process.env.DEFAULT_CTA_URL || 'https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20as%20Janelas%20JIT%20e%20a%20nova%20NR-10.';
    const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
  <div style="border-bottom: 3px solid #D96B27; padding-bottom: 8px; margin-bottom: 20px;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg" alt="Domingos Guerra — Confiabilidade Industrial" style="width: 260px; height: auto; display: block; margin: 0;" />
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>A segurança elétrica e o cumprimento rigoroso das normas regulamentadoras exigem atenção constante das equipes de engenharia e manutenção na <strong>${empresa}</strong>.</p>

  <p>Preparamos o material visual abaixo detalhando as exigências do <strong>Item 10.4.7 da nova NR-10</strong> sobre proteção coletiva contra arcos elétricos e a adequação imediata com as Janelas JIT:</p>

  <!-- Inclusão do Card no Corpo do E-mail -->
  <div style="text-align: center; margin: 28px 0;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/CARDS_REFERENCIAS/01_Banner_NR10_Vertical.jpg" alt="Card NR-10 JIT" style="max-width: 100%; width: 440px; height: auto; border-radius: 8px; box-shadow: 0 6px 16px rgba(0,0,0,0.1); border: 1px solid #e2e8f0; display: inline-block;" />
  </div>

  <!-- Botão CTA Clicável -->
  <div style="text-align: center; margin: 32px 0;">
    <a href="${ctaUrl}" target="_blank" style="background-color: #D96B27; color: #FFFFFF; padding: 14px 32px; text-decoration: none; border-radius: 6px; font-weight: 600; font-family: 'Montserrat', sans-serif; display: inline-block; box-shadow: 0 4px 10px rgba(217, 107, 39, 0.3);">
      Solicitar Especificação Técnica JIT
    </a>
  </div>

  <p>Se fizer sentido para sua agenda, teremos muito prazer em apresentar uma demonstração de como adequar os painéis da <strong>${empresa}</strong> em uma breve conversa de 15 minutos.</p>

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

A segurança elétrica e o cumprimento rigoroso das normas regulamentadoras exigem atenção constante das equipes de engenharia e manutenção na ${empresa}.

Preparamos um material visual detalhando as exigências do Item 10.4.7 da nova NR-10 sobre proteção coletiva contra arcos elétricos e a adequação imediata com as Janelas JIT.

Para solicitar a especificação técnica JIT, acesse: ${ctaUrl}

Se fizer sentido para sua agenda, teremos muito prazer em apresentar uma demonstração de como adequar os painéis da ${empresa} em uma breve conversa de 15 minutos.

Atenciosamente,
Domingos Drumond Guerra
Diretor Técnico | Domingos Guerra — Confiabilidade Industrial
  `.trim();
    return { subject, bodyHtml, bodyText };
}
