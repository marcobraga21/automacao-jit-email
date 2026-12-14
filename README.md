# 🚀 Automação de E-mails JIT (Google Sheets + Nodemailer + Agente de IA + Serverless)

Sistema completo, modular, seguro e pronto para produção para envio sequencial automatizado de e-mails (até 5 etapas: `EMAIL 01` a `EMAIL 05`) alimentado por **Google Sheets**, executado periodicamente via **Cron**, com suporte a **Agente de IA (Claude)** para resiliência e tratamento de exceções, permitindo respostas diretas dos destinatários.

---

## 📂 Arquitetura de Pastas e Arquivos

```text
AUTOMAÇÃO_JIT/
├── src/
│   ├── api/
│   │   └── cron.ts           # Endpoint serverless do Cron (compatível com Vercel / Netlify / CLI)
│   ├── config/               # Configurações e validações de ambiente
│   ├── engine/
│   │   └── cadenceEngine.ts  # Motor de cadência, anti-spam, jitter e horário comercial
│   ├── services/
│   │   ├── aiAgent.ts        # Agente de IA (Anthropic Claude) para resiliência e revisões
│   │   ├── mailer.ts         # Adaptador SMTP/Nodemailer respondível (Yahoo / Domínio Próprio)
│   │   └── sheets.ts         # Cliente Google Sheets API (Service Account)
│   ├── templates/
│   │   ├── email01.ts        # Modelo de e-mail 01
│   │   ├── email02.ts        # Modelo de e-mail 02
│   │   ├── email03.ts        # Modelo de e-mail 03
│   │   ├── email04.ts        # Modelo de e-mail 04
│   │   └── email05.ts        # Modelo de e-mail 05
│   └── types/
│       └── index.ts          # Definições de tipos TypeScript
├── .env.example              # Exemplo de variáveis de ambiente
├── .gitignore                # Arquivos ignorados pelo Git
├── package.json              # Dependências e scripts npm
├── tsconfig.json             # Configuração do TypeScript
├── vercel.json               # Configuração de deploy e cron na Vercel
└── netlify.toml              # Configuração de deploy e scheduled functions na Netlify
```

---

## 📊 1. Configuração da Planilha Google (Google Sheets)

Sua planilha deve conter exatamente as seguintes colunas na primeira linha (de `A` até `K`):

1. **`DATA E HORA`** (Coluna A) — Data/hora do último envio.
2. **`EMPRESA`** (Coluna B) — Nome da empresa (obrigatório no corpo do e-mail).
3. **`NOME DO CONTATO`** (Coluna C) — Nome da pessoa. *Fallback automático*: se vazio, direciona ao `DEPARTAMENTO DE ENGENHARIA E NOVOS PROJETOS`.
4. **`EMAIL`** (Coluna D) — E-mail do destinatário.
5. **`WHATSAPP`** (Coluna E) — Número de WhatsApp (preservado como contexto).
6. **`STATUS`** (Coluna F) — Vazio (elegível), `ENVIADO` ou `NÃO ENVIADO`.
7. **`EMAIL 01`** a **`EMAIL 05`** (Colunas G a K) — Data e hora exata do envio de cada etapa.

