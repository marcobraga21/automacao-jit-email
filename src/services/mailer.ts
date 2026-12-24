import nodemailer from 'nodemailer';

export interface SendEmailOptions {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export class MailerService {
  private transporter: nodemailer.Transporter;
  private fromAddress: string;
  private replyToAddress: string;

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

    this.transporter = nodemailer.createTransport({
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

  async sendEmail({ to, subject, html, text }: SendEmailOptions): Promise<{ success: boolean; messageId?: string; error?: string }> {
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
    } catch (error: any) {
      console.error(`Erro ao enviar e-mail para ${to}:`, error);
      return {
        success: false,
        error: error.message || 'Erro desconhecido no envio SMTP',
      };
    }
  }

  async verifyConnection(): Promise<boolean> {
    try {
      await this.transporter.verify();
      return true;
    } catch (error) {
      console.error('Falha na verificação da conexão SMTP:', error);
      return false;
    }
  }
}
