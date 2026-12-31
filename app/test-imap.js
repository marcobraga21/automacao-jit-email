"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const imapCleaner_js_1 = require("./services/imapCleaner.js");
dotenv_1.default.config();
async function testImapConnection() {
    console.log('=== TESTE DE CONEXÃO IMAP & ORGANIZADOR ===');
    console.log(`Host IMAP: ${process.env.IMAP_HOST || process.env.SMTP_HOST?.replace('smtp', 'imap') || 'imap.hostinger.com'}`);
    console.log(`Usuário: ${process.env.SMTP_USER || 'Não definido'}`);
    console.log('---------------------------------------------');
    const imapCleaner = new imapCleaner_js_1.ImapCleanerService();
    console.log('Conectando ao IMAP e verificando organização da caixa de entrada...');
    try {
        const result = await imapCleaner.organizeInbox();
        console.log('Resultado do teste IMAP:', result);
        if (result.success) {
            console.log(`✅ Sucesso: IMAP conectado e processado. E-mails movidos: ${result.movedCount}, Contatos removidos: ${result.removedContactsCount}`);
        }
        else {
            console.error(`❌ Falha no IMAP: ${result.error}`);
        }
    }
    catch (error) {
        console.error('❌ Erro fatal no teste IMAP:', error.message);
    }
}
testImapConnection().catch(console.error);
