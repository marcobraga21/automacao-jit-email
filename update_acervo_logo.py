import os
import glob

for filepath in glob.glob("emails-gerados/*.html"):
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()

    content = content.replace("max-height: 110px;", "max-height: 140px;")

    with open(filepath, "w", encoding="utf-8") as f:
        f.write(content)
    print(f"Acervo HTML atualizado (logo maior): {filepath}")

print("Atualização do acervo HTML concluída!")
