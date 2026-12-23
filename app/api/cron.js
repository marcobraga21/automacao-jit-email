"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = handler;
const http_1 = __importDefault(require("http"));
const cadenceEngine_js_1 = require("../engine/cadenceEngine.js");
/**
 * Endpoint de Cron universal (compatível com Vercel Serverless Function / Netlify Scheduled Function / Execução Manual via CLI / Hostinger Node.js).
 */
async function handler(req, res) {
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
        const engine = new cadenceEngine_js_1.CadenceEngine();
        const report = await engine.runCadenceCycle();
        console.log('Ciclo de cadência concluído:', JSON.stringify(report, null, 2));
        if (res && typeof res.status === 'function') {
            return res.status(200).json({
                success: true,
                message: 'Ciclo de automação JIT executado com sucesso.',
                report,
            });
        }
    }
    catch (error) {
        console.error('Erro fatal na execução do Cron JIT:', error);
        if (res && typeof res.status === 'function') {
            return res.status(500).json({
                success: false,
                error: error.message || 'Erro interno no servidor.',
            });
        }
    }
}
// Se executado como aplicação principal (ex: Hostinger Node.js daemon ou npm start)
if (process.env.PORT || process.argv[1]?.endsWith('cron.js') || process.argv[1]?.endsWith('cron.ts')) {
    const PORT = process.env.PORT || 3000;
    const server = http_1.default.createServer(async (req, res) => {
        const url = req.url || '';
        const parsedUrl = new URL(url, `http://${req.headers.host || 'localhost'}`);
        const pathname = parsedUrl.pathname;
        const query = {};
        parsedUrl.searchParams.forEach((value, key) => {
            query[key] = value;
        });
        const customReq = {
            headers: req.headers,
            query,
            method: req.method,
            url: req.url,
        };
        const customRes = {
            status: (code) => ({
                json: (data) => {
                    res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8' });
                    res.end(JSON.stringify(data));
                },
                send: (body) => {
                    res.writeHead(code, { 'Content-Type': 'text/plain; charset=utf-8' });
                    res.end(body);
                }
            })
        };
        if (pathname === '/api/cron' || pathname === '/cron') {
            try {
                await handler(customReq, customRes);
            }
            catch (err) {
                res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify({ success: false, error: err.message || 'Internal Server Error' }));
            }
        }
        else {
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({
                status: 'online',
                service: 'JIT Automation Engine — Domingos Guerra',
                endpoints: {
                    cron: '/api/cron?secret=YOUR_CRON_SECRET'
                },
                timestamp: new Date().toISOString()
            }));
        }
    });
    server.listen(Number(PORT), '0.0.0.0', () => {
        console.log(`JIT Automation HTTP Server running on port ${PORT}`);
    });
}
