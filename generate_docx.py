import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

def set_cell_background(cell, fill_hex):
    tcPr = cell._element.get_or_add_tcPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:color'), 'auto')
    shd.set(qn('w:fill'), fill_hex)
    tcPr.append(shd)

def add_horizontal_rule(doc, color_hex="D96B27"):
    p = doc.add_paragraph()
    p.paragraph_format.space_before = Pt(4)
    p.paragraph_format.space_after = Pt(16)
    pBrd = OxmlElement('w:pBrd')
    bottom = OxmlElement('w:bottom')
    bottom.set(qn('w:val'), 'single')
    bottom.set(qn('w:sz'), '12') # 1.5 pt
    bottom.set(qn('w:space'), '1')
    bottom.set(qn('w:color'), color_hex)
    pBrd.append(bottom)
    p._element.get_or_add_pPr().append(pBrd)
    return p

emails_data = [
    {
        "num": "01",
        "phase": "Fase 1",
        "title": "Estratégias de confiabilidade e conformidade",
        "subject": "Estratégias de confiabilidade e conformidade na [Empresa]",
        "body": [
            "Olá, [Nome do Lead],",
            "Espero que este e-mail o(a) encontre em um excelente momento à frente das operações da [Empresa].",
            "Meu nome é Domingos Guerra, diretor técnico da Domingos Guerra — Confiabilidade Industrial. Acompanho a trajetória de relevância da [Empresa] no setor industrial e decidi estabelecer este primeiro contato para nos apresentarmos.",
            "Nossa engenharia é especializada em dar visibilidade profunda à saúde de ativos críticos por meio de engenharia preditiva, inspeção termográfica (JIT), análise dinâmica de vibração e sistemas de proteção de turbomáquinas.",
            "Nosso objetivo é somar com a equipe técnica da [Empresa] para elevar a disponibilidade operacional e garantir total alinhamento com as exigências e o rigor técnico da nova NR-10.",
            "[BOTÃO CTA: Conversar com nossa Engenharia — Link: https://wa.me/5511999999999]",
            "Se fizer sentido para sua agenda, teremos muito prazer em trocar experiências sobre os desafios de manutenção e segurança da [Empresa] em uma breve conversa de 15 minutos."
        ]
    },
    {
        "num": "02",
        "phase": "Fase 1",
        "title": "Os pontos cegos térmicos e a segurança de ativos",
        "subject": "Os pontos cegos térmicos e a segurança de ativos na [Empresa]",
        "body": [
            "Olá, [Nome do Lead],",
            "Espero que sua semana na [Empresa] esteja sendo altamente produtiva.",
            "Em nosso primeiro contato, apresentei nossa atuação em engenharia preditiva. Hoje, gostaria de focar em um desafio silencioso que compromete plantas industriais: os pontos cegos térmicos em painéis elétricos.",
            "Conexões frouxas, desbalanceamento de fases e sobrecargas geram elevações de temperatura invisíveis a olho nu, evoluindo rapidamente para curtos-circuitos ou paradas não programadas em horários críticos.",
            "Identificar essas anomalias antes que comprometam o processo produtivo é o que separa uma manutenção corretiva onerosa de uma gestão preditiva de alto desempenho.",
            "[BOTÃO CTA: Conhecer Soluções Termográficas — Link: https://wa.me/5511999999999]",
            "Vocês possuem rotinas estabelecidas para monitoramento térmico contínuo desses barramentos na [Empresa]?"
        ]
    },
    {
        "num": "03",
        "phase": "Fase 1",
        "title": "O impacto financeiro de paradas não planejadas",
        "subject": "O impacto financeiro de paradas não planejadas na [Empresa]",
        "body": [
            "Olá, [Nome do Lead],",
            "Nos contatos anteriores, conversamos sobre o alinhamento normativo e os pontos cegos térmicos. Hoje, quero abordar um indicador que afeta diretamente o resultado financeiro da [Empresa]: o custo das paradas não planejadas.",
            "Estudos de engenharia de manutenção apontam que intervenções corretivas emergenciais chegam a custar até dez vezes mais do que ações preditivas planejadas, além do impacto severo na OEE e nos prazos de entrega.",
            "Substituir a cultura do 'consertar após quebrar' por um monitoramento inteligente de ativos é o divisor de águas entre plantas industriais reativas e líderes de mercado altamente eficientes.",
            "[BOTÃO CTA: Avaliar Eficiência Operacional — Link: https://wa.me/5511999999999]",
            "Qual tem sido o maior gargalo em paradas não programadas na [Empresa] ultimamente?"
        ]
    },
    {
        "num": "04",
        "phase": "Fase 2",
        "title": "Conformidade e segurança elétrica e a nova NR-10",
        "subject": "Conformidade e segurança elétrica na [Empresa] frente à nova NR-10",
        "body": [
            "Olá, [Nome do Lead],",
            "Entramos em uma frente essencial para a sustentabilidade de qualquer planta industrial: a segurança jurídica e operacional exigida pelo rigor técnico da nova NR-10.",
            "A norma estabelece diretrizes rígidas para o trabalho em instalações elétricas, priorizando a proteção coletiva e a eliminação de riscos de arco elétrico e choque durante intervenções em painéis e barramentos.",
            "Garantir que a equipe de manutenção atue em total conformidade sem comprometer a agilidade das inspeções preditivas é um dos maiores desafios dos gestores na atualidade.",
            "[BOTÃO CTA: Revisar Conformidade NR-10 — Link: https://wa.me/5511999999999]",
            "Como a [Empresa] tem gerenciado os requisitos de segurança e prontuário das instalações elétricas?"
        ]
    },
    {
        "num": "05",
        "phase": "Fase 2",
        "title": "Janelas JIT e inspeção segura em painéis",
        "subject": "Inspeções seguras sem abertura de painéis: Conheça as Janelas JIT na [Empresa]",
        "body": [
            "Olá, [Nome do Lead],",
            "Continuando nossa conversa sobre as exigências da nova NR-10, quero apresentar uma tecnologia indispensável para a segurança e agilidade da manutenção elétrica na [Empresa]: as Janelas de Inspeção Termográfica (JIT).",
            "Tradicionalmente, abrir portas de painéis elétricos energizados para inspeção termográfica expõe o operador a riscos severos de arco elétrico e exige o uso de EPIs categoria pesada.",
            "Com a instalação de janelas JIT em cubículos e transformadores, as inspeções passam a ser realizadas com os painéis totalmente fechados e energizados, eliminando o risco de acidente e reduzindo o tempo da rota preditiva em até 80%.",
            "[BOTÃO CTA: Conhecer Janelas JIT — Link: https://wa.me/5511999999999]",
            "Você teria interesse em receber uma especificação técnica de como aplicar as janelas JIT nos painéis da [Empresa]?"
        ]
    },
    {
        "num": "06",
        "phase": "Fase 2",
        "title": "Produtividade e agilidade em rotas preditivas",
        "subject": "Produtividade e agilidade em rotas preditivas na [Empresa]",
        "body": [
            "Olá, [Nome do Lead],",
            "Conectar segurança normativa com alta performance operacional é o objetivo de toda equipe de engenharia de ponta na [Empresa].",
            "Quando eliminamos a burocracia de liberação de painéis e a paramentação pesada para cada leitura termográfica, a equipe de manutenção recupera horas preciosas que antes eram gastas apenas em logística de acesso.",
            "O resultado prático é uma frequência de monitoramento muito maior, detectando microfissuras e aquecimentos anômalos muito antes de se tornarem falhas graves.",
            "[BOTÃO CTA: Otimizar Rotas Preditivas — Link: https://wa.me/5511999999999]",
            "Quanto tempo sua equipe gasta hoje para concluir uma rota completa de inspeção em média tensão?"
        ]
    },
    {
        "num": "07",
        "phase": "Fase 3",
        "title": "Diagnóstico precoce de falhas em máquinas rotativas",
        "subject": "Diagnóstico precoce de falhas em máquinas rotativas na [Empresa]",
        "body": [
            "Olá, [Nome do Lead],",
            "Além da integridade elétrica, a saúde mecânica das máquinas rotativas (motores, bombas, compressores e ventiladores) é o coração pulsante da produção na [Empresa].",
            "Nossa engenharia aplica soluções avançadas em análise de vibração e acelerômetros de alta precisão, detectando desbalanceamentos, desalinhamentos e falhas em rolamentos meses antes de qualquer sintoma perceptível.",
            "Antecipar-se à quebra mecânica evita danos colaterais caríssimos ao eixo e assegura a máxima disponibilidade operacional do parque fabril.",
            "[BOTÃO CTA: Conhecer Soluções de Vibração — Link: https://wa.me/5511999999999]",
            "Como é feito o monitoramento dinâmico das máquinas críticas na [Empresa] hoje?"
        ]
    },
    {
        "num": "08",
        "phase": "Fase 3",
        "title": "Integridade de sinal e cabos industriais especiais",
        "subject": "Integridade de sinal e cabos industriais especiais na [Empresa]",
        "body": [
            "Olá, [Nome do Lead],",
            "Muitas vezes, falhas intermitentes em malhas de controle na [Empresa] não vêm dos sensores ou dos CLP's, mas sim de um ponto crítico frequentemente negligenciado: o cabeamento.",
            "Ambientes industriais severos, com altas temperaturas, vibração intensa e forte interferência eletromagnética, exigem cabos de comando e instrumentação com blindagem e robustez estrutural superiores.",
            "Fornecemos e especificamos cabos especiais projetados para garantir a integridade absoluta do sinal entre o campo e a sala de controle, eliminando falsos alarmes e paradas fantasmas.",
            "[BOTÃO CTA: Conhecer Cabos Especiais — Link: https://wa.me/5511999999999]",
            "Vocês enfrentam problemas com ruídos de sinal ou degradação de cabos em áreas críticas da [Empresa]?"
        ]
    },
    {
        "num": "09",
        "phase": "Fase 4",
        "title": "Retorno sobre o investimento (ROI) em confiabilidade",
        "subject": "Retorno sobre o investimento (ROI) em confiabilidade na [Empresa]",
        "body": [
            "Olá, [Nome do Lead],",
            "Ao longo desta série, compartilhei como nossas soluções em janelas JIT, análise de vibração e instrumentação protegem ativos industriais críticos e garantem total conformidade com a NR-10.",
            "Na prática, indústrias que implementam esse modelo integrado observam um retorno sobre o investimento (ROI) expressivo já nos primeiros meses, através da drástica redução de corretivas emergenciais e aumento da OEE.",
            "Nosso compromisso é entregar engenharia de alto valor que se paga sozinha pela economia gerada na preservação dos equipamentos e segurança das equipes.",
            "[BOTÃO CTA: Ver Casos de Sucesso — Link: https://wa.me/5511999999999]",
            "Faz sentido avaliarmos uma projeção de ganhos potenciais para a [Empresa]?"
        ]
    },
    {
        "num": "10",
        "phase": "Fase 4",
        "title": "Diagnóstico técnico personalizado",
        "subject": "Último contato: Diagnóstico técnico personalizado para a [Empresa]",
        "body": [
            "Olá, [Nome do Lead],",
            "Enviei algumas mensagens anteriores abordando como nossas soluções em janelas JIT, vibração, cabos especiais e conformidade NR-10 podem elevar a performance da [Empresa].",
            "Como imagino que sua rotina seja extremamente dinâmica, este será meu último e-mail desta sequência para não sobrecarregar sua caixa de entrada.",
            "Deixo nossos canais abertos e à disposição caso precisem de suporte especializado em engenharia preditiva e proteção de ativos no futuro. Sucesso contínuo nos projetos da [Empresa]!",
            "[BOTÃO CTA: Agendar Conversa com Engenharia — Link: https://wa.me/5511999999999]",
            "Forte abraço e ótimos negócios!"
        ]
    }
]

