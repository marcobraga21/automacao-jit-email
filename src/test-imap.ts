import dotenv from 'dotenv';
import { ImapCleanerService } from './services/imapCleaner.js';

dotenv.config();

async function testImapConnection() {
  console.log('=== TESTE DE CONEXÃO IMAP & ORGANIZADOR ===');
  console.log(`Host IMAP: ${process.env.IMAP_HOST || process.env.SMTP_HOST?.replace('smtp', 'imap') || 'imap.hostinger.com'}`);
  console.log(`Usuário: ${process.env.SMTP_USER || 'Não definido'}`);
  console.log('---------------------------------------------');

  const imapCleaner = new ImapCleanerService();

  console.log('Conectando ao IMAP e verificando organização da caixa de entrada...');
  try {
    const result = await imapCleaner.organizeInbox();
    console.log('Resultado do teste IMAP:', result);
    if (result.success) {
      console.log(`✅ Sucesso: IMAP conectado e processado. E-mails movidos: ${result.movedCount}, Contatos removidos: ${result.removedContactsCount}`);
    } else {
      console.error(`❌ Falha no IMAP: ${result.error}`);
    }
  } catch (error: any) {
    console.error('❌ Erro fatal no teste IMAP:', error.message);
  }
}

testImapConnection().catch(console.error);
