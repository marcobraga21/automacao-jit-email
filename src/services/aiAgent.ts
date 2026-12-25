import { AiAgentDecision, EmailTemplateContent, ExecutionReport } from '../types/index.js';

/**
 * OpenAI-backed helper for email review and personalization.
 * The service fails closed: API errors never trigger an unbounded retry loop.
 */
export class AiAgentService {
  private readonly apiKey: string | undefined;
  private readonly model: string;
  private enabled: boolean;

  constructor() {
    this.apiKey = process.env.OPENAI_API_KEY;
    this.model = process.env.OPENAI_MODEL || 'gpt-5.4';
    this.enabled = Boolean(this.apiKey);

    if (!this.enabled) {
      console.warn('Aviso: OPENAI_API_KEY não configurada. A automação usará o conteúdo original.');
    }
  }

  private async request(prompt: string, maxOutputTokens: number): Promise<string> {
    if (!this.enabled || !this.apiKey) throw new Error('OPENAI_NOT_CONFIGURED');

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);

    try {
      const response = await fetch('https://api.openai.com/v1/responses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model: this.model,
          input: prompt,
          max_output_tokens: maxOutputTokens,
        }),
        signal: controller.signal,
      });

      const body = await response.json() as {
        output_text?: string;
        output?: Array<{ content?: Array<{ type?: string; text?: string }> }>;
        error?: { message?: string };
      };

      if (!response.ok) {
        const message = body.error?.message || `OpenAI HTTP ${response.status}`;
        const error = new Error(message) as Error & { status?: number };
        error.status = response.status;
        throw error;
      }

      const outputText = body.output_text || body.output
        ?.flatMap(item => item.content || [])
        .filter(item => item.type === 'output_text' && item.text)
        .map(item => item.text)
        .join('');

      if (!outputText) throw new Error('OPENAI_EMPTY_RESPONSE');
      return outputText.trim();
    } finally {
      clearTimeout(timeout);
    }
  }

  private parseJson<T>(text: string): T {
    const cleaned = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim();
    return JSON.parse(cleaned) as T;
  }

  private isRetryable(error: unknown): boolean {
    const status = (error as { status?: number })?.status;
    return status === 408 || status === 409 || status === 429 || (status !== undefined && status >= 500);
  }

  async evaluateException(contact: { empresa: string; email: string; error: string }): Promise<AiAgentDecision> {
    if (!this.enabled) {
      return { action: 'MARK_FAILED', reason: 'OpenAI não configurada; envio não realizado.' };
    }

    const prompt = `Você é um agente sênior de operações de e-mail B2B. Analise o erro abaixo e responda SOMENTE JSON válido com as chaves "action" e "reason". action deve ser RETRY, MARK_FAILED ou SKIP. Use RETRY apenas para falha temporária de rede ou SMTP. Empresa: ${contact.empresa}. Destinatário: ${contact.email}. Erro: ${contact.error}`;

    try {
      const parsed = this.parseJson<{ action?: string; reason?: string }>(await this.request(prompt, 300));
      const action = parsed.action === 'RETRY' || parsed.action === 'SKIP' || parsed.action === 'MARK_FAILED'
        ? parsed.action
        : 'MARK_FAILED';
      return { action, reason: parsed.reason || 'Erro analisado pela IA.' };
    } catch (error) {
      if (this.isRetryable(error)) {
        return { action: 'RETRY', reason: 'Falha temporária na API de IA; tentar em uma execução futura.' };
      }
      return { action: 'MARK_FAILED', reason: 'Falha permanente ou indisponibilidade da IA; não repetir nesta execução.' };
    }
  }

  async reviewAndPersonalize(
    template: EmailTemplateContent,
    empresa: string,
    destinatario: string,
  ): Promise<EmailTemplateContent> {
    if (!this.enabled) return template;

    const prompt = `Você é um revisor sênior de cópias B2B. Revise o assunto e o corpo do e-mail abaixo para a empresa "${empresa}" e o destinatário "${destinatario}". Preserve exatamente o tom profissional, o objetivo comercial e todos os fatos. Não invente ofertas nem chamadas para ação. Responda SOMENTE JSON válido com as chaves "subject", "bodyHtml" e "bodyText". Assunto original: ${template.subject}\nHTML original: ${template.bodyHtml}\nTexto original: ${template.bodyText}`;

    try {
      const parsed = this.parseJson<Partial<EmailTemplateContent>>(await this.request(prompt, 1000));
      if (parsed.subject && parsed.bodyHtml) {
        return {
          subject: parsed.subject,
          bodyHtml: parsed.bodyHtml,
          bodyText: parsed.bodyText || template.bodyText,
        };
      }
    } catch (error) {
      console.warn('Falha ao revisar e-mail com OpenAI; usando template original.', error);
    }
    return template;
  }

  async generateExecutionSummary(report: ExecutionReport): Promise<string> {
    return `Execução concluída. Total processado: ${report.totalProcessed}, enviados: ${report.sentCount}, falhas: ${report.failedCount}, ignorados/adiados: ${report.skippedCount}.`;
  }
}
