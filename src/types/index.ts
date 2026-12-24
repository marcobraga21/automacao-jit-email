export interface ContactRow {
  rowIndex: number; // 1-based index in Google Sheet
  dataHora: string;
  empresa: string;
  nomeContato: string;
  email: string;
  whatsapp: string;
  status: string;
  email01: string;
  email02: string;
  email03: string;
  email04: string;
  email05: string;
  email06: string;
  email07: string;
  email08: string;
  email09: string;
  email10: string;
  email11: string;
  resultado: string; // Coluna Q: Resultado do envio / Validação do e-mail
}

export type EmailStep =
  | 'EMAIL 01'
  | 'EMAIL 02'
  | 'EMAIL 03'
  | 'EMAIL 04'
  | 'EMAIL 05'
  | 'EMAIL 06'
  | 'EMAIL 07'
  | 'EMAIL 08'
  | 'EMAIL 09'
  | 'EMAIL 10'
  | 'EMAIL 11';

export interface EmailTemplateContent {
  subject: string;
  bodyHtml: string;
  bodyText: string;
}

export interface ExecutionReport {
  timestamp: string;
  totalProcessed: number;
  sentCount: number;
  failedCount: number;
  skippedCount: number;
  details: {
    email: string;
    empresa: string;
    step?: string;
    status: 'SENT' | 'FAILED' | 'SKIPPED' | 'DRY_RUN';
    reason?: string;
  }[];
  aiSummary: string;
}

export interface AiAgentDecision {
  action: 'PROCEED' | 'RETRY' | 'MARK_FAILED' | 'SKIP';
  reason: string;
  adjustedSubject?: string;
  adjustedBody?: string;
}
