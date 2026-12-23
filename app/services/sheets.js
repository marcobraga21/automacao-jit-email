"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GoogleSheetsService = void 0;
const googleapis_1 = require("googleapis");
class GoogleSheetsService {
    auth = null;
    spreadsheetId;
    tabName;
    constructor() {
        this.spreadsheetId = process.env.GOOGLE_SHEET_ID || '';
        this.tabName = process.env.GOOGLE_SHEET_TAB_NAME || 'Página1';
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
    getSheetsClient() {
        if (!this.auth || !this.spreadsheetId) {
            throw new Error('Credenciais do Google Sheets incompletas nas variáveis de ambiente. Configure GOOGLE_SHEET_ID, GOOGLE_CLIENT_EMAIL e GOOGLE_PRIVATE_KEY.');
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
    async updateContactProgress(rowIndex, status, stepColumn, timestamp, resultado = 'Entregue / Válido') {
        const sheets = this.getSheetsClient();
        const stepColMap = {
            'EMAIL 01': 'G',
            'EMAIL 02': 'H',
            'EMAIL 03': 'I',
            'EMAIL 04': 'J',
            'EMAIL 05': 'K',
            'EMAIL 06': 'L',
            'EMAIL 07': 'M',
            'EMAIL 08': 'N',
            'EMAIL 09': 'O',
            'EMAIL 10': 'P',
        };
        const targetColLetter = stepColMap[stepColumn];
        if (!targetColLetter) {
            throw new Error(`Etapa de e-mail inválida: ${stepColumn}`);
        }
        const updates = [
            {
                range: `${this.tabName}!A${rowIndex}`,
                values: [[timestamp]],
            },
            {
                range: `${this.tabName}!F${rowIndex}`,
                values: [[status]],
            },
            {
                range: `${this.tabName}!${targetColLetter}${rowIndex}`,
                values: [[timestamp]],
            },
            {
                range: `${this.tabName}!Q${rowIndex}`,
                values: [[resultado]],
            },
        ];
        await sheets.spreadsheets.values.batchUpdate({
            spreadsheetId: this.spreadsheetId,
            requestBody: {
                valueInputOption: 'USER_ENTERED',
                data: updates,
            },
        });
    }
    /**
     * Atualiza apenas a Coluna Q (Resultado) ou Status em caso de falha.
     */
    async updateContactResultOnly(rowIndex, resultado) {
        const sheets = this.getSheetsClient();
        await sheets.spreadsheets.values.update({
            spreadsheetId: this.spreadsheetId,
            range: `${this.tabName}!Q${rowIndex}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[resultado]],
            },
        });
    }
    /**
     * Remove fisicamente da planilha as linhas que contêm erros ou hard bounces na coluna Q (Resultado).
     * Executa de baixo para cima para preservar a integridade dos índices das linhas.
     */
    async removeInvalidRows() {
        const contacts = await this.getContacts();
        const invalidRows = contacts.filter(c => {
            const res = (c.resultado || '').toLowerCase();
            return res.includes('inválido') || res.includes('hard bounce') || res.includes('erro no envio');
        });
        if (invalidRows.length === 0) {
            return 0;
        }
        const sheets = this.getSheetsClient();
        const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId: this.spreadsheetId });
        const sheet = spreadsheet.data.sheets?.find(s => s.properties?.title === this.tabName);
        const sheetId = sheet?.properties?.sheetId;
        if (sheetId === undefined) {
            throw new Error(`Não foi possível localizar o ID numérico da aba "${this.tabName}" no Google Sheets.`);
        }
        const sortedRows = invalidRows.sort((a, b) => b.rowIndex - a.rowIndex);
        const requests = sortedRows.map(row => ({
            deleteDimension: {
                range: {
                    sheetId: sheetId,
                    dimension: 'ROWS',
                    startIndex: row.rowIndex - 1,
                    endIndex: row.rowIndex,
                }
            }
        }));
        await sheets.spreadsheets.batchUpdate({
            spreadsheetId: this.spreadsheetId,
            requestBody: {
                requests,
            },
        });
        return sortedRows.length;
    }
    async updateStatus(rowIndex, status) {
        const sheets = this.getSheetsClient();
        await sheets.spreadsheets.values.update({
            spreadsheetId: this.spreadsheetId,
            range: `${this.tabName}!F${rowIndex}`,
            valueInputOption: 'USER_ENTERED',
            requestBody: {
                values: [[status]],
            },
        });
    }
}
exports.GoogleSheetsService = GoogleSheetsService;
