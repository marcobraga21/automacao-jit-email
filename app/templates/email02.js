"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEmail02 = getEmail02;
function getEmail02(empresa, destinatario) {
    const subject = `Boas Festas e um 2027 de Máxima Confiabilidade na ${empresa}`;
    const ctaUrl = process.env.DEFAULT_CTA_URL || 'https://wa.me/5531996704619?text=Olá,%20Domingos,%20feliz%20natal!%20Gostaria%20de%20conversar%20sobre%20as%20soluções%20preditivas%20para%202027.';
    const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
  <div style="border-bottom: 3px solid #D96B27; padding-bottom: 8px; margin-bottom: 20px;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg" alt="Domingos Guerra — Confiabilidade Industrial" style="width: 260px; height: auto; display: block; margin: 0;" />
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Neste encerramento de ciclo, queremos agradecer pela parceria ao longo deste ano e desejar um <strong>Feliz Natal e um 2027 de máxima confiabilidade e segurança</strong> para toda a equipe da <strong>${empresa}</strong>.</p>

  <p>Aproveitamos para nos apresentar formalmente como sua parceira estratégica em <strong>soluções em confiabilidade industrial e engenharia preditiva</strong>, protegendo pessoas, ativos e garantindo a continuidade operacional da sua planta.</p>

  <!-- Inclusão do Card de Natal e Ano Novo -->
  <div style="text-align: center; margin: 28px 0;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/CARDS_REFERENCIAS/02_Cartao_Natal_AnoNovo_JIT_Tematico_1x1.jpg" alt="Cartão Natal e Ano Novo JIT" style="max-width: 100%; width: 440px; height: auto; border-radius: 8px; box-shadow: 0 6px 16px rgba(0,0,0,0.1); border: 1px solid #e2e8f0; display: inline-block;" />
  </div>

  <!-- Botão CTA Clicável -->
  <div style="text-align: center; margin: 32px 0;">
    <a href="${ctaUrl}" target="_blank" style="background-color: #D96B27; color: #FFFFFF; padding: 14px 32px; text-decoration: none; border-radius: 6px; font-weight: 600; font-family: 'Montserrat', sans-serif; display: inline-block; box-shadow: 0 4px 10px rgba(217, 107, 39, 0.3);">
      Falar com Domingos Guerra (WhatsApp)
    </a>
  </div>

  <p>Seguimos juntos protegendo pessoas e ativos no novo ano! Conte conosco para elevar o padrão preditivo da <strong>${empresa}</strong>.</p>

  <div style="margin-top: 32px; border-top: 1px solid #e2e8f0; padding-top: 16px;">
    <p style="margin: 0; color: #13293D; font-weight: bold;">Domingos Guerra</p>
    <p style="margin: 2px 0; color: #2B303A; font-size: 13px;">Consultor em Soluções Preditivas | <strong>Domingos Guerra — Confiabilidade Industrial</strong></p>
    <p style="margin: 2px 0; color: #718096; font-size: 12px;">E-mail: domingos.guerra@domingosguerra.com.br | WhatsApp: (31) 99670-4619</p>
  </div>
</div>
  `.trim();
    const bodyText = `
DOMINGOS GUERRA — CONFIABILIDADE INDUSTRIAL
Consultor em Soluções Preditivas

Olá, ${destinatario},

Neste encerramento de ciclo, queremos agradecer pela parceria ao longo deste ano e desejar um Feliz Natal e um 2027 de máxima confiabilidade e segurança para toda a equipe da ${empresa}.

Aproveitamos para nos apresentar formalmente como sua parceira estratégica em soluções em confiabilidade industrial e engenharia preditiva, protegendo pessoas, ativos e garantindo a continuidade operacional da sua planta.

Para contato via WhatsApp, acesse: ${ctaUrl}

Seguimos juntos protegendo pessoas e ativos no novo ano! Conte conosco para elevar o padrão preditivo da ${empresa}.

Atenciosamente,
Domingos Guerra
Consultor em Soluções Preditivas | Domingos Guerra — Confiabilidade Industrial
E-mail: domingos.guerra@domingosguerra.com.br | WhatsApp: (31) 99670-4619
  `.trim();
    return { subject, bodyHtml, bodyText };
}
