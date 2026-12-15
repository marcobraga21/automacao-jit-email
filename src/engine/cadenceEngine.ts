import { GoogleSheetsService } from '../services/sheets.js';
import { MailerService } from '../services/mailer.js';
import { AiAgentService } from '../services/aiAgent.js';
import { ContactRow, EmailStep, ExecutionReport } from '../types/index.js';
import { getEmail01 } from '../templates/email01.js';
import { getEmail02 } from '../templates/email02.js';
import { getEmail03 } from '../templates/email03.js';
import { getEmail04 } from '../templates/email04.js';
import { getEmail05 } from '../templates/email05.js';

export class CadenceEngine {
  private sheetsService: GoogleSheetsService;
  private mailerService: MailerService;
  private aiAgentService: AiAgentService;

  constructor() {
    this.sheetsService = new GoogleSheetsService();
    this.mailerService = new MailerService();
    this.aiAgentService = new AiAgentService();
  }

  /**
   * Retorna a data e hora atual em formato ISO com offset explícito do Brasil (America/Sao_Paulo, -03:00)
   * garantindo precisão matemática absoluta independente do fuso do servidor (Vercel UTC).
   */
  private getLocalTimestamp(): string {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Sao_Paulo',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
    const parts = formatter.formatToParts(now);
    const p: Record<string, string> = {};
    for (const part of parts) {
      p[part.type] = part.value;
    }
    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}-03:00`;
  }

  /**
   * Valida se o horário atual está dentro da janela comercial (America/Sao_Paulo).
   */
  private isBusinessHour(): boolean {
    const allowWeekends = process.env.ALLOW_WEEKENDS === 'true';
    const startHour = parseInt(process.env.BUSINESS_HOURS_START || '8', 10);
    const endHour = parseInt(process.env.BUSINESS_HOURS_END || '18', 10);

    const now = new Date();
    const spTimeStr = now.toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' });
    const spDate = new Date(spTimeStr);

    const dayOfWeek = spDate.getDay();
    if (!allowWeekends && (dayOfWeek === 0 || dayOfWeek === 6)) {
      return false;
    }

    const currentHour = spDate.getHours();
    return currentHour >= startHour && currentHour < endHour;
  }

  /**
   * Valida se o intervalo mínimo de horas foi respeitado desde a última atividade.
   */
  private hasIntervalPassed(lastTimestampStr: string, minHours: number): boolean {
    if (!lastTimestampStr) return true;

    // Se a string veio no formato antigo sem timezone (ex: "2026-12-15 12:00:21"), tratamos com o offset de Brasília
    let parseStr = lastTimestampStr;
    if (!parseStr.includes('T') && !parseStr.includes('Z') && !parseStr.includes('+') && !parseStr.includes('-')) {
      parseStr = parseStr.replace(' ', 'T') + '-03:00';
    }

    const lastDate = new Date(parseStr);
    if (isNaN(lastDate.getTime())) return true;

    const now = new Date();
    const diffHours = (now.getTime() - lastDate.getTime()) / (1000 * 60 * 60);
    return diffHours >= minHours;
  }

  /**
   * Determina qual a próxima etapa de e-mail para o contato com base nas colunas preenchidas.
   */
  private determineNextStep(contact: ContactRow): { step: EmailStep | null; isFinished: boolean } {
    if (contact.email05) {
      return { step: null, isFinished: true };
    }
    if (!contact.email01) {
      return { step: 'EMAIL 01', isFinished: false };
    }
    if (!contact.email02) {
      return { step: 'EMAIL 02', isFinished: false };
    }
    if (!contact.email03) {
      return { step: 'EMAIL 03', isFinished: false };
    }
    if (!contact.email04) {
      return { step: 'EMAIL 04', isFinished: false };
    }
    if (!contact.email05) {
      return { step: 'EMAIL 05', isFinished: false };
    }
    return { step: null, isFinished: true };
  }

  /**
   * Retorna o template correspondente à etapa.
   */
  private getTemplateForStep(step: EmailStep, empresa: string, destinatario: string) {
    switch (step) {
      case 'EMAIL 01':
        return getEmail01(empresa, destinatario);
      case 'EMAIL 02':
        return getEmail02(empresa, destinatario);
      case 'EMAIL 03':
        return getEmail03(empresa, destinatario);
      case 'EMAIL 04':
        return getEmail04(empresa, destinatario);
      case 'EMAIL 05':
        return getEmail05(empresa, destinatario);
      default:
        throw new Error(`Etapa desconhecida: ${step}`);
    }
  }

  /**
   * Executa uma pausa humanizada (jitter) curta para serverless.
   */
  private async applyJitter(): Promise<void> {
    const minSec = parseInt(process.env.JITTER_MIN_SECONDS || '2', 10);
    const maxSec = parseInt(process.env.JITTER_MAX_SECONDS || '5', 10);
    const randomSec = Math.floor(Math.random() * (maxSec - minSec + 1)) + minSec;
    await new Promise((resolve) => setTimeout(resolve, randomSec * 1000));
  }

  /**
   * Calcula o limite diário de aquecimento de domínio progressivo.
   */
  private calculateWarmupLimit(contacts: ContactRow[]): number {
    const maxConfiguredDaily = parseInt(process.env.MAX_DAILY_EMAILS || '500', 10);

    let earliestDate: Date | null = null;
    for (const c of contacts) {
      const dates = [c.email01, c.email02, c.email03, c.email04, c.email05, c.dataHora];
      for (const dStr of dates) {
        if (dStr) {
          const d = new Date(dStr);
          if (!isNaN(d.getTime())) {
            if (!earliestDate || d < earliestDate) {
              earliestDate = d;
            }
          }
        }
      }
    }

    if (!earliestDate) {
      return 20;
    }

    const now = new Date();
    const diffDays = Math.floor((now.getTime() - earliestDate.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays <= 7) return 20;
    if (diffDays <= 14) return 50;
    if (diffDays <= 21) return 100;
    if (diffDays <= 30) return 200;

    return maxConfiguredDaily;
  }

  /**
   * Conta quantos e-mails já foram enviados na data de hoje (America/Sao_Paulo).
   */
  private countEmailsSentToday(contacts: ContactRow[]): number {
    const now = new Date();
    const todayStr = now.toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' });

    let count = 0;
    for (const c of contacts) {
      const dates = [c.email01, c.email02, c.email03, c.email04, c.email05];
      for (const dStr of dates) {
        if (dStr && dStr.startsWith(todayStr)) {
          count++;
          break;
        }
      }
    }
    return count;
  }

  /**
   * Executa o ciclo de verificação e envio.
   */
  async runCadenceCycle(): Promise<ExecutionReport> {
    const isDryRun = process.env.DRY_RUN === 'true';
    const minHours = parseFloat(process.env.MIN_HOURS_BETWEEN_STEPS || '2');
    const maxEmailsPerRun = parseInt(process.env.MAX_EMAILS_PER_RUN || '1', 10); // 1 por execução para evitar timeout em serverless

    const report: ExecutionReport = {
      timestamp: this.getLocalTimestamp(),
      totalProcessed: 0,
      sentCount: 0,
      failedCount: 0,
      skippedCount: 0,
      details: [],
      aiSummary: '',
    };

    if (!isDryRun && !this.isBusinessHour()) {
      report.aiSummary = 'Execução adiada: Fora do horário comercial ou dia não útil configurado.';
      return report;
    }

    let contacts: ContactRow[] = [];
    try {
      contacts = await this.sheetsService.getContacts();
    } catch (err: any) {
      if (isDryRun) {
        contacts = [
          {
            rowIndex: 2,
            dataHora: '',
            empresa: 'Empresa Teste Exemplo Ltda',
            nomeContato: 'João Silva',
            email: 'teste@exemplo.com',
            whatsapp: '+5511999999999',
            status: '',
            email01: '',
            email02: '',
            email03: '',
            email04: '',
            email05: '',
          },
        ];
      } else {
        throw err;
      }
    }

    report.totalProcessed = contacts.length;

    const warmupLimit = this.calculateWarmupLimit(contacts);
    const sentToday = this.countEmailsSentToday(contacts);

    if (!isDryRun && sentToday >= warmupLimit) {
      report.aiSummary = `Aquecimento de Domínio: Limite diário de ${warmupLimit} e-mails atingido para hoje (${sentToday} enviados). Pausando até amanhã para proteger a reputação do domínio.`;
      return report;
    }

    let sentInThisRun = 0;

    for (const contact of contacts) {
      if (!isDryRun && (sentToday + sentInThisRun) >= warmupLimit) {
        report.details.push({
          email: contact.email,
          empresa: contact.empresa,
          status: 'SKIPPED',
          reason: `Limite diário de aquecimento de domínio (${warmupLimit} e-mails/dia) atingido.`,
        });
        report.skippedCount++;
        continue;
      }

      if (sentInThisRun >= maxEmailsPerRun) {
        report.details.push({
          email: contact.email,
          empresa: contact.empresa,
          status: 'SKIPPED',
          reason: 'Limite máximo de envios por execução atingido.',
        });
        report.skippedCount++;
        continue;
      }

      if (!contact.email || !contact.email.includes('@')) {
        continue;
      }

      const { step, isFinished } = this.determineNextStep(contact);
      if (isFinished || !step) {
        continue;
      }

      const lastActivity = contact.dataHora || contact.email01 || contact.email02 || contact.email03 || contact.email04;
      if (!this.hasIntervalPassed(lastActivity, minHours)) {
        report.details.push({
          email: contact.email,
          empresa: contact.empresa,
          step,
          status: 'SKIPPED',
          reason: `Intervalo mínimo de ${minHours}h não atingido.`,
        });
        report.skippedCount++;
        continue;
      }

      const destinatario = contact.nomeContato && contact.nomeContato.trim() !== ''
        ? contact.nomeContato.trim()
        : 'DEPARTAMENTO DE ENGENHARIA E NOVOS PROJETOS';

      let template = this.getTemplateForStep(step, contact.empresa || 'sua empresa', destinatario);
      template = await this.aiAgentService.reviewAndPersonalize(template, contact.empresa, destinatario);

      const nowLocal = this.getLocalTimestamp();

      if (isDryRun) {
        report.sentCount++;
        sentInThisRun++;
        report.details.push({
          email: contact.email,
          empresa: contact.empresa,
          step,
          status: 'DRY_RUN',
          reason: 'Simulação bem-sucedida.',
        });
        continue;
      }

      const sendResult = await this.mailerService.sendEmail({
        to: contact.email,
        subject: template.subject,
        html: template.bodyHtml,
        text: template.bodyText,
      });

      if (sendResult.success) {
        await this.sheetsService.updateContactProgress(contact.rowIndex, 'ENVIADO', step, nowLocal);
        report.sentCount++;
        sentInThisRun++;
        report.details.push({
          email: contact.email,
          empresa: contact.empresa,
          step,
          status: 'SENT',
          reason: `Enviado com sucesso ID ${sendResult.messageId}`,
        });
        await this.applyJitter();
      } else {
        const exceptionDecision = await this.aiAgentService.evaluateException({
          empresa: contact.empresa,
          email: contact.email,
          error: sendResult.error || 'Erro desconhecido',
        });
        if (exceptionDecision.action === 'MARK_FAILED') {
          await this.sheetsService.updateStatus(contact.rowIndex, 'NÃO ENVIADO');
        }
        report.failedCount++;
        report.details.push({
          email: contact.email,
          empresa: contact.empresa,
          step,
          status: 'FAILED',
          reason: `Falha: ${sendResult.error} | IA: ${exceptionDecision.action}`,
        });
      }
    }

    report.aiSummary = await this.aiSummaryWithWarmup(report, warmupLimit, sentToday + sentInThisRun);
    return report;
  }

  private async aiSummaryWithWarmup(report: ExecutionReport, warmupLimit: number, totalToday: number): Promise<string> {
    const base = await this.aiAgentService.generateExecutionSummary(report);
    return `${base} [Aquecimento de Domínio: ${totalToday}/${warmupLimit} e-mails enviados hoje].`;
  }
}
