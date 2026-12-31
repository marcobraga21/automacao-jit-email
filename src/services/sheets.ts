import { google } from 'googleapis';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { ContactRow, EmailStep } from '../types/index.js';

export class GoogleSheetsService {
  private auth: any = null;
  private spreadsheetId: string;
  private tabName: string;

  private sanitizePrivateKey(rawKey: string): string {
    let key = rawKey.trim();
    if ((key.startsWith('"') && key.endsWith('"')) || (key.startsWith("'") && key.endsWith("'"))) {
      key = key.slice(1, -1).trim();
    }
    key = key
      .replace(/\\\\n/g, '\n')
      .replace(/\\n/g, '\n')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n');

    try {
      const keyObj = crypto.createPrivateKey({ key, format: 'pem' });
      key = keyObj.export({ format: 'pem', type: 'pkcs8' }).toString();
    } catch (err: any) {
      // fallback
    }
    return key;
  }

  constructor() {
    this.spreadsheetId = process.env.GOOGLE_SHEET_ID || '';
    this.tabName = (process.env.GOOGLE_SHEET_TAB_NAME || 'Página 1').replace(/^['"]+|['"]+$/g, '').trim();

    let loadedFromFile = false;
    try {
      const currentDirFiles = fs.readdirSync(process.cwd());
      for (const file of currentDirFiles) {
        if (file.endsWith('.json')) {
          const fullPath = path.join(process.cwd(), file);
          try {
            const content = fs.readFileSync(fullPath, 'utf8');
            if (content.includes('private_key') && content.includes('client_email')) {
              const credentials = JSON.parse(content);
              const sanitizedKey = this.sanitizePrivateKey(credentials.private_key);
              this.auth = new google.auth.JWT({
                email: credentials.client_email,
                key: sanitizedKey,
                scopes: ['https://www.googleapis.com/auth/spreadsheets'],
              });
              loadedFromFile = true;
              break;
            }
          } catch (err) {}
        }
      }
    } catch (err) {}

    if (!loadedFromFile) {
      const possibleKeyFiles = [
        path.join(process.cwd(), 'service-account.json'),
        path.join(process.cwd(), 'service-account.json.json'),
        path.join(process.cwd(), 'public_html', 'service-account.json'),
        '/home/u409326264/domains/domingosguerra.com.br/public_html/service-account.json',
      ];
      for (const filePath of possibleKeyFiles) {
        if (fs.existsSync(filePath)) {
          try {
            const fileContent = fs.readFileSync(filePath, 'utf8');
            const credentials = JSON.parse(fileContent);
            const sanitizedKey = this.sanitizePrivateKey(credentials.private_key);
            this.auth = new google.auth.JWT({
              email: credentials.client_email,
              key: sanitizedKey,
              scopes: ['https://www.googleapis.com/auth/spreadsheets'],
            });
            loadedFromFile = true;
            break;
          } catch (e) {}
        }
      }
    }

    if (!loadedFromFile) {
      const clientEmail = process.env.GOOGLE_CLIENT_EMAIL || '';
      const privateKey = process.env.GOOGLE_PRIVATE_KEY || '';

      if (this.spreadsheetId && clientEmail && privateKey) {
        const sanitizedKey = this.sanitizePrivateKey(privateKey);
        this.auth = new google.auth.JWT({
          email: clientEmail,
          key: sanitizedKey,
          scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });
      }
    }
  }

  private getSheetsClient() {
    if (!this.auth || !this.spreadsheetId) {
      throw new Error('Credenciais do Google Sheets incompletas.');
    }
    return google.sheets({ version: 'v4', auth: this.auth });
  }

  private async getActiveTabName(): Promise<string> {
    const requestedTab = this.tabName || 'Página 1';
    const sheets = this.getSheetsClient();

    const res = await sheets.spreadsheets.get({
      spreadsheetId: this.spreadsheetId,
    });

    const availableTabs = (res.data.sheets || [])
      .map(sheet => sheet.properties?.title)
      .filter((title): title is string => Boolean(title));

    if (!availableTabs.includes(requestedTab)) {
      throw new Error(
        `A aba configurada não foi encontrada: "${requestedTab}". ` +
        `Abas disponíveis: ${availableTabs.join(', ')}`
      );
    }

    return requestedTab;
  }

  private formatRange(sheetName: string, a1Notation: string): string {
    const clean = sheetName.replace(/^['"]+|['"]+$/g, '').trim();
    return `'${clean}'!${a1Notation}`;
  }

  /**
   * Lê todos os contatos da planilha (Colunas A até Q).
   */
  async getContacts(): Promise<ContactRow[]> {
    const sheets = this.getSheetsClient();
    const tab = await this.getActiveTabName();
    const range = this.formatRange(tab, 'A2:R');

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: this.spreadsheetId,
      range,
    });

    const rows = response.data.values;
    if (!rows || rows.length === 0) {
      return [];
    }

    return rows.map((row: any[], index: number) => {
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
        email11: row[16] || '',
        resultado: row[17] || '',
      };
    });
  }

  /**
   * Atualiza o status, a data da etapa (Colunas G a Q) e a Coluna R (Resultado).
   */
  async updateContactProgress(
    rowIndex: number,
    status: string,
    stepColumn: EmailStep,
    timestamp: string,
    resultado: string = 'Entregue / Válido'
  ): Promise<void> {
    const sheets = this.getSheetsClient();
    const tab = await this.getActiveTabName();

    const stepColMap: Record<EmailStep, string> = {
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
      'EMAIL 11': 'Q',
    };

    const targetColLetter = stepColMap[stepColumn];

    try {
      await sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: this.formatRange(tab, `A${rowIndex}`),
        valueInputOption: 'USER_ENTERED',
        requestBody: { values: [[timestamp]] },
      });
    } catch (e) {}

