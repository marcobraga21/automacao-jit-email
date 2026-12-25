import { GoogleSheetsService } from '../services/sheets.js';
import { MailerService } from '../services/mailer.js';
import { AiAgentService } from '../services/aiAgent.js';
import { ContactRow, EmailStep, ExecutionReport } from '../types/index.js';
import { getEmail01 } from '../templates/email01.js';
import { getEmail02 } from '../templates/email02.js';
import { getEmail03 } from '../templates/email03.js';
import { getEmail04 } from '../templates/email04.js';
import { getEmail05 } from '../templates/email05.js';
import { getEmail06 } from '../templates/email06.js';
import { getEmail07 } from '../templates/email07.js';
import { getEmail08 } from '../templates/email08.js';
import { getEmail09 } from '../templates/email09.js';
import { getEmail10 } from '../templates/email10.js';
import { getEmail11 } from '../templates/email11.js';

export class CadenceEngine {
  private static isRunning = false;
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

    // Se a string veio no formato antigo sem timezone, tratamos com o offset de Brasília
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
   * Determina qual a próxima etapa de e-mail para o contato (Nesta etapa, apenas EMAIL 01 e EMAIL 02 estão ativos).
   */
  private determineNextStep(contact: ContactRow): { step: EmailStep | null; isFinished: boolean } {
    if (contact.email02) {
      return { step: null, isFinished: true };
    }
    if (!contact.email01) {
      return { step: 'EMAIL 01', isFinished: false };
    }
    if (!contact.email02) {
      return { step: 'EMAIL 02', isFinished: false };
    }
    return { step: null, isFinished: true };
  }

  /**
   * Retorna o template correspondente à etapa (11 etapas).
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
      case 'EMAIL 06':
        return getEmail06(empresa, destinatario);
      case 'EMAIL 07':
        return getEmail07(empresa, destinatario);
      case 'EMAIL 08':
        return getEmail08(empresa, destinatario);
      case 'EMAIL 09':
        return getEmail09(empresa, destinatario);
      case 'EMAIL 10':
        return getEmail10(empresa, destinatario);
      case 'EMAIL 11':
        return getEmail11(empresa, destinatario);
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
      const dates = [c.email01, c.email02, c.email03, c.email04, c.email05, c.email06, c.email07, c.email08, c.email09, c.email10, c.dataHora];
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
      const dates = [c.email01, c.email02, c.email03, c.email04, c.email05, c.email06, c.email07, c.email08, c.email09, c.email10];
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
    if (CadenceEngine.isRunning) {
      console.log('Aviso: Ciclo de cadência já em andamento. Ignorando chamada concorrente.');
      return {
        timestamp: this.getLocalTimestamp(),
        totalProcessed: 0,
        sentCount: 0,
        failedCount: 0,
        skippedCount: 0,
        details: [],
        aiSummary: 'Execução ignorada: Já existe um ciclo de envio em andamento.',
      };
    }

    CadenceEngine.isRunning = true;
    try {
      const isDryRun = process.env.DRY_RUN === 'true';
      const minHours = parseFloat(process.env.MIN_HOURS_BETWEEN_STEPS || '2');
      const maxEmailsPerRun = parseInt(process.env.MAX_EMAILS_PER_RUN || '10', 10);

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
      if (!isDryRun) {
        try {
          const removedCount = await this.sheetsService.removeInvalidRows();
          if (removedCount > 0) {
            console.log(`[Limpeza Automática] Removidas ${removedCount} linhas com e-mails inválidos/hard bounces da planilha.`);
          }
        } catch (cleanupErr) {
          console.error('Erro na limpeza automática de linhas inválidas:', cleanupErr);
        }
      }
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
            email06: '',
            email07: '',
            email08: '',
            email09: '',
            email10: '',
            email11: '',
            resultado: '',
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

      const lastActivity = contact.dataHora || contact.email10 || contact.email09 || contact.email08 || contact.email07 || contact.email06 || contact.email05 || contact.email04 || contact.email03 || contact.email02 || contact.email01;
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

      let template = this.getTemplateForStep(step, contact.empresa || 'sua empresa', contact.nomeContato || 'Prezado(a)');

      if (!isDryRun) {
        template = await this.aiAgentService.reviewAndPersonalize(template, contact.empresa, contact.nomeContato || 'Prezado(a)');
      }

      if (isDryRun) {
        report.details.push({
          email: contact.email,
          empresa: contact.empresa,
          step,
          status: 'DRY_RUN',
          reason: 'Modo Dry Run ativado (simulação bem-sucedida).',
        });
        report.sentCount++;
        sentInThisRun++;
        continue;
      }

      const sendResult = await this.mailerService.sendEmail({
        to: contact.email,
        subject: template.subject,
        html: template.bodyHtml,
        text: template.bodyText,
      });

      if (sendResult.success) {
        await this.applyJitter();
        await this.sheetsService.updateContactProgress(
          contact.rowIndex,
          `Enviado (${step})`,
          step,
          this.getLocalTimestamp(),
          'Entregue / Válido'
        );
        report.details.push({
          email: contact.email,
          empresa: contact.empresa,
          step,
          status: 'SENT',
        });
        report.sentCount++;
        sentInThisRun++;
      } else {
        const errLower = (sendResult.error || '').toLowerCase();
        let resultadoFalha = `Erro no Envio: ${sendResult.error || 'Desconhecido'}`;
        if (
          errLower.includes('550') ||
          errLower.includes('5.1.1') ||
          errLower.includes('does not exist') ||
          errLower.includes('user unknown') ||
          errLower.includes('invalid') ||
          errLower.includes('reject') ||
          errLower.includes('mailbox')
        ) {
          resultadoFalha = 'E-mail Inválido / Hard Bounce';
        }

        await this.sheetsService.updateContactResultOnly(contact.rowIndex, resultadoFalha);

        report.details.push({
          email: contact.email,
          empresa: contact.empresa,
          step,
          status: 'FAILED',
          reason: sendResult.error || 'Erro no envio SMTP',
        });
        report.failedCount++;
      }
    }

    report.aiSummary = `Ciclo concluído: ${report.sentCount} enviados, ${report.failedCount} falhas, ${report.skippedCount} ignorados/aguardando intervalo.`;
    return report;
    } finally {
      CadenceEngine.isRunning = false;
    }
  }
}
