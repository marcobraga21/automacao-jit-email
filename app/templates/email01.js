"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEmail01 = getEmail01;
function getEmail01(empresa, destinatario) {
    const subject = `Excelência operacional e confiabilidade de ativos na ${empresa}`;
    const ctaUrl = process.env.DEFAULT_CTA_URL || 'https://wa.me/5531996704619?text=Olá,%20Domingos,%20gostaria%20de%20conversar%20sobre%20as%20soluções%20preditivas%20da%20Domingos%20Guerra.';
    const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
  <div style="border-bottom: 3px solid #D96B27; padding-bottom: 8px; margin-bottom: 20px;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg" alt="Domingos Guerra — Confiabilidade Industrial" style="width: 260px; height: auto; display: block; margin: 0;" />
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Espero que este e-mail o(a) encontre em um excelente momento à frente das operações da <strong>${empresa}</strong>.</p>

  <p>Meu nome é Domingos Guerra, especialista em confiabilidade industrial e engenharia preditiva. Acompanho a relevância da <strong>${empresa}</strong> no setor e decidi estabelecer este primeiro contato de forma direta e transparente.</p>

  <p>Nossa atuação é voltada a apoiar equipes de engenharia e manutenção na prevenção de falhas em ativos críticos, otimizando a disponibilidade operacional e garantindo total alinhamento com as exigências técnicas e o rigor da nova NR-10.</p>

  <!-- Botão CTA Clicável -->
  <div style="text-align: center; margin: 32px 0;">
    <a href="${ctaUrl}" target="_blank" style="background-color: #D96B27; color: #FFFFFF; padding: 14px 32px; text-decoration: none; border-radius: 6px; font-weight: 600; font-family: 'Montserrat', sans-serif; display: inline-block; box-shadow: 0 4px 10px rgba(217, 107, 39, 0.3);">
      CONVERSAR COM A ENGENHARIA
    </a>
  </div>

  <p>Se fizer sentido para sua agenda, teremos muito prazer em trocar experiências sobre os desafios de manutenção da <strong>${empresa}</strong> em uma breve conversa de 15 minutos.</p>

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

Espero que este e-mail o(a) encontre em um excelente momento à frente das operações da ${empresa}.

Meu nome é Domingos Guerra, especialista em confiabilidade industrial e engenharia preditiva. Acompanho a relevância da ${empresa} no setor e decidi estabelecer este primeiro contato de forma direta e transparente.

Nossa atuação é voltada a apoiar equipes de engenharia e manutenção na prevenção de falhas em ativos críticos, otimizando a disponibilidade operacional e garantindo total alinhamento com as exigências técnicas e o rigor da nova NR-10.

Para conversar com a engenharia, acesse: ${ctaUrl}

Se fizer sentido para sua agenda, teremos muito prazer em trocar experiências sobre os desafios de manutenção da ${empresa} em uma breve conversa de 15 minutos.

Atenciosamente,
Domingos Guerra
Consultor em Soluções Preditivas | Domingos Guerra — Confiabilidade Industrial
E-mail: domingos.guerra@domingosguerra.com.br | WhatsApp: (31) 99670-4619
  `.trim();
    return { subject, bodyHtml, bodyText };
}
