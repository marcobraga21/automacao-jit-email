# Book Técnico & Guia de Referência Visual — Janelas de Inspeção Termográfica (JIT Brasil)

> **Finalidade:** Documento oficial de referência técnica, dimensional e construtiva para orientar **todas as gerações de imagens, fotos puras e criativos** da linha **JIT® (Domingos Guerra / JIT Brasil)**. Nenhuma imagem deve ser aprovada se violar as regras construtivas e de proporção abaixo.

---

## 1. Regras Construtivas Inegociáveis (O que a IA NÃO pode errar)

1. **Nada de "escotilha" gigante:**
   - A JIT é um componente **compacto** (~7 cm a ~13 cm de diâmetro total).
   - Em portas de painéis elétricos / CCMs, cada janela ocupa cerca de **1/7 a 1/8 da largura da porta** (é comum haver 2, 3 ou mais janelas alinhadas na mesma porta).
   - Em caixas de ligação de motores (ex.: WEG) e transformadores, 1 a 3 janelas cabem confortavelmente na tampa sem dominar a peça.
2. **Sem "coroa" de 8–12 parafusos sextavados aparentes:**
   - Os modelos **Quick-JIT™ (rosca, modelos AR/IR)** usam furo único e possuem corpo circular limpo, **sem** vários parafusos perimetrais na flange externa.
   - Os modelos com fixação em parafusos (**AL/IL**, chapa > 7 mm) usam exatamente **3 parafusos de aço inox (`JIT 50`)** ou **4 parafusos de aço inox (`JIT 75` e `JIT 100`)**.
   - Na face frontal da tampa há apenas o **dispositivo trava-tampa** (ou 2 rebaixos laterais com parafusos Phillips na tampa metálica removível).
3. **Abertura da tampa articulada (`JIT-Flip™`):**
   - Dobradiça localizada **na parte inferior**; a tampa abre **sempre para baixo**.
   - Trava superior (**dispositivo trava-tampa**).
   - **Regra de material:** a tampa articulada **`JIT-Flip™` existe SOMENTE em alumínio** (acabamento preto anodizado). **Não existe `JIT-Flip` em aço inox.**
4. **Tampa transparente (`JIT-View™`):**
   - Tampa em **policarbonato transparente de 6 mm** com dispositivo trava-tampa superior.
   - Disponível tanto para estrutura em **Alumínio (preto)** quanto em **Aço Inox (prata escovado)**.
5. **Lentes:**
   - **Cristal de Fluoreto de Cálcio (`CaF₂`)** ou **Cristal de Fluoreto de Bário (`BaF₂`)**: transparentes, permitem inspeção termográfica, visual, UV (efeito Corona) e fusão de imagem IR.
   - **Polímero IR (`P`)**: opaco/translúcido específico para infravermelho (pode ter grade metálica opcional `G`).

---

## 2. Tabela Dimensional & Referência de Escala Visual

| Modelo | Polegada | Diâmetro da Lente | Diâmetro Livre (AL/IL — Parafuso) | Diâmetro Livre (Quick-JIT — Rosca) | Furação Quick-JIT | Referência Visual de Tamanho Real |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **JIT 50** | 2" | 55 mm | 50 mm | 64 mm | 70 mm | ~7–8 cm (base de um copo americano pequeno) |
| **JIT 75** | 3" | 80 mm | 75 mm | 93 mm | 102 mm | ~10–11 cm (palma de uma mão adulta) |
| **JIT 100** | 4" | 100 mm | 95 mm | 114 mm | 121 mm | ~12–13 cm (tamanho aproximado de um CD) |

---

## 3. Especificações Técnicas Oficiais (para textos de cards e copy)

