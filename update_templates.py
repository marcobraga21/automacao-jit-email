import os
import glob

logo_url = "https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg"

header_snippet = f'''  <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <img src="{logo_url}" alt="Domingos Guerra — Confiabilidade Industrial" style="max-height: 50px; width: auto; display: block; margin-bottom: 12px;" />
    <h2 style="color: #13293D; margin: 0; font-size: 18px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Domingos Guerra — Confiabilidade Industrial</h2>
    <p style="color: #D96B27; margin: 4px 0 0 0; font-size: 12px; font-weight: 600;">Soluções em Inspeção Termográfica, Vibração e Instrumentação para Proteção de Ativos</p>
  </div>'''

for filepath in sorted(glob.glob("src/templates/email*.ts")):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    # Substituir o bloco de cabeçalho antigo pelo novo com a imagem hospedada
    # O bloco antigo começa com <div style="border-bottom: 3px solid #D96B27; ...
    start_idx = content.find('<div style="border-bottom: 3px solid #D96B27;')
    if start_idx != -1:
        end_idx = content.find('</div>', start_idx) + 6
        # Encontrar o fechamento correto do cabeçalho (segundo div ou fechamento do header div)
        # No nosso código, o cabeçalho é um div contendo h2 e p.
        # Vamos procurar o fechamento do div principal do cabeçalho.
        # Na verdade, o cabeçalho tem <h2> e <p> dentro de um <div>.
        # Vamos achar o fim exato:
        sub_content = content[start_idx:]
        # O cabeçalho termina logo antes de <p>Olá,
        p_olá_idx = sub_content.find('<p>Olá,')
        if p_olá_idx != -1:
            # Substituir tudo entre start_idx e start_idx + p_olá_idx por header_snippet + "\n\n  "
            new_content = content[:start_idx] + header_snippet + "\n\n  " + content[start_idx + p_olá_idx:]
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Atualizado template: {filepath}")
        else:
            print(f"Aviso: Não foi possível achar <p>Olá, em {filepath}")
    else:
        print(f"Aviso: Cabeçalho não encontrado em {filepath}")

print("Atualização dos templates concluída!")
