"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const mailer_js_1 = require("./services/mailer.js");
dotenv_1.default.config();
async function testSmtpConnection() {
    console.log('=== TESTE DE CONEXÃO SMTP (DOMÍNIO PRÓPRIO) ===');
    console.log(`Host: ${process.env.SMTP_HOST || 'Não definido'}`);
    console.log(`Porta: ${process.env.SMTP_PORT || 'Não definido'}`);
    console.log(`Usuário: ${process.env.SMTP_USER || 'Não definido'}`);
    console.log(`Remetente: ${process.env.EMAIL_FROM_ADDRESS || 'Não definido'}`);
    console.log('---------------------------------------------');
    const mailer = new mailer_js_1.MailerService();
    console.log('Verificando conexão com o servidor SMTP...');
    const isConnected = await mailer.verifyConnection();
    if (isConnected) {
        console.log('✅ SUCESSO: Conexão SMTP estabelecida com sucesso!');
        // Opcional: Enviar e-mail de teste se solicitado ou se houver destinatário de teste
        const testRecipient = process.env.TEST_EMAIL_RECIPIENT || process.env.SMTP_USER;
        if (testRecipient) {
            console.log(`Enviando e-mail de teste para ${testRecipient}...`);
            const result = await mailer.sendEmail({
                to: testRecipient,
                subject: 'Teste de Conectividade SMTP — Domingos Guerra',
                html: '<div style="font-family:Arial; padding:16px; color:#13293D;"><h2>Teste Bem-Sucedido!</h2><p>O sistema de automação da Domingos Guerra está conectado com sucesso ao e-mail de domínio próprio.</p></div>',
                text: 'Teste Bem-Sucedido! O sistema de automação da Domingos Guerra está conectado com sucesso ao e-mail de domínio próprio.'
            });
            if (result.success) {
                console.log(`✅ E-mail de teste enviado com sucesso! MessageID: ${result.messageId}`);
            }
            else {
                console.error(`❌ Erro ao enviar e-mail de teste: ${result.error}`);
            }
        }
    }
    else {
        console.error('❌ FALHA: Não foi possível conectar ao servidor SMTP. Verifique suas credenciais no arquivo .env');
    }
}
testSmtpConnection().catch(console.error);
