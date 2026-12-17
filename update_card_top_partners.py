from PIL import Image, ImageDraw
import os

def update_card_top():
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

    # Redimensionar logos (altura alvo: ~34px para caber perfeitamente)
    target_h = 34

    w_jit, h_jit = jit_logo.size
    jit_logo = jit_logo.resize((int(w_jit * (target_h / h_jit)), target_h), Image.Resampling.LANCZOS)

    w_inf, h_inf = inf_logo.size
    inf_logo = inf_logo.resize((int(w_inf * (target_h / h_inf)), target_h), Image.Resampling.LANCZOS)

    overlay = Image.new("RGBA", card.size, (0, 0, 0, 0))
    draw_ov = ImageDraw.Draw(overlay)

    # Posicionar com recuo à esquerda (block_x = 50) e logo abaixo da pílula de atualização normativa ou ao lado
    # Vamos posicionar em y = 175 (abaixo da pílula "ATUALIZAÇÃO NORMATIVA" que está em ~130-160, e acima da caixa amarela "VOCÊ JÁ VIU" que está em ~220)
    block_w = 420
    block_h = 50
    block_x = 50  # Recuo à esquerda conforme pedido
    block_y = 172

    draw_ov.rounded_rectangle(
        [block_x, block_y, block_x + block_w, block_y + block_h],
        radius=8,
        fill=(19, 41, 61, 220),
        outline=(217, 107, 39, 150),
        width=1
    )

    card = Image.alpha_composite(card, overlay)

    # Centralizar logos dentro do bloco com recuo
    total_logos_w = jit_logo.width + inf_logo.width + 25
    logos_start_x = block_x + (block_w - total_logos_w) // 2
    logos_y = block_y + (block_h - target_h) // 2

    card.paste(jit_logo, (logos_start_x, logos_y), jit_logo)
    card.paste(inf_logo, (logos_start_x + jit_logo.width + 25, logos_y), inf_logo)

    output_rgb = card.convert("RGB")
    output_rgb.save(card_path, "JPEG", quality=95)
    print(f"Card ajustado com recuo à esquerda em y={block_y}: {card_path}")

update_card_top()
