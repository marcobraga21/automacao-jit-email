import os
import glob

logo_url = "https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg"

# Cabeçalho centralizado horizontalmente, com padding equilibrado em cima e embaixo, e linha laranja logo abaixo
centered_header_snippet = f'''  <div style="text-align: center; border-bottom: 3px solid #D96B27; padding: 14px 0 14px 0; margin-bottom: 24px;">
    <img src="{logo_url}" alt="Domingos Guerra — Confiabilidade Industrial" style="width: 260px; height: auto; display: inline-block; margin: 0 auto;" />
  </div>'''

for filepath in sorted(glob.glob("src/templates/email*.ts")):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    start_idx = content.find('<div style="border-bottom: 3px solid #D96B27;')
    if start_idx != -1:
        p_olá_idx = content.find('<p>Olá,', start_idx)
        if p_olá_idx != -1:
            new_content = content[:start_idx] + centered_header_snippet + "\n\n  " + content[p_olá_idx:]
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Cabeçalho centralizado atualizado em: {filepath}")
        else:
            print(f"Aviso: <p>Olá, não encontrado em {filepath}")
    else:
        print(f"Aviso: Cabeçalho não encontrado em {filepath}")

print("Atualização de todos os cabeçalhos para centralizados com espaçamento otimizado concluída!")
