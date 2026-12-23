import os
import glob

logo_url = "https://raw.githubusercontent.com/marcobraga21/automacao-jit-email/main/IDENTIDADE/LOGOMARCA_OFICIAL_DOMINGOS_GUERRA.jpeg"

# Alinhado à esquerda, sem margens excessivas, com a linha laranja bem próxima da logomarca
tight_left_header_snippet = f'''  <div style="border-bottom: 3px solid #D96B27; padding-bottom: 8px; margin-bottom: 20px;">
    <img src="{logo_url}" alt="Domingos Guerra — Confiabilidade Industrial" style="width: 260px; height: auto; display: block; margin: 0;" />
  </div>'''

for filepath in sorted(glob.glob("src/templates/email*.ts")):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    start_idx = content.find('<div style="text-align: center; border-bottom:')
    if start_idx != -1:
        p_olá_idx = content.find('<p>Olá,', start_idx)
        if p_olá_idx != -1:
            new_content = content[:start_idx] + tight_left_header_snippet + "\n\n  " + content[p_olá_idx:]
            with open(filepath, "w", encoding="utf-8") as f:
                f.write(new_content)
            print(f"Cabeçalho ajustado para esquerda e próximo em: {filepath}")
        else:
            print(f"Aviso: <p>Olá, não encontrado em {filepath}")
    else:
        print(f"Aviso: Cabeçalho centralizado não encontrado em {filepath}")

print("Ajuste de todos os cabeçalhos concluído!")