- **Faixa de tensão:** BT / MT / AT (Baixa, Média e Alta Tensão).
- **Transparência IV:** `0,67` (Polímero) | `0,80` (Cristal `CaF₂`) | `0,94` (Cristal `BaF₂`).
- **Temperatura máxima:** Vedações (Silicone) `240 °C` | Estrutura Alumínio `660 °C` | Estrutura Aço Inox `1510 °C` | Lente Cristal `1360 °C`.
- **Ensaios e Certificações:**
  - Reconhecimento de Componente **UL**
  - **Arc-Flash NBR IEC 62271-200:** `13,8 kV` – `31 kA` (RMS) / `73 kA` Pico – `60 Hz`
  - **NBR IEC 61439-1/2:** `440 V` – `73 kA` Pico – `60 Hz`
  - **Grau de proteção IP67** — NBR IEC 60529 (TUV)
  - **Umidade extrema** (NBR IEC 60068-2-3) e **Vibração `100 m/s²`** (NBR IEC 60068-2-6)
  - **Impacto e carga na tampa** (ANSI/IEEE C37.20.2 seção A3.6)
  - **Análise de Elementos Finitos** (única com comparativo estrutural do painel com e sem janela)
- **Garantia:** **Vitalícia** (limitada à vida útil do painel) — Fabricação nacional.
- **Compatibilidade:** Todos os termovisores do mercado (ondas curtas, médias e longas) e câmeras UV (Corona).

### Codificação de Modelo
`JIT [TAMANHO: 50|75|100] - [MATERIAL: A=Alumínio | I=Inox] [FIXAÇÃO: L=Parafuso >7mm | R=Rosca Quick-JIT ≤7mm] [LENTE: B=BaF2 | C=CaF2 | P=Polímero] - [TAMPA: D=JIT-Flip | V=JIT-View]` *(Opcional: `G` = grade p/ polímero)*

---

## 4. Prompt-Base Obrigatório para Geração de Imagens

Sempre incluir estas diretrizes nas chamadas ao gerador de imagens (além de anexar foto real de referência sempre que disponível):

> **JIT Hardware Fidelity Rules:**
> - Compact circular infrared inspection window (real diameter 70–121 mm, roughly the size of an adult palm, ~1/7 to 1/8 the width of an electrical cabinet door — NEVER oversized like a ship porthole).
> - Clean circular bezel without excessive perimeter hex bolts (Quick-JIT smooth ring or max 3–4 recessed stainless screws).
> - If **JIT-Flip (hinged solid cover)**: matte black anodized aluminum ONLY, bottom hinge, top knurled locking screw, hinged cover ALWAYS swings **DOWNWARD** when open.
> - If **JIT-View (transparent cover)**: 6 mm clear polycarbonate circular cover with top locking tab, in matte black aluminum or brushed stainless steel bezel.
> - If **open with Crystal lens**: clear transparent optical crystal lens revealing internal copper busbars/terminals cleanly.

---

## 5. Fotos Reais de Referência Salvas (`00_Referencias_JIT/`)

Sempre passar estas fotos reais como referência visual nas próximas gerações:
- `00_Referencias_JIT/REF_01_JIT_Flip_Aberta_Escala_Mao.jpg` — `JIT-Flip` preta aberta para baixo com parafuso recartilhado superior, lente cristal e **escala real ao lado de uma mão adulta**.
- `00_Referencias_JIT/REF_02_JIT_Base_Tampas_Baioneta_View.jpg` — Base circular preta com 4 parafusos salientes de encaixe rápido (baioneta/keyhole) + tampa sólida preta e tampa transparente `JIT-View` com 4 rasgos de encaixe.

---

## 6. Checklist Rápido de QA (antes de salvar qualquer imagem ou card)

- [ ] A janela está em **escala real compacta** (~7 a 12 cm em relação à mão/porta)?
- [ ] O aro está limpo (sem excesso de parafusos inventados pela IA)?
- [ ] Se aberta com tampa `JIT-Flip`, a dobradiça está **embaixo** abrindo **para baixo**, e o corpo é **alumínio preto**?
- [ ] Se em aço inox, está usando tampa `JIT-View` (transparente) ou tampa metálica parafusada (e não `JIT-Flip`)?
- [ ] Zero textos/logos distorcidos ou inventados pela IA?
