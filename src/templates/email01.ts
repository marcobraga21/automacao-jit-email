import { EmailTemplateContent } from '../types/index.js';

export function getEmail01(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Aceleração de Confiabilidade e Eficiência Operacional na ${empresa}`;

  const bodyHtml = `
<div style="font-family: 'Inter', 'Segoe UI', Arial, sans-serif; color: #2B303A; line-height: 1.6; max-width: 600px; margin: 0 auto; background-color: #ffffff; padding: 24px; border: 1px solid #e2e8f0; border-radius: 8px;">
  <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <h2 style="color: #13293D; margin: 0; font-size: 20px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Domingos Guerra — Confiabilidade Industrial</h2>
    <p style="color: #D96B27; margin: 4px 0 0 0; font-size: 12px; font-weight: 600;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>

  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Espero que este e-mail o(a) encontre bem.</p>

  <p>Estive analisando o posicionamento e o crescimento da <strong>${empresa}</strong> no mercado atual e notei grandes oportunidades para a otimização de disponibilidade operacional, prevenção de falhas e automação de fluxos críticos de manutenção.</p>

  <p>Nossa engenharia é especializada em soluções avançadas — como <strong>Janelas de Inspeção Termográfica (JIT)</strong>, análise de vibração para máquinas rotativas, cabos industriais especiais e sistemas de proteção de turbomáquinas — projetadas para eliminar paradas não programadas e elevar a segurança das equipes.</p>

  <p>Vocês teriam 15 minutos na próxima terça ou quinta-feira para uma breve conversa exploratória sobre como podemos agregar valor aos ativos da <strong>${empresa}</strong>?</p>

  <p>Fico à disposição para agendarmos.</p>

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

Espero que este e-mail o(a) encontre bem.

Estive analisando o posicionamento e o crescimento da ${empresa} no mercado atual e notei grandes oportunidades para a otimização de disponibilidade operacional, prevenção de falhas e automação de fluxos críticos de manutenção.

Nossa engenharia é especializada em soluções avançadas — como Janelas de Inspeção Termográfica (JIT), análise de vibração para máquinas rotativas, cabos industriais especiais e sistemas de proteção de turbomáquinas — projetadas para eliminar paradas não programadas e elevar a segurança das equipes.

Vocês teriam 15 minutos na próxima terça ou quinta-feira para uma breve conversa exploratória sobre como podemos agregar valor aos ativos da ${empresa}?

Fico à disposição para agendarmos.

Atenciosamente,
Domingos Drumond Guerra
Diretor Técnico | Domingos Guerra — Confiabilidade Industrial
  `.trim();

  return { subject, bodyHtml, bodyText };
}