    try {
      await sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: this.formatRange(tab, `F${rowIndex}`),
        valueInputOption: 'USER_ENTERED',
        requestBody: { values: [[status]] },
      });
    } catch (e) {}

    if (targetColLetter) {
      try {
        await sheets.spreadsheets.values.update({
          spreadsheetId: this.spreadsheetId,
          range: this.formatRange(tab, `${targetColLetter}${rowIndex}`),
          valueInputOption: 'USER_ENTERED',
          requestBody: { values: [[timestamp]] },
        });
      } catch (e) {}
    }

    if (resultado !== undefined) {
      try {
        await sheets.spreadsheets.values.update({
          spreadsheetId: this.spreadsheetId,
          range: this.formatRange(tab, `R${rowIndex}`),
          valueInputOption: 'USER_ENTERED',
          requestBody: { values: [[resultado]] },
        });
      } catch (e) {}
    }
  }

  /**
   * Atualiza apenas a Coluna R (Resultado) ou Status em caso de falha.
   */
  async updateContactResultOnly(rowIndex: number, resultado: string): Promise<void> {
    const sheets = this.getSheetsClient();
    const tab = await this.getActiveTabName();
    try {
      await sheets.spreadsheets.values.update({
        spreadsheetId: this.spreadsheetId,
        range: this.formatRange(tab, `R${rowIndex}`),
        valueInputOption: 'USER_ENTERED',
        requestBody: {
          values: [[resultado]],
        },
      });
    } catch (e) {}
  }

  /**
   * Atualiza o resultado de um contato buscando pelo e-mail.
   */
  async updateContactResultByEmail(email: string, resultado: string): Promise<boolean> {
    try {
      const contacts = await this.getContacts();
      const cleanEmail = email.toLowerCase().trim();
      const contact = contacts.find(c => c.email.toLowerCase().trim() === cleanEmail);
      if (contact) {
        await this.updateContactResultOnly(contact.rowIndex, resultado);
        return true;
      }
    } catch (e) {}
    return false;
  }

  /**
   * Move os contatos inválidos/bounces/noreply para a aba "Página_noreplay" e os remove da aba ativa.
   */
  async removeInvalidRows(): Promise<number> {
    const contacts = await this.getContacts();
    const invalidRows = contacts.filter(c => {
      const res = (c.resultado || '').toLowerCase();
      return res.includes('inválido') || res.includes('hard bounce') || res.includes('erro no envio') || res.includes('noreply');
    });

    if (invalidRows.length === 0) {
      return 0;
    }

    const sheets = this.getSheetsClient();
    const tab = await this.getActiveTabName();
    const spreadsheet = await sheets.spreadsheets.get({ spreadsheetId: this.spreadsheetId });
    const cleanTab = tab.replace(/^['"]+|['"]+$/g, '').trim();
    const sheet = spreadsheet.data.sheets?.find(s => s.properties?.title === cleanTab);
    const sheetId = sheet?.properties?.sheetId;

    if (sheetId === undefined) {
      throw new Error(`Não foi possível localizar o ID numérico da aba "${tab}" no Google Sheets.`);
    }

    const archiveTabName = 'Página_noreplay';
    const existingTabs = (spreadsheet.data.sheets || []).map(s => s.properties?.title);

    if (!existingTabs.includes(archiveTabName)) {
      try {
        await sheets.spreadsheets.batchUpdate({
          spreadsheetId: this.spreadsheetId,
          requestBody: {
            requests: [{
              addSheet: {
                properties: { title: archiveTabName }
              }
            }]
          }
        });
      } catch (e) {}
    }

    const rowValuesToArchive: any[][] = [];
    for (const row of invalidRows) {
      try {
        const res = await sheets.spreadsheets.values.get({
          spreadsheetId: this.spreadsheetId,
          range: this.formatRange(cleanTab, `A${row.rowIndex}:R${row.rowIndex}`),
        });
        if (res.data.values && res.data.values[0]) {
          rowValuesToArchive.push(res.data.values[0]);
        }
      } catch (e) {}
    }

    if (rowValuesToArchive.length > 0) {
      try {
        await sheets.spreadsheets.values.append({
          spreadsheetId: this.spreadsheetId,
          range: this.formatRange(archiveTabName, 'A1'),
          valueInputOption: 'USER_ENTERED',
          requestBody: {
            values: rowValuesToArchive,
          },
        });
      } catch (e) {
        console.error('Erro ao arquivar contatos na aba Página_noreplay:', e);
      }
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
}
