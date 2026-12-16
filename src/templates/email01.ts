import { EmailTemplateContent } from '../types/index.js';

export function getEmail01(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Estratégias de confiabilidade e conformidade na ${empresa}`;
  const ctaUrl = process.env.DEFAULT_CTA_URL || 'https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20conversar%20sobre%20confiabilidade%20industrial.';

  const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
    <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg" alt="Domingos Guerra — Confiabilidade Industrial" style="max-height: 50px; width: auto; display: block; margin-bottom: 12px;" />
    <h2 style="color: #13293D; margin: 0; font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Domingos Guerra — Confiabilidade Industrial</h2>
    <p style="color: #D96B27; margin: 4px 0 0 0; font-size: 12px; font-weight: 600;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Espero que este e-mail o(a) encontre em um excelente momento à frente das operações da <strong>${empresa}</strong>.</p>

  <p>Meu nome é Domingos Guerra, diretor técnico da <strong>Domingos Guerra — Confiabilidade Industrial</strong>. Acompanho a trajetória de relevância da <strong>${empresa}</strong> no setor industrial e decidi estabelecer este primeiro contato para nos apresentarmos.</p>

  <p>Nossa engenharia é especializada em dar visibilidade profunda à saúde de ativos críticos por meio de engenharia preditiva, inspeção termográfica (JIT), análise dinâmica de vibração e sistemas de proteção de turbomáquinas.</p>

  <p>Nosso objetivo é somar com a equipe técnica da <strong>${empresa}</strong> para elevar a disponibilidade operacional e garantir total alinhamento com as exigências e o rigor técnico da nova NR-10.</p>

  <!-- Botão CTA Clicável -->
  <div style="text-align: center; margin: 32px 0;">
    <a href="${ctaUrl}" target="_blank" style="background-color: #D96B27; color: #FFFFFF; padding: 12px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; font-family: 'Montserrat', sans-serif; display: inline-block; box-shadow: 0 4px 6px rgba(217, 107, 39, 0.2);">
      Conversar com nossa Engenharia
    </a>
  </div>

  <p>Se fizer sentido para sua agenda, teremos muito prazer em trocar experiências sobre os desafios de manutenção e segurança da <strong>${empresa}</strong> em uma breve conversa de 15 minutos.</p>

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

Espero que este e-mail o(a) encontre em um excelente momento à frente das operações da ${empresa}.

Meu nome é Domingos Guerra, diretor técnico da Domingos Guerra — Confiabilidade Industrial. Acompanho a trajetória de relevância da ${empresa} no setor industrial e decidi estabelecer este primeiro contato para nos apresentarmos.

Nossa engenharia é especializada em dar visibilidade profunda à saúde de ativos críticos por meio de engenharia preditiva, inspeção termográfica (JIT), análise dinâmica de vibração e sistemas de proteção de turbomáquinas.

Nosso objetivo é somar com a equipe técnica da ${empresa} para elevar a disponibilidade operacional e garantir total alinhamento com as exigências e o rigor técnico da nova NR-10.

Para agendar uma breve conversa com nossa engenharia, acesse: ${ctaUrl}

Se fizer sentido para sua agenda, teremos muito prazer em trocar experiências sobre os desafios de manutenção e segurança da ${empresa} em uma breve conversa de 15 minutos.

Atenciosamente,
Domingos Drumond Guerra
Diretor Técnico | Domingos Guerra — Confiabilidade Industrial
  `.trim();

  return { subject, bodyHtml, bodyText };
}
