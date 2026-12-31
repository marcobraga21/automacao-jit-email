"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CadenceEngine = void 0;
const sheets_js_1 = require("../services/sheets.js");
const mailer_js_1 = require("../services/mailer.js");
const imapCleaner_js_1 = require("../services/imapCleaner.js");
const email01_js_1 = require("../templates/email01.js");
const email02_js_1 = require("../templates/email02.js");
class CadenceEngine {
    static isRunning = false;
    sheetsService = new sheets_js_1.GoogleSheetsService();
    mailerService = new mailer_js_1.MailerService();
    getLocalTimestamp() {
        const now = new Date();
        const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(now);
        const p = {};
        for (const part of parts)
            p[part.type] = part.value;
        return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}:${p.second}-03:00`;
    }
    isBusinessHour() {
        if (process.env.ALLOW_WEEKENDS !== 'true') {
            const day = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' })).getDay();
            if (day === 0 || day === 6)
                return false;
        }
        const now = new Date(new Date().toLocaleString('en-US', { timeZone: 'America/Sao_Paulo' }));
        const start = (process.env.BUSINESS_HOURS_START || '07:00').split(':').map(Number);
        const end = (process.env.BUSINESS_HOURS_END || '18:30').split(':').map(Number);
        const minutes = now.getHours() * 60 + now.getMinutes();
        return minutes >= start[0] * 60 + (start[1] || 0) && minutes < end[0] * 60 + (end[1] || 0);
    }
    parseDate(value) {
        if (!value)
            return null;
        let normalized = value.trim();
        if (/^\d{4}-\d{2}-\d{2}$/.test(normalized))
            normalized += 'T00:00:00-03:00';
        else if (!normalized.includes('T') && !/[Z+-]\d\d:?\d\d$/.test(normalized))
            normalized = normalized.replace(' ', 'T') + '-03:00';
        const date = new Date(normalized);
        return Number.isNaN(date.getTime()) ? null : date;
    }
    hasIntervalPassed(value, hours) {
        const date = this.parseDate(value);
        return !date || (Date.now() - date.getTime()) / 3600000 >= hours;
    }
    determineNextStep(contact) {
        if (!contact.email01)
            return { step: 'EMAIL 01', lastActivity: '' };
        if (!contact.email02)
            return { step: 'EMAIL 02', lastActivity: contact.email01 };
        return { step: null, lastActivity: '' };
    }
    getTemplate(step, empresa, destinatario) {
        if (step === 'EMAIL 01')
            return (0, email01_js_1.getEmail01)(empresa, destinatario);
        if (step === 'EMAIL 02')
            return (0, email02_js_1.getEmail02)(empresa, destinatario);
        throw new Error(`Etapa não suportada: ${step}`);
    }
    async applyJitter() {
        const min = Math.max(0, parseInt(process.env.JITTER_MIN_SECONDS || '2', 10));
        const max = Math.max(min, parseInt(process.env.JITTER_MAX_SECONDS || '5', 10));
        await new Promise(resolve => setTimeout(resolve, (min + Math.floor(Math.random() * (max - min + 1))) * 1000));
    }
    countEmailsSentToday(contacts) {
        const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
        let count = 0;
        for (const contact of contacts) {
            for (const timestamp of [contact.email01, contact.email02, contact.email03, contact.email04, contact.email05, contact.email06, contact.email07, contact.email08, contact.email09, contact.email10, contact.email11]) {
                const date = this.parseDate(timestamp);
                if (date && new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(date) === today)
                    count++;
            }
        }
        return count;
    }
    calculateWarmupLimit() {
        const configured = Math.max(1, parseInt(process.env.MAX_DAILY_EMAILS || '20', 10));
        const start = this.parseDate(process.env.WARMUP_START_DATE || '') || new Date();
        const days = Math.max(0, Math.floor((Date.now() - start.getTime()) / 86400000));
        const schedule = (process.env.WARMUP_DAILY_LIMITS || '5,10,15,20').split(',').map(v => parseInt(v.trim(), 10)).filter(Number.isFinite);
        return Math.min(configured, schedule[Math.min(days, schedule.length - 1)] || configured);
    }
    async runCadenceCycle() {
        if (CadenceEngine.isRunning)
            return { timestamp: this.getLocalTimestamp(), totalProcessed: 0, sentCount: 0, failedCount: 0, skippedCount: 0, details: [], aiSummary: 'Execução ignorada: já existe um ciclo em andamento.' };
        CadenceEngine.isRunning = true;
        const started = Date.now();
        try {
            const report = { timestamp: this.getLocalTimestamp(), totalProcessed: 0, sentCount: 0, failedCount: 0, skippedCount: 0, details: [], aiSummary: '' };
            if (process.env.DRY_RUN !== 'true' && !this.isBusinessHour()) {
                report.aiSummary = 'Execução adiada: fora da janela de envio.';
                return report;
            }
            let contacts = [];
            if (process.env.DRY_RUN !== 'true') {
                try {
                    await this.sheetsService.removeInvalidRows();
                }
                catch (error) {
                    console.error('Falha na limpeza de contatos:', error);
                }
                try {
                    const imapCleaner = new imapCleaner_js_1.ImapCleanerService();
                    const cleanResult = await imapCleaner.organizeInbox();
                    if (cleanResult.movedCount > 0) {
                        console.log(`[IMAP] ${cleanResult.movedCount} e-mail(s) (noreply/bounces/relatórios) movidos para a pasta INBOX.noreplay_relatório.`);
                    }
                }
                catch (imapErr) {
                    console.error('Aviso: Falha ao organizar caixa de entrada via IMAP:', imapErr);
                }
            }
            contacts = await this.sheetsService.getContacts();
            report.totalProcessed = contacts.length;
            const dailyLimit = this.calculateWarmupLimit();
            const sentToday = this.countEmailsSentToday(contacts);
            const maxPerRun = Math.min(3, Math.max(1, parseInt(process.env.MAX_EMAILS_PER_RUN || '3', 10)));
            const maxRunMs = Math.max(30000, parseInt(process.env.MAX_RUN_SECONDS || '90', 10) * 1000);
            let sent = 0;
            const email02Delay = Math.max(72, parseFloat(process.env.EMAIL02_DELAY_HOURS || '72'));
            for (const contact of contacts) {
                if (Date.now() - started >= maxRunMs || sent >= maxPerRun || sentToday + sent >= dailyLimit)
                    break;
                if (!contact.email || !contact.email.includes('@'))
                    continue;
                const next = this.determineNextStep(contact);
                if (!next.step)
                    continue;
                if (next.step === 'EMAIL 02' && !this.hasIntervalPassed(next.lastActivity, email02Delay)) {
                    report.skippedCount++;
                    continue;
                }
                const template = this.getTemplate(next.step, contact.empresa || 'sua empresa', contact.nomeContato || 'Prezado(a)');
                const result = await this.mailerService.sendEmail({ to: contact.email, subject: template.subject, html: template.bodyHtml, text: template.bodyText });
                if (result.success) {
                    await this.sheetsService.updateContactProgress(contact.rowIndex, `Enviado (${next.step})`, next.step, this.getLocalTimestamp(), 'Entregue / Válido');
                    report.sentCount++;
                    sent++;
                    report.details.push({ email: contact.email, empresa: contact.empresa, step: next.step, status: 'SENT' });
                    await this.applyJitter();
                }
                else {
                    await this.sheetsService.updateContactResultOnly(contact.rowIndex, `Erro no Envio: ${result.error || 'Desconhecido'}`);
                    report.failedCount++;
                    report.details.push({ email: contact.email, empresa: contact.empresa, step: next.step, status: 'FAILED', reason: result.error || 'Erro no envio SMTP' });
                }
            }
            report.aiSummary = `Ciclo concluído: ${report.sentCount} enviados, ${report.failedCount} falhas, ${report.skippedCount} ignorados. Limite diário atual: ${dailyLimit}.`;
            return report;
        }
        finally {
            CadenceEngine.isRunning = false;
        }
    }
}
exports.CadenceEngine = CadenceEngine;
