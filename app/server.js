"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const dotenv_1 = __importDefault(require("dotenv"));
const cron_js_1 = __importDefault(require("./api/cron.js"));
dotenv_1.default.config();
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
            await (0, cron_js_1.default)(customReq, customRes);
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
    console.log(`JIT Automation Server running on port ${PORT}`);
});
