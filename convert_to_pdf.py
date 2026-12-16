import os
from docx2pdf import convert

word_dir = os.path.join("emails-gerados", "word")
pdf_dir = os.path.join("emails-gerados", "pdf")
os.makedirs(pdf_dir, exist_ok=True)

print("Convertendo documentos Word (.docx) para PDF...")
for i in range(1, 11):
    num_str = f"{i:02d}"
    docx_path = os.path.join(word_dir, f"email-{num_str}.docx")
    pdf_path = os.path.join(pdf_dir, f"email-{num_str}.pdf")

    if os.path.exists(docx_path):
        try:
            convert(docx_path, pdf_path)
            print(f"Convertido com sucesso: email-{num_str}.pdf")
        except Exception as e:
            print(f"Erro ao converter email-{num_str}.docx: {e}")

print("Conversão para PDF concluída!")
