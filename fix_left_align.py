import os
import glob

logo_url = "https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg"

old_header_start = '<div style="text-align: center; border-bottom: 3px solid #D96B27;'
new_header = f'''<div style="border-bottom: 3px solid #D96B27; padding-bottom: 8px; margin-bottom: 20px;">
    <img src="{logo_url}" alt="Domingos Guerra — Confiabilidade Industrial" style="width: 260px; height: auto; display: block; margin: 0;" />
  </div>'''

for filepath in sorted(glob.glob("src/templates/email*.ts")):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    start_idx = content.find(old_header_start)
    if start_idx != -1:
        end_div_idx = content.find('</div>', start_idx) + 6
        if end_div_idx != -1:
            new_content = content[:start_idx] + new_header + content[end_div_idx:]
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Alinhado à esquerda e aproximado em: {filepath}")
        else:
            print(f"Aviso: Fechamento </div> não encontrado em {filepath}")
    else:
        print(f"Aviso: Cabeçalho antigo não encontrado em {filepath}")

print("Correção de alinhamento e espaçamento concluída!")
