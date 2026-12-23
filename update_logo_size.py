import os
import glob

for filepath in sorted(glob.glob("src/templates/email*.ts")):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    # Aumentar a altura máxima de 50px para 80px para maior destaque
    content = content.replace("max-height: 50px;", "max-height: 80px;")

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Logomarca aumentada em: {filepath}")

print("Atualização de tamanho da logomarca concluída em todos os templates!")