word_dir = os.path.join("emails-gerados", "word")
os.makedirs(word_dir, exist_ok=True)

logo_path = os.path.join("IDENTIDADE", "LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg")

for item in emails_data:
    doc = Document()

    # Margens padrão A4
    section = doc.sections[0]
    section.top_margin = Inches(1.0)
    section.bottom_margin = Inches(1.0)
    section.left_margin = Inches(1.0)
    section.right_margin = Inches(1.0)

    # Inserir logomarca oficial se existir
    if os.path.exists(logo_path):
        p_logo = doc.add_paragraph()
        p_logo.alignment = WD_ALIGN_PARAGRAPH.LEFT
        p_logo.paragraph_format.space_after = Pt(8)
        p_logo.add_run().add_picture(logo_path, width=Inches(2.2))

    # Título do Documento / Cabeçalho
    p_header = doc.add_paragraph()
    p_header.paragraph_format.space_after = Pt(2)
    run_h1 = p_header.add_run("DOMINGOS GUERRA — CONFIABILIDADE INDUSTRIAL\n")
    run_h1.font.name = 'Montserrat'
    run_h1.font.size = Pt(13)
    run_h1.font.bold = True
    run_h1.font.color.rgb = RGBColor(19, 41, 61) # #13293D

    run_h2 = p_header.add_run("Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos")
    run_h2.font.name = 'Inter'
    run_h2.font.size = Pt(9)
    run_h2.font.color.rgb = RGBColor(217, 107, 39) # #D96B27

    # Linha divisória
    add_horizontal_rule(doc, "D96B27")

    # Assunto
    p_subj = doc.add_paragraph()
    p_subj.paragraph_format.space_after = Pt(8)
    run_subj_label = p_subj.add_run("Assunto Sugerido: ")
    run_subj_label.bold = True
    run_subj_label.font.color.rgb = RGBColor(19, 41, 61)
    run_subj_val = p_subj.add_run(item["subject"])
    run_subj_val.font.color.rgb = RGBColor(43, 48, 58)

    # Metadados da Etapa
    p_meta = doc.add_paragraph()
    p_meta.paragraph_format.space_after = Pt(20)
    run_meta = p_meta.add_run(f"Etapa: E-mail {item['num']} de 10 ({item['phase']} — {item['title']})")
    run_meta.font.size = Pt(10)
    run_meta.font.color.rgb = RGBColor(100, 116, 139)

    # Corpo dos parágrafos
    for para_text in item["body"]:
        if para_text.startswith("[BOTÃO CTA:"):
            # Caixa de botão estilizada (tabela centralizada com fundo Laranja Térmico)
            table = doc.add_table(rows=1, cols=1)
            table.alignment = WD_ALIGN_PARAGRAPH.CENTER
            cell = table.cell(0, 0)
            set_cell_background(cell, "D96B27")

            cell_p = cell.paragraphs[0]
            cell_p.alignment = WD_ALIGN_PARAGRAPH.CENTER
            cell_p.paragraph_format.space_before = Pt(10)
            cell_p.paragraph_format.space_after = Pt(10)

            # Limpar o texto do botão mantendo o destaque
            btn_text = para_text.replace("[BOTÃO CTA: ", "").replace("]", "")
            btn_run = cell_p.add_run(f"🔗 {btn_text}")
            btn_run.font.name = 'Montserrat'
            btn_run.font.size = Pt(11)
            btn_run.font.bold = True
            btn_run.font.color.rgb = RGBColor(255, 255, 255)

            p_space = doc.add_paragraph()
            p_space.paragraph_format.space_after = Pt(8)
        else:
            p = doc.add_paragraph()
            p.paragraph_format.space_after = Pt(12)
            p.paragraph_format.line_spacing = 1.15
            run = p.add_run(para_text)
            run.font.name = 'Inter'
            run.font.size = Pt(11)
            run.font.color.rgb = RGBColor(43, 48, 58)

    # Assinatura Oficial
    p_sig = doc.add_paragraph()
    p_sig.paragraph_format.space_before = Pt(32)
    p_sig.paragraph_format.space_after = Pt(4)
    run_sig_name = p_sig.add_run("Domingos Drumond Guerra\n")
    run_sig_name.bold = True
    run_sig_name.font.color.rgb = RGBColor(19, 41, 61)

    run_sig_title = p_sig.add_run("Diretor Técnico | Domingos Guerra — Confiabilidade Industrial\n")
    run_sig_title.font.size = Pt(10)
    run_sig_title.font.color.rgb = RGBColor(43, 48, 58)

    run_sig_email = p_sig.add_run("domingos@infraredmanutencao.com.br")
    run_sig_email.font.size = Pt(9.5)
    run_sig_email.font.color.rgb = RGBColor(100, 116, 139)

    # Salvar arquivo Word (.docx)
    filename = os.path.join(word_dir, f"email-{item['num']}.docx")
    doc.save(filename)
    print(f"Word formatado gerado: {filename}")

print("Todos os documentos Word foram re-gerados com formatação executiva, logomarca e botões CTA!")
