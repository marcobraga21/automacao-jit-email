# 📋 Regras e Especificações Técnicas do Projeto — Automação JIT (Domingos Guerra)

Este documento registra todas as regras, arquitetura, parâmetros de cadência, identidade visual e diretrizes operacionais implementadas no projeto de Automação de E-mails B2B.

---

## 1. Visão Geral do Projeto
Sistema automatizado de envio sequencial de e-mails corporativos (5 etapas: `EMAIL 01` a `EMAIL 05`) integrado ao **Google Sheets**, executado via **Cron (Vercel + Cron-job.org)**, com suporte a **Agente de IA (Anthropic Claude)** para resiliência e tratamento de exceções, mantendo e-mails respondíveis (`Reply-To`).

---

## 2. Identidade Visual e Marca
- **Razão Social / Nome da Marca:** Domingos Guerra — Confiabilidade Industrial
- **Slogan Oficial:** *"Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos"*
- **Paleta de Cores Corporativa:**
  - **Azul Executivo / Sobriedade:** `#13293D` (Títulos, cabeçalhos e identidade)
  - **Laranja Térmico / Acento:** `#D96B27` (Destaques e acentos)
  - **Cinza Tecnológico:** `#2B303A` (Textos corridos e parágrafos)
- **Assinatura Padrão:** Domingos Drumond Guerra (Diretor Técnico)

---

## 3. Estrutura da Planilha Google (Google Sheets)
A planilha possui exatamente 11 colunas obrigatórias (A até K):
1. **`DATA E HORA`** (Coluna A) — Carimbo de data/hora do último envio no fuso local (`America/Sao_Paulo`, offset `-03:00`).
2. **`EMPRESA`** (Coluna B) — Nome da empresa contatada (obrigatório no corpo do e-mail).
3. **`NOME DO CONTATO`** (Coluna C) — Nome do contato. *Regra de Fallback:* Se estiver em branco, o e-mail é endereçado ao `DEPARTAMENTO DE ENGENHARIA E NOVOS PROJETOS`.
4. **`EMAIL`** (Coluna D) — Endereço de e-mail do destinatário.
5. **`WHATSAPP`** (Coluna E) — Número de WhatsApp (preservado como contexto).
6. **`STATUS`** (Coluna F) — Vazio (elegível), `ENVIADO` ou `NÃO ENVIADO`.
7. **`EMAIL 01`** a **`EMAIL 05`** (Colunas G a K) — Data e hora exata do disparo de cada etapa da sequência.

---

## 4. Regras de Cadência, Intervalos e Anti-Spam
- **Intervalo Mínimo entre Etapas (`MIN_HOURS_BETWEEN_STEPS`):** 168 horas (7 dias / 1 semana exata) entre o `EMAIL 01` e o `EMAIL 02` (e assim sucessivamente até o `EMAIL 05`).
- **Dias Úteis Permitidos (`ALLOW_WEEKENDS=false`):** O sistema verifica se o dia é útil (segunda a sexta-feira). Finais de semana são ignorados para contagem do intervalo de cadência.
- **Janela de Horário Comercial (`BUSINESS_HOURS_START` / `END`):** Disparos permitidos estritamente entre 08h e 18h (Fuso: `America/Sao_Paulo`).
- **Jitter Humanizado (`JITTER_MIN_SECONDS` / `MAX_SECONDS`):** Pausa aleatória de 2 a 5 segundos (ou 8 a 15s) entre os disparos para simular ritmo humano.
- **Prevenção de Timeout Serverless (`MAX_EMAILS_PER_RUN`):** Configurado em `1` e-mail por execução do cron, garantindo que a função serverless encerre em 2-3 segundos com 100% de confiabilidade.
- **Frequência do Cron (Cron-job.org):** A cada 15 minutos (`*/15 * * * *`).

---

## 5. Aquecimento Inteligente de Domínio (Domain Warmup)
Para proteger a reputação do domínio contra bloqueios de spam, o sistema possui uma **Curva de Crescimento Progressivo (Ramp-up)** autônoma baseada na data do primeiro envio:
- **Semana 1 (Dias 0 a 7):** Máximo de **20 e-mails/dia**.
- **Semana 2 (Dias 8 a 14):** Máximo de **50 e-mails/dia**.
- **Semana 3 (Dias 15 a 21):** Máximo de **100 e-mails/dia**.
- **Semana 4 (Dias 22 a 30):** Máximo de **200 e-mails/dia**.
- **Após 30 dias:** Capacidade máxima configurada (`MAX_DAILY_EMAILS=500`).

---

## 6. Servidor de E-mail & Provedor (SMTP)
- **Protocolo:** Nodemailer com SMTP genérico configurável via variáveis de ambiente (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`).
- **Respostas Diretas (`Reply-To`):** Configurado para que o destinatário responda diretamente à caixa de entrada do remetente sem endereços *no-reply*.
- **Produção:** Compatível com Gmail (com Senha de Aplicativo) e migrável para domínio próprio com registros **SPF, DKIM e DMARC** configurados no DNS.

---

## 7. Agente de IA (Anthropic Claude)
- Integrado via `@anthropic-ai/sdk` (`aiAgent.ts`).
- **Funções:** Classificação e decisão em exceções de envio/bounces (`RETRY`, `MARK_FAILED`, `SKIP`), refinamento de tom corporativo sem alterar fatos, e geração de resumos executivos de execução.

---

## 8. Arquitetura de Deploy (Vercel)
- Hospedado na **Vercel** como função Serverless (`src/api/cron.ts`).
- Protegido por Token Secreto (`CRON_SECRET=jit_secret_token_123456`) validado via cabeçalho ou parâmetro de URL (`?secret=...`).
- Versionado no GitHub (`https://github.com/marcobraga21/automacao-jit-email.git`).
