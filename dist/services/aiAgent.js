"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiAgentService = void 0;
const sdk_1 = __importDefault(require("@anthropic-ai/sdk"));
class AiAgentService {
    client = null;
    enabled = false;
    constructor() {
        const apiKey = process.env.ANTHROPIC_API_KEY;
        if (apiKey && apiKey.startsWith('sk-ant-')) {
            this.client = new sdk_1.default({ apiKey });
            this.enabled = true;
        }
        else {
            console.warn('Aviso: ANTHROPIC_API_KEY não configurada ou inválida. O agente de IA operará em modo de fallback determinístico.');
        }
    }
    /**
     * Avalia exceções de envio ou erros temporários e decide a ação resiliente.
     */
    async evaluateException(contact) {
        if (!this.enabled || !this.client) {
            // Fallback determinístico
            if (contact.error.includes('ETIMEDOUT') || contact.error.includes('ECONNRESET') || contact.error.includes('Temporary')) {
                return { action: 'RETRY', reason: 'Erro temporário de rede/SMTP detectado. Recomenda-se nova tentativa.' };
            }
            return { action: 'MARK_FAILED', reason: 'Erro permanente ou não recuperável. Marcando como NÃO ENVIADO.' };
        }
        try {
            const prompt = `
Você é um Agente de IA Sênior especialista em resiliência de e-mails em campanhas B2B.
Analise o erro ocorrido ao tentar enviar e-mail para a empresa "${contact.empresa}" (${contact.email}).
Erro retornado: "${contact.error}".

Decida a melhor ação entre:
- "RETRY" (se for erro temporário de conexão ou SMTP)
- "MARK_FAILED" (se for e-mail inválido, caixa cheia definitiva, bounce ou bloqueio permanente)
- "SKIP" (se houver suspeita de spam/política e for melhor pular este ciclo)

Responda estritamente em formato JSON com as chaves: "action" (RETRY, MARK_FAILED ou SKIP) e "reason" (explicação curta).
`;
            const response = await this.client.messages.create({
                model: 'claude-3-5-sonnet-20241022',
                max_tokens: 300,
                messages: [{ role: 'user', content: prompt }],
            });
            const textContent = response.content.find(c => c.type === 'text');
            if (textContent && 'text' in textContent) {
                const parsed = JSON.parse(textContent.text.trim());
                return {
                    action: parsed.action || 'MARK_FAILED',
                    reason: parsed.reason || 'Avaliação realizada pelo agente de IA.',
                };
            }
        }
        catch (error) {
            console.error('Erro na chamada ao agente de IA (evaluateException):', error);
        }
        return { action: 'MARK_FAILED', reason: 'Fallback após falha no agente de IA.' };
    }
    /**
     * Revisa ou aplica micro-variações seguras no corpo do e-mail sem alterar fatos.
     */
    async reviewAndPersonalize(template, empresa, destinatario) {
        if (!this.enabled || !this.client) {
            return template;
        }
        try {
            const prompt = `
Você é um revisor sênior de copys B2B. Revise o assunto e corpo do e-mail abaixo para a empresa "${empresa}" e contato "${destinatario}".
Regras estritas:
1. Mantenha exatamente o tom profissional e o objetivo comercial.
2. Certifique-se de que o nome da empresa "${empresa}" e o destinatário "${destinatario}" estão mencionados corretamente.
3. Não altere fatos, ofertas ou chamadas para ação.

Assunto original: ${template.subject}
HTML original: ${template.bodyHtml}

Responda em formato JSON com as chaves: "subject", "bodyHtml", "bodyText".
`;
            const response = await this.client.messages.create({
                model: 'claude-3-5-sonnet-20241022',
                max_tokens: 1000,
                messages: [{ role: 'user', content: prompt }],
            });
            const textContent = response.content.find(c => c.type === 'text');
            if (textContent && 'text' in textContent) {
                const parsed = JSON.parse(textContent.text.trim());
                if (parsed.subject && parsed.bodyHtml) {
                    return {
                        subject: parsed.subject,
                        bodyHtml: parsed.bodyHtml,
                        bodyText: parsed.bodyText || template.bodyText,
                    };
                }
            }
        }
        catch (error) {
            console.error('Erro ao refinar e-mail via IA:', error);
        }
        return template;
    }
    /**
     * Gera um resumo executivo inteligente da rodada do cron.
     */
    async generateExecutionSummary(report) {
        if (!this.enabled || !this.client) {
            return `Relatório gerado deterministicamente: Total processados: ${report.totalProcessed}, Enviados: ${report.sentCount}, Falhas: ${report.failedCount}, Ignorados/Adiados: ${report.skippedCount}.`;
        }
        try {
            const prompt = `
Como Agente de Operações de IA, resuma de forma executiva, clara e em português do Brasil o relatório da execução do cron abaixo:
- Total processados: ${report.totalProcessed}
- Enviados com sucesso: ${report.sentCount}
- Falhas: ${report.failedCount}
- Ignorados/Adiados (intervalo/limite): ${report.skippedCount}
- Detalhes: ${JSON.stringify(report.details.slice(0, 10))}

Escreva um parágrafo executivo destacando o status da cadência e eventuais pontos de atenção.
`;
            const response = await this.client.messages.create({
                model: 'claude-3-5-sonnet-20241022',
                max_tokens: 300,
                messages: [{ role: 'user', content: prompt }],
            });
            const textContent = response.content.find(c => c.type === 'text');
            if (textContent && 'text' in textContent) {
                return textContent.text.trim();
            }
        }
        catch (error) {
            console.error('Erro ao gerar resumo de execução via IA:', error);
        }
        return `Execução concluída. Total: ${report.totalProcessed}, Enviados: ${report.sentCount}, Falhas: ${report.failedCount}.`;
    }
}
exports.AiAgentService = AiAgentService;
