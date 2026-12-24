"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MailerService = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
class MailerService {
    transporter;
    fromAddress;
    replyToAddress;
    constructor() {
        const host = process.env.SMTP_HOST || 'smtp.mail.yahoo.com';
        const port = parseInt(process.env.SMTP_PORT || '465', 10);
        const secure = process.env.SMTP_SECURE === 'true' || port === 465;
        const user = process.env.SMTP_USER || '';
        const pass = process.env.SMTP_PASS || '';
        const fromName = process.env.EMAIL_FROM_NAME || 'Equipe';
        this.fromAddress = process.env.EMAIL_FROM_ADDRESS || user;
        this.replyToAddress = process.env.EMAIL_REPLY_TO || this.fromAddress;
        if (!user || !pass) {
            console.warn('Aviso: Credenciais SMTP (SMTP_USER / SMTP_PASS) não configuradas completamente.');
        }
        this.transporter = nodemailer_1.default.createTransport({
            host,
            port,
            secure,
            auth: {
                user,
                pass,
            },
            connectionTimeout: 15000,
            greetingTimeout: 15000,
            socketTimeout: 15000,
        });
    }
    async sendEmail({ to, subject, html, text }) {
        try {
            const mailOptions = {
                from: `"${process.env.EMAIL_FROM_NAME || 'Equipe'}" <${this.fromAddress}>`,
                to,
                replyTo: this.replyToAddress,
                subject,
                text,
                html,
                headers: {
                    'X-Auto-Response-Suppress': 'OOF, AutoReply',
                },
            };
            const info = await this.transporter.sendMail(mailOptions);
            return {
                success: true,
                messageId: info.messageId,
            };
        }
        catch (error) {
            console.error(`Erro ao enviar e-mail para ${to}:`, error);
            return {
                success: false,
                error: error.message || 'Erro desconhecido no envio SMTP',
            };
        }
    }
    async verifyConnection() {
        try {
            await this.transporter.verify();
            return true;
        }
        catch (error) {
            console.error('Falha na verificação da conexão SMTP:', error);
            return false;
        }
    }
}
exports.MailerService = MailerService;
