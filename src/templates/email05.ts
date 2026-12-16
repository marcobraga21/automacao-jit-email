import { EmailTemplateContent } from '../types/index.js';

export function getEmail05(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Inspeções seguras sem abertura de painéis: Conheça as Janelas JIT na ${empresa}`;
  const ctaUrl = process.env.DEFAULT_CTA_URL || 'https://wa.me/5511999999999?text=Olá,%20gostaria%20de%20conhecer%20mais%20sobre%20as%20Janelas%20de%20Inspeção%20Termográfica%20(JIT).';

  const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
    <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <img src="https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg" alt="Domingos Guerra — Confiabilidade Industrial" style="max-height: 50px; width: auto; display: block; margin-bottom: 12px;" />
    <h2 style="color: #13293D; margin: 0; font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Domingos Guerra — Confiabilidade Industrial</h2>
    <p style="color: #D96B27; margin: 4px 0 0 0; font-size: 12px; font-weight: 600;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Continuando nossa conversa sobre as exigências da nova NR-10, quero apresentar uma tecnologia indispensável para a segurança e agilidade da manutenção elétrica na <strong>${empresa}</strong>: as <strong>Janelas de Inspeção Termográfica (JIT)</strong>.</p>

  <p>Tradicionalmente, abrir portas de painéis elétricos energizados para inspeção termográfica expõe o operador a riscos severos de arco elétrico e exige o uso de EPIs categoria pesada.</p>

  <p>Com a instalação de janelas JIT em cubículos e transformadores, as inspeções passam a ser realizadas com os **painéis totalmente fechados e energizados**, eliminando o risco de acidente e reduzindo o tempo da rota preditiva em até 80%.</p>

  <!-- Botão CTA Clicável -->
  <div style="text-align: center; margin: 32px 0;">
    <a href="${ctaUrl}" target="_blank" style="background-color: #D96B27; color: #FFFFFF; padding: 12px 28px; text-decoration: none; border-radius: 6px; font-weight: 600; font-family: 'Montserrat', sans-serif; display: inline-block; box-shadow: 0 4px 6px rgba(217, 107, 39, 0.2);">
      Conhecer Janelas JIT
    </a>
  </div>

  <p>Você teria interesse em receber uma especificação técnica de como aplicar as janelas JIT nos painéis da <strong>${empresa}</strong>?</p>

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

Continuando nossa conversa sobre as exigências da nova NR-10, quero apresentar uma tecnologia indispensável para a segurança e agilidade da manutenção elétrica na ${empresa}: as Janelas de Inspeção Termográfica (JIT).

Tradicionalmente, abrir portas de painéis elétricos energizados para inspeção termográfica expõe o operador a riscos severos de arco elétrico e exige o uso de EPIs categoria pesada.

Com a instalação de janelas JIT em cubículos e transformadores, as inspeções passam a ser realizadas com os painéis totalmente fechados e energizados, eliminando o risco de acidente e reduzindo o tempo da rota preditiva em até 80%.

Para conhecer as Janelas JIT, acesse: ${ctaUrl}

Você teria interesse em receber uma especificação técnica de como aplicar as janelas JIT nos painéis da ${empresa}?

Atenciosamente,
Domingos Drumond Guerra
Diretor Técnico | Domingos Guerra — Confiabilidade Industrial
  `.trim();

  return { subject, bodyHtml, bodyText };
}
