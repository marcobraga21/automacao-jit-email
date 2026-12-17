from PIL import Image, ImageOps
import os

def update_card_flanking_even_larger():
    pristine_path = "C:/Users/marco/OneDrive/Desktop/SEPARAR CONTATOS USINAS/Criativos_Domingos_Guerra/01_Banner_NR10_Vertical.jpg"
    card_path = "CARDS_REFERENCIAS/01_Banner_NR10_Vertical.jpg"

    if os.path.exists(pristine_path):
        card = Image.open(pristine_path).convert("RGBA")
    else:
        card = Image.open(card_path).convert("RGBA")

    jit_path = "IDENTIDADE/PARTNER_JIT.png"
    inf_path = "IDENTIDADE/PARTNER_INFRARED.png"

    jit_logo = Image.open(jit_path).convert("RGBA")
    inf_logo = Image.open(inf_path).convert("RGBA")

    # Remover fundo branco da logo Infrared
    inf_data = inf_logo.getdata()
    new_inf_data = []
    for item in inf_data:
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            new_inf_data.append((255, 255, 255, 0))
        else:
            new_inf_data.append(item)
    inf_logo.putdata(new_inf_data)

    # Aumentar ainda mais o tamanho para forte destaque (altura alvo: ~64px)
    target_h = 64

    w_jit, h_jit = jit_logo.size
    jit_logo = jit_logo.resize((int(w_jit * (target_h / h_jit)), target_h), Image.Resampling.LANCZOS)

    w_inf, h_inf = inf_logo.size
    inf_logo = inf_logo.resize((int(w_inf * (target_h / h_inf)), target_h), Image.Resampling.LANCZOS)

    # Alinhamento vertical exato com o centro do bloco "ATUALIZAÇÃO NORMATIVA" (y = ~122 para logo de 64px)
    y_pos = 120

    # JIT à esquerda (x = 40)
    jit_x = 40

    # Infrared à direita (x = card.width - inf_logo.width - 40)
    inf_x = card.width - inf_logo.width - 40

    # Colar logos no card
    card.paste(jit_logo, (jit_x, y_pos), jit_logo)
    card.paste(inf_logo, (inf_x, y_pos + 4), inf_logo)

    output_rgb = card.convert("RGB")
    output_rgb.save(card_path, "JPEG", quality=95)
    print(f"Card ajustado com logos de 64px alinhadas perfeitamente em y={y_pos}: {card_path}")

update_card_flanking_even_larger()
