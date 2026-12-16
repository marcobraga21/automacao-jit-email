import { CadenceEngine } from '../engine/cadenceEngine.js';

/**
 * Endpoint de Cron universal (compatível com Vercel Serverless Function / Netlify Scheduled Function / Execução Manual via CLI).
 */
export default async function handler(req: any, res: any) {
  try {
    // Validação de token de segurança (Bearer token ou query param secret)
    const authHeader = req.headers?.authorization || req.headers?.['x-cron-secret'];
    const querySecret = req.query?.secret;
    const expectedSecret = process.env.CRON_SECRET;

    if (expectedSecret) {
      const providedSecret = authHeader ? authHeader.replace('Bearer ', '') : querySecret;
      if (providedSecret !== expectedSecret) {
        if (res && typeof res.status === 'function') {
          return res.status(401).json({ error: 'Não autorizado. Token secreto inválido.' });
        }
        console.error('Erro: Acesso não autorizado ao cron.');
        return;
      }
    }

    console.log('Iniciando ciclo de cadência de e-mails JIT...');
    const engine = new CadenceEngine();
    const report = await engine.runCadenceCycle();

    console.log('Ciclo de cadência concluído:', JSON.stringify(report, null, 2));

    if (res && typeof res.status === 'function') {
      return res.status(200).json({
        success: true,
        message: 'Ciclo de automação JIT executado com sucesso.',
        report,
      });
    }
  } catch (error: any) {
    console.error('Erro fatal na execução do Cron JIT:', error);
    if (res && typeof res.status === 'function') {
      return res.status(500).json({
        success: false,
        error: error.message || 'Erro interno no servidor.',
      });
    }
  }
}

// Se executado diretamente via Node / tsx (ex: npm run dev ou dry-run)
if (process.argv[1] && process.argv[1].endsWith('cron.ts')) {
  console.log('Executando cron via CLI...');
  if (process.env.npm_lifecycle_event === 'dry-run' || process.argv.includes('--dry-run')) {
    process.env.DRY_RUN = 'true';
  }
  handler({}, {
    status: (code: number) => ({
      json: (data: any) => console.log(`[Status ${code}]`, JSON.stringify(data, null, 2))
    })
  });
}
