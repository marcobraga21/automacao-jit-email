"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ImapCleanerService = void 0;
const imapflow_1 = require("imapflow");
const mailparser_1 = require("mailparser");
const sheets_js_1 = require("./sheets.js");
class ImapCleanerService {
    client;
    sheetsService = new sheets_js_1.GoogleSheetsService();
    constructor() {
        let host = process.env.IMAP_HOST;
        if (!host && process.env.SMTP_HOST) {
            host = process.env.SMTP_HOST.replace('smtp', 'imap');
        }
        host = host || 'imap.hostinger.com';
        const port = parseInt(process.env.IMAP_PORT || '993', 10);
        const user = process.env.SMTP_USER || '';
        const pass = process.env.SMTP_PASS || '';
        this.client = new imapflow_1.ImapFlow({
            host,
            port,
            secure: true,
            auth: {
                user,
                pass,
            },
            logger: false,
        });
    }
    async organizeInbox() {
        const targetFolder = process.env.IMAP_TARGET_FOLDER || 'INBOX.noreplay_relatório';
        if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
            return { success: false, movedCount: 0, removedContactsCount: 0, error: 'Credenciais SMTP/IMAP não configuradas.' };
        }
        try {
            await this.client.connect();
            // Verifica ou cria a pasta de destino
            const list = await this.client.list();
            const folderExists = list.some(f => f.path === targetFolder || f.name === 'noreplay_relatório' || f.path.includes('noreplay_relatório'));
            if (!folderExists) {
                try {
                    await this.client.mailboxCreate(targetFolder);
                }
                catch (e) {
                    try {
                        await this.client.mailboxCreate('noreplay_relatório');
                    }
                    catch (err2) { }
                }
            }
            // Abre a Caixa de Entrada (INBOX)
            const lock = await this.client.getMailboxLock('INBOX');
            let movedCount = 0;
            let removedContactsCount = 0;
            try {
                // Critérios de busca para e-mails de erro, noreply e relatórios
                const searchCriteria = {
                    or: [
                        { from: 'noreply' },
                        { from: 'no-reply' },
                        { from: 'mailer-daemon' },
                        { from: 'postmaster' },
                        { subject: 'delivery status' },
                        { subject: 'undelivered' },
                        { subject: 'mensagem não entregue' },
                        { subject: 'falha na entrega' },
                        { subject: 'relatório' },
                        { subject: 'report' },
                    ]
                };
                const messages = await this.client.search(searchCriteria, { uid: true });
                if (!messages || messages.length === 0) {
                    return { success: true, movedCount: 0, removedContactsCount: 0 };
                }
                // Carrega contatos da planilha para cruzar dados de bounces/noreply
                let contacts = [];
                try {
                    contacts = await this.sheetsService.getContacts();
                }
                catch (e) { }
                // Analisa cada mensagem encontrada antes de mover
                for (const uid of messages) {
                    try {
                        const messageObj = await this.client.fetchOne(uid, { source: true, uid: true }, { uid: true });
                        if (messageObj && messageObj.source) {
                            const parsed = await (0, mailparser_1.simpleParser)(messageObj.source);
                            const emailText = `${parsed.subject || ''} ${parsed.text || ''} ${parsed.html || ''}`.toLowerCase();
                            const fromAddress = typeof parsed.from === 'object' && parsed.from?.value?.[0]?.address ? parsed.from.value[0].address.toLowerCase() : '';
                            // Procura se algum contato da planilha é mencionado no e-mail de bounce ou noreply/report
                            for (const contact of contacts) {
                                if (contact.email && contact.email.includes('@')) {
                                    const contactEmail = contact.email.toLowerCase().trim();
                                    if (emailText.includes(contactEmail) || fromAddress === contactEmail) {
                                        // Marca o contato na planilha como Hard Bounce / Noreply
                                        await this.sheetsService.updateContactResultOnly(contact.rowIndex, 'Hard Bounce / Noreply / Removido');
                                    }
                                }
                            }
                        }
                    }
                    catch (parseErr) {
                        console.error(`Erro ao analisar mensagem UID ${uid}:`, parseErr);
                    }
                }
                // Define a pasta de destino final com base na listagem
                let destination = targetFolder;
                const updatedList = await this.client.list();
                const foundFolder = updatedList.find(f => f.path.toLowerCase().includes('noreplay_relatório') || f.name.toLowerCase().includes('noreplay_relatório'));
                if (foundFolder) {
                    destination = foundFolder.path;
                }
                // Move os e-mails para a pasta especificada
                await this.client.messageMove(messages, destination, { uid: true });
                movedCount = messages.length;
                // Remove da planilha os contatos marcados como inválidos/bounces/noreply
                try {
                    removedContactsCount = await this.sheetsService.removeInvalidRows();
                }
                catch (removeErr) {
                    console.error('Erro ao remover contatos inválidos da planilha:', removeErr);
                }
                return { success: true, movedCount, removedContactsCount };
            }
            finally {
                lock.release();
            }
        }
        catch (error) {
            console.error('Erro na organização IMAP da Hostinger:', error);
            return { success: false, movedCount: 0, removedContactsCount: 0, error: error.message || 'Erro desconhecido na conexão IMAP' };
        }
        finally {
            try {
                await this.client.logout();
            }
            catch (e) { }
        }
    }
}
exports.ImapCleanerService = ImapCleanerService;
