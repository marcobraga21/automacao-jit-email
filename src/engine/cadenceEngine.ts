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
    const lastDate = new Date(lastTimestampStr);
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
   * Executa uma pausa humanizada (jitter).
   */
  private async applyJitter(): Promise<void> {
    const minSec = parseInt(process.env.JITTER_MIN_SECONDS || '30', 10);
    const maxSec = parseInt(process.env.JITTER_MAX_SECONDS || '90', 10);
    const randomSec = Math.floor(Math.random() * (maxSec - minSec + 1)) + minSec;
    await new Promise((resolve) => setTimeout(resolve, randomSec * 1000));
  }

  /**
   * Executa o ciclo de verificação e envio.
   */
  async runCadenceCycle(): Promise<ExecutionReport> {
    const isDryRun = process.env.DRY_RUN === 'true';
    const minHours = parseFloat(process.env.MIN_HOURS_BETWEEN_STEPS || '48');
    const maxEmailsPerRun = parseInt(process.env.MAX_EMAILS_PER_RUN || '10', 10);

    const report: ExecutionReport = {
      timestamp: new Date().toISOString(),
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

    // Se estiver em modo dry-run sem planilha configurada, simula dados de teste para validação
    let contacts: ContactRow[] = [];
    try {
      contacts = await this.sheetsService.getContacts();
    } catch (err: any) {
      if (isDryRun) {
        console.log('[DRY-RUN] Planilha não acessível ou sem credenciais. Usando contato de exemplo para teste local...');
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
    let sentInThisRun = 0;

    for (const contact of contacts) {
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

      const nowIso = new Date().toISOString();

      if (isDryRun) {
        console.log(`\n[DRY-RUN SIMULAÇÃO]`);
        console.log(`-> Etapa: ${step}`);
        console.log(`-> Destinatário: ${destinatario} <${contact.email}>`);
        console.log(`-> Empresa: ${contact.empresa}`);
        console.log(`-> Assunto: ${template.subject}`);
        console.log(`-> Corpo (HTML resumido): ${template.bodyHtml.substring(0, 150)}...\n`);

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
        await this.sheetsService.updateContactProgress(contact.rowIndex, 'ENVIADO', step, nowIso);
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

    report.aiSummary = await this.aiAgentService.generateExecutionSummary(report);
    return report;
  }
}

// CLI Execution Support for Dry Run
if (process.argv[1] && process.argv[1].endsWith('cadenceEngine.ts')) {
  process.env.DRY_RUN = 'true';
  console.log('Iniciando teste local em modo DRY_RUN...');
  const engine = new CadenceEngine();
  engine.runCadenceCycle().then((report) => {
    console.log('\nRelatório Final do Dry Run:', JSON.stringify(report, null, 2));
  }).catch((err) => {
    console.error('Erro no Dry Run:', err);
  });
}
