from PIL import Image, ImageDraw, ImageFont
import os

def update_card():
    card_path = "CARDS_REFERENCIAS/01_Banner_NR10_Vertical.jpg"
    if not os.path.exists(card_path):
        print("Card não encontrado.")
        return

    card = Image.open(card_path).convert("RGBA")

    # Carregar as logos parceiras
    jit_path = "IDENTIDADE/LOGOMARCA_JIT.png"
    inf_path = "IDENTIDADE/LOGOMARCA_INFRARED.png"

    jit_logo = Image.open(jit_path).convert("RGBA")
    inf_logo = Image.open(inf_path).convert("RGBA")

    # Redimensionar as logos para menor destaque que a Domingos Guerra
    # Altura alvo: ~65px
    target_h = 65

    w_jit, h_jit = jit_logo.size
    jit_logo = jit_logo.resize((int(w_jit * (target_h / h_jit)), target_h), Image.Resampling.LANCZOS)

    w_inf, h_inf = inf_logo.size
    inf_logo = inf_logo.resize((int(w_inf * (target_h / h_inf)), target_h), Image.Resampling.LANCZOS)

    # Vamos colar as logos na parte inferior do card, logo acima do rodapé de contato (por volta de y = 1150)
    # Criar uma faixa sutil ou colar diretamente

    # Coordenadas de colagem no card de 756 x 1344
    # Vamos centralizar as duas logos lado a lado na parte inferior
    total_w = jit_logo.width + inf_logo.width + 40
    start_x = (card.width - total_w) // 2
    paste_y = 1145

    # Opcional: adicionar um fundo translúcido escuro para destacar as logos parceiras
    overlay = Image.new("RGBA", card.size, (0,0,0,0))
    draw_ov = ImageDraw.Draw(overlay)

    # Desenhar retângulo de fundo sutil para a seção de parceiros
    draw_ov.rectangle([start_x - 30, paste_y - 12, start_x + total_w + 30, paste_y + target_h + 16], fill=(19, 41, 61, 220))

    # Texto descritivo acima das logos
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 15)
    except:
        font = ImageFont.load_default()

    draw_ov.text((card.width // 2, paste_y - 8), "EMPRESAS PARCEIRAS NA JORNADA", fill=(217, 107, 39, 255), font=font, anchor="ms")

    # Mesclar overlay no card
    card = Image.alpha_composite(card, overlay)

    # Colar logo JIT
    card.paste(jit_logo, (start_x, paste_y + 8), jit_logo)

    # Colar logo Infrared
    card.paste(inf_logo, (start_x + jit_logo.width + 40, paste_y + 12), inf_logo)

    # Salvar resultado convertido para RGB (JPEG)
    output_rgb = card.convert("RGB")
    output_rgb.save(card_path, "JPEG", quality=95)

    # Salvar cópia de avaliação
    eval_path = "CARDS_REFERENCIAS/01_Banner_NR10_Vertical_Atualizado.jpg"
    output_rgb.save(eval_path, "JPEG", quality=95)
    print(f"Card atualizado com sucesso e salvo em: {card_path} e {eval_path}")

update_card()
