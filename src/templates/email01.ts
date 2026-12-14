import { EmailTemplateContent } from '../types/index.js';

export function getEmail01(empresa: string, destinatario: string): EmailTemplateContent {
  const subject = `Aceleração de Projetos e Eficiência Operacional na ${empresa}`;

  const bodyHtml = `
<div style="font-family: Arial, sans-serif; color: #333; line-height: 1.6; max-width: 600px; margin: 0 auto;">
  <p>Olá, <strong>${destinatario}</strong>,</p>

  <p>Espero que este e-mail o(a) encontre bem.</p>

  <p>Estive analisando o posicionamento e o crescimento da <strong>${empresa}</strong> no mercado atual e notei grandes oportunidades para otimização de processos e automação de fluxos operacionais.</p>

  <p>Nossa equipe é especializada em implementar arquiteturas modernas e eficientes (como automações JIT, integrações com Google Workspace e agentes inteligentes) que reduzem gargalos e liberam sua equipe técnica para focar em inovação.</p>

  <p>Vocês teriam 15 minutos na próxima terça ou quinta-feira para uma breve conversa exploratória sobre como podemos agregar valor aos projetos da <strong>${empresa}</strong>?</p>

  <p>Fico à disposição para agendarmos.</p>

  <p style="margin-top: 24px;">
    Atenciosamente,<br>
    <strong>Equipe de Parcerias e Inovação</strong>
  </p>
</div>
  `.trim();

  const bodyText = `
Olá, ${destinatario},

Espero que este e-mail o(a) encontre bem.

Estive analisando o posicionamento e o crescimento da ${empresa} no mercado atual e notei grandes oportunidades para otimização de processos e automação de fluxos operacionais.

Nossa equipe é especializada em implementar arquiteturas modernas e eficientes (como automações JIT, integrações com Google Workspace e agentes inteligentes) que reduzem gargalos e liberam sua equipe técnica para focar em inovação.

Vocês teriam 15 minutos na próxima terça ou quinta-feira para uma breve conversa exploratória sobre como podemos agregar valor aos projetos da ${empresa}?

Fico à disposição para agendarmos.

Atenciosamente,
Equipe de Parcerias e Inovação
  `.trim();

  return { subject, bodyHtml, bodyText };
}
