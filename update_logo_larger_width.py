import os
import glob

logo_url = "https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg"

# Usar largura fixa em pixels (260px) em vez de max-height para garantir destaque e legibilidade em qualquer cliente de e-mail
larger_header_snippet = f'''  <div style="border-bottom: 3px solid #D96B27; padding-bottom: 16px; margin-bottom: 24px;">
    <img src="{logo_url}" alt="Domingos Guerra — Confiabilidade Industrial" style="width: 260px; height: auto; display: block; margin-bottom: 12px;" />
  </div>'''

for filepath in sorted(glob.glob("src/templates/email*.ts")):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    start_idx = content.find('<div style="border-bottom: 3px solid #D96B27;')
    if start_idx != -1:
        p_olá_idx = content.find('<p>Olá,', start_idx)
        if p_olá_idx != -1:
            new_content = content[:start_idx] + larger_header_snippet + "\n\n  " + content[p_olá_idx:]
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Logo ampliada por largura em: {filepath}")
        else:
            print(f"Aviso: <p>Olá, não encontrado em {filepath}")
    else:
        print(f"Aviso: Cabeçalho não encontrado em {filepath}")

print("Ampliação da logomarca em todos os templates concluída!")
