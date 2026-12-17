from PIL import Image, ImageOps, ImageDraw, ImageFont
import os

def update_card_top():
    pristine_path = "C:/Users/marco/OneDrive/Desktop/SEPARAR CONTATOS USINAS/Criativos_Domingos_Guerra/01_Banner_NR10_Vertical.jpg"
    card_path = "CARDS_REFERENCIAS/01_Banner_NR10_Vertical.jpg"

    if os.path.exists(pristine_path):
        card = Image.open(pristine_path).convert("RGBA")
    else:
        card = Image.open(card_path).convert("RGBA")

    # Carregar as logos parceiras
    jit_path = "IDENTIDADE/PARTNER_JIT.png"
    inf_path = "IDENTIDADE/PARTNER_INFRARED.png"

    jit_logo = Image.open(jit_path).convert("RGBA")
    inf_logo = Image.open(inf_path).convert("RGBA")

    # Remover fundo branco da logo da Infrared (tornar branco transparente)
    inf_data = inf_logo.getdata()
    new_inf_data = []
    for item in inf_data:
        # Se for branco (ou próximo de branco), tornar transparente
        if item[0] > 240 and item[1] > 240 and item[2] > 240:
            new_inf_data.append((255, 255, 255, 0))
        else:
            new_inf_data.append(item)
    inf_logo.putdata(new_inf_data)

    # Redimensionar para encaixar perfeitamente no espaço (altura alvo: ~38px)
    target_h = 38

    w_jit, h_jit = jit_logo.size
    jit_logo = jit_logo.resize((int(w_jit * (target_h / h_jit)), target_h), Image.Resampling.LANCZOS)

    w_inf, h_inf = inf_logo.size
    inf_logo = inf_logo.resize((int(w_inf * (target_h / h_inf)), target_h), Image.Resampling.LANCZOS)

    # Criar overlay
    overlay = Image.new("RGBA", card.size, (0, 0, 0, 0))
    draw_ov = ImageDraw.Draw(overlay)

    # Posicionar no espaço exato entre o logo superior (que termina em ~120px) e a caixa amarela (que começa em ~230px)
    # Bloco de parceiros: y = 135 até y = 195
    block_w = 340
    block_h = 56
    block_x = (card.width - block_w) // 2
    block_y = 138

    # Desenhar fundo sutil do bloco de parceiros (sem texto, apenas as logos)
    draw_ov.rounded_rectangle(
        [block_x, block_y, block_x + block_w, block_y + block_h],
        radius=10,
        fill=(19, 41, 61, 210),      # Azul Marinho #13293D translúcido
        outline=(217, 107, 39, 150),  # Laranja Térmico sutil
        width=1
    )

    # Mesclar fundo no card
    card = Image.alpha_composite(card, overlay)

    # Posicionar as duas logos centralizadas dentro do bloco
    total_logos_w = jit_logo.width + inf_logo.width + 30
    logos_start_x = block_x + (block_w - total_logos_w) // 2
    logos_y = block_y + (block_h - target_h) // 2

    card.paste(jit_logo, (logos_start_x, logos_y), jit_logo)
    card.paste(inf_logo, (logos_start_x + jit_logo.width + 30, logos_y), inf_logo)

    # Salvar resultado
    output_rgb = card.convert("RGB")
    output_rgb.save(card_path, "JPEG", quality=95)
    print(f"Card ajustado sem sobreposição e sem texto de parceiros: {card_path}")

update_card_top()
