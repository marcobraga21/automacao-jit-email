"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleSheetsService = void 0;
const googleapis_1 = require("googleapis");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
class GoogleSheetsService {
    auth = null;
    spreadsheetId;
    tabName;
    constructor() {
        this.spreadsheetId = process.env.GOOGLE_SHEET_ID || '';
        this.tabName = process.env.GOOGLE_SHEET_TAB_NAME || 'Página1';
        // 1. Tentar carregar via arquivo JSON local (service-account.json ou credentials.json) se existir na raiz
        const possibleKeyFiles = [
            path_1.default.join(process.cwd(), 'service-account.json'),
            path_1.default.join(process.cwd(), 'credentials.json'),
        ];
        let loadedFromFile = false;
        for (const filePath of possibleKeyFiles) {
            if (fs_1.default.existsSync(filePath)) {
                try {
                    const fileContent = fs_1.default.readFileSync(filePath, 'utf8');
                    const credentials = JSON.parse(fileContent);
                    this.auth = new googleapis_1.google.auth.JWT({
                        email: credentials.client_email,
                        key: credentials.private_key,
                        scopes: ['https://www.googleapis.com/auth/spreadsheets'],
                    });
                    loadedFromFile = true;
                    console.log(`Google Sheets autenticado via arquivo local: ${path_1.default.basename(filePath)}`);
                    break;
                }
                catch (e) {
                    console.error(`Erro ao carregar arquivo de credenciais ${filePath}:`, e);
                }
            }
        }
        // 2. Se não carregou por arquivo, tenta via Variáveis de Ambiente
        if (!loadedFromFile) {
            const clientEmail = process.env.GOOGLE_CLIENT_EMAIL || '';
            let privateKey = process.env.GOOGLE_PRIVATE_KEY || '';
            if (privateKey) {
                privateKey = privateKey.trim();
                if (privateKey.startsWith('"') && privateKey.endsWith('"')) {
                    privateKey = privateKey.slice(1, -1);
                }
                if (privateKey.startsWith("'") && privateKey.endsWith("'")) {
                    privateKey = privateKey.slice(1, -1);
                }
                privateKey = privateKey.replace(/\\n/g, '\n').replace(/\r\n/g, '\n');
            }
            if (this.spreadsheetId && clientEmail && privateKey) {
                this.auth = new googleapis_1.google.auth.JWT({
                    email: clientEmail,
                    key: privateKey,
                    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
                });
            }
        }
    }
    getSheetsClient() {
        if (!this.auth || !this.spreadsheetId) {
            throw new Error('Credenciais do Google Sheets incompletas nas variáveis de ambiente ou arquivo service-account.json ausente. Configure GOOGLE_SHEET_ID, GOOGLE_CLIENT_EMAIL e GOOGLE_PRIVATE_KEY ou envie o JSON.');
        }
        return googleapis_1.google.sheets({ version: 'v4', auth: this.auth });
    }
    /**
     * Lê todos os contatos da planilha (Colunas A até Q).
     */
    async getContacts() {
        const sheets = this.getSheetsClient();
        const range = `${this.tabName}!A2:Q1000`;
        const response = await sheets.spreadsheets.values.get({
            spreadsheetId: this.spreadsheetId,
            range,
        });
        const rows = response.data.values;
        if (!rows || rows.length === 0) {
            return [];
        }
        return rows.map((row, index) => {
            const rowIndex = index + 2;
            return {
                rowIndex,
                dataHora: row[0] || '',
                empresa: row[1] || '',
                nomeContato: row[2] || '',
                email: row[3] || '',
                whatsapp: row[4] || '',
                status: row[5] || '',
                email01: row[6] || '',
                email02: row[7] || '',
                email03: row[8] || '',
                email04: row[9] || '',
                email05: row[10] || '',
                email06: row[11] || '',
                email07: row[12] || '',
                email08: row[13] || '',
                email09: row[14] || '',
                email10: row[15] || '',
                resultado: row[16] || '',
            };
        });
    }
    /**
     * Atualiza o status, a data da etapa (Colunas G a P) e a Coluna Q (Resultado).
     */
    async updateContactStep(rowIndex, stepColumn, timestamp, resultado) {
        const sheets = this.getSheetsClient();
        const range = `${this.tabName}!${stepColumn}${rowIndex}`;
        await sheets.spreadsheets.values.update({
            spreadsheetId: this.spreadsheetId,
            range,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[timestamp]],
            },
        });
        if (resultado !== undefined) {
            const resultRange = `${this.tabName}!Q${rowIndex}`;
            await sheets.spreadsheets.values.update({
                spreadsheetId: this.spreadsheetId,
                range: resultRange,
                valueInputOption: 'USER_ENTERED',
                requestBody: {
                    values: [[resultado]],
                },
            });
        }
    }
    /**
     * Remove fisicamente as linhas cujos e-mails retornaram erro/hard bounce (coluna Q).
     */
    async removeInvalidRows(errorKeywords = ['inválido', 'hard bounce', 'não existe', 'rejeitado', 'blocked']) {
        const contacts = await this.getContacts();
        const sheets = this.getSheetsClient();
        const response = await sheets.spreadsheets.get({
            spreadsheetId: this.spreadsheetId,
        });
        const sheet = response.data.sheets?.find((s) => s.properties?.title === this.tabName);
        const sheetId = sheet?.properties?.sheetId;
        if (sheetId === undefined) {
            throw new Error(`Aba "${this.tabName}" não encontrada na planilha.`);
        }
        const invalidRows = contacts.filter(contact => {
            if (!contact.resultado)
                return false;
            const resLower = contact.resultado.toLowerCase();
            return errorKeywords.some(kw => resLower.includes(kw));
        });
        if (invalidRows.length === 0) {
            return 0;
        }
        invalidRows.sort((a, b) => b.rowIndex - a.rowIndex);
        const requests = invalidRows.map(contact => {
            const zeroBasedIndex = contact.rowIndex - 1;
            return {
                deleteDimension: {
                    range: {
                        sheetId: sheetId,
                        dimension: 'ROWS',
                        startIndex: zeroBasedIndex,
                        endIndex: zeroBasedIndex + 1,
                    },
                },
            };
        });
        await sheets.spreadsheets.batchUpdate({
            spreadsheetId: this.spreadsheetId,
            requestBody: {
                requests,
            },
        });
        return invalidRows.length;
    }
}
exports.GoogleSheetsService = GoogleSheetsService;