### Como criar a Service Account no Google Cloud:
1. Acesse o [Google Cloud Console](https://console.cloud.google.com/).
2. Crie um novo projeto e ative a **Google Sheets API**.
3. Vá em **IAM e Administrador > Contas de Serviço** e clique em **Criar Conta de Serviço**.
4. Baixe a chave JSON da conta de serviço gerada e copie:
   - O e-mail (`client_email`)
   - A chave privada (`private_key`)
5. **Compartilhe sua Planilha Google** com o e-mail da conta de serviço (`...iam.gserviceaccount.com`) dando permissão de **Editor**.

---

## ✉️ 2. Configuração de E-mail (Yahoo Mail para Testes & Domínio Próprio em Produção)

O sistema utiliza **Nodemailer** com SMTP 100% configurável via variáveis de ambiente, permitindo migração sem alterar nenhuma linha de código.

### 🧪 Testes Iniciais com Yahoo Mail:
1. Acesse sua conta do Yahoo Mail e ative a **Verificação em Duas Etapas**.
2. Vá em **Segurança da Conta > Senhas de Aplicativo** e gere uma senha específica para aplicativo.
3. Configure no seu `.env`:
   ```env
   SMTP_HOST=smtp.mail.yahoo.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=seu-email@yahoo.com
   SMTP_PASS=sua-senha-de-aplicativo-do-yahoo
   EMAIL_FROM_NAME="Seu Nome"
   EMAIL_FROM_ADDRESS=seu-email@yahoo.com
   EMAIL_REPLY_TO=seu-email@yahoo.com
   ```
   *Dica:* Para testes iniciais, mantenha lotes pequenos (`MAX_EMAILS_PER_RUN=3`) para evitar bloqueios temporários do provedor.

### 🚀 Migração para Domínio Próprio em Produção:
Quando for para produção (ex: Google Workspace, Zoho, Titan, Hostinger):
1. Atualize as variáveis no painel da Vercel ou Netlify:
   ```env
   SMTP_HOST=smtp.gmail.com (ou do seu provedor)
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=contato@seudominio.com.br
   SMTP_PASS=sua_senha_smtp
   EMAIL_FROM_ADDRESS=contato@seudominio.com.br
   EMAIL_REPLY_TO=contato@seudominio.com.br
   ```
2. **Configuração DNS obrigatória** para evitar spam:
   - **SPF**: `v=spf1 include:_spf.google.com ~all` (ou do seu provedor SMTP)
   - **DKIM**: Ative no painel do seu provedor de domínio/e-mail e adicione o registro CNAME/TXT fornecido.
   - **DMARC**: Adicione um registro TXT em `_dmarc.seudominio.com.br` com valor: `v=DMARC1; p=none; rua=mailto:admin@seudominio.com.br`

---

## 🤖 3. Agente de IA (Anthropic Claude)

O agente de IA integrado (`src/services/aiAgent.ts`) atua em três frentes:
1. **Classificação e Exceções:** Avalia erros de SMTP ou bounces temporários/permanentes e decide se deve tentar novamente (`RETRY`), marcar falha (`MARK_FAILED`) ou pular (`SKIP`).
2. **Micro-personalização Segura:** Realiza revisões sutis de tom e clareza nos modelos de e-mail sem alterar fatos, ofertas ou chamadas para ação.
3. **Resumo Executivo:** Gera relatórios estruturados ao final de cada execução do cron.

Configure sua chave no `.env`:
```env
ANTHROPIC_API_KEY=sk-ant-api03-...
```

---

## ⚙️ 4. Execução Local e Dry-Run

1. Instale as dependências:
   ```bash
   npm install
   ```
2. Copie o arquivo de exemplo e preencha suas chaves:
   ```bash
   cp .env.example .env
   ```
3. **Executar em modo Simulação (*Dry Run*):**
   *(Testa todo o fluxo, valida planilhas e templates sem enviar e-mails reais nem alterar a planilha)*
   ```bash
   npm run dry-run
   ```
4. **Executar em modo desenvolvimento:**
   ```bash
   npm run dev
   ```

---

## ☁️ 5. Deploy na Vercel ou Netlify

### Na Vercel:
1. Suba o código para um repositório no **GitHub**.
2. Importe o projeto na [Vercel](https://vercel.com).
3. Adicione todas as variáveis de ambiente do seu `.env` nas **Environment Variables** do projeto.
4. O arquivo `vercel.json` já configura a rota `/api/cron` e o agendamento automático para dias úteis às 9h e 14h (`0 9,14 * * 1-5`).

### Na Netlify:
1. Importe o repositório na [Netlify](https://netlify.com).
2. Configure as variáveis de ambiente no painel da Netlify.
3. O arquivo `netlify.toml` já está pronto com as configurações de build e functions.

---

## 🛡️ Segurança e Regras Anti-Spam
- **Horário Comercial:** Respeita horários configurados (ex: 8h às 18h) no fuso `America/Sao_Paulo`.
- **Jitter Humano:** Insere pausas aleatórias (ex: 30 a 90 segundos) entre envios para simular comportamento humano.
- **Limites de Disparo:** Controlado por `MAX_EMAILS_PER_RUN` e `MAX_DAILY_EMAILS`.
- **Token de Segurança:** O endpoint de cron é protegido pelo cabeçalho `X-Cron-Secret` / `Authorization: Bearer <CRON_SECRET>`.
- **Respostas Diretas:** Configurado com `Reply-To` válido para conversas diretas na caixa de entrada.
