from PIL import Image, ImageDraw, ImageFont
import os

def update_card_top():
    card_path = "CARDS_REFERENCIAS/01_Banner_NR10_Vertical.jpg"
    # Restaurar o card original a partir de uma cópia se necessário, ou carregar
    # Como alteramos antes, vamos garantir que carregamos o card base ou recriamos a partir do limpo.
    # Vamos verificar se temos backup ou recriar.
    # Na dúvida, vamos abrir o card atual e ajustar a posição do bloco de parceiros para o TOPO (logo abaixo do logo principal).

    if not os.path.exists(card_path):
        print("Card não encontrado.")
        return

    card = Image.open(card_path).convert("RGBA")

    # Carregar as logos parceiras exatas fornecidas pelo usuário
    jit_path = "IDENTIDADE/PARTNER_JIT.png"
    inf_path = "IDENTIDADE/PARTNER_INFRARED.png"

    jit_logo = Image.open(jit_path).convert("RGBA")
    inf_logo = Image.open(inf_path).convert("RGBA")

    # Redimensionar para menor destaque que a principal (altura alvo: ~45px)
    target_h = 45

    w_jit, h_jit = jit_logo.size
    jit_logo = jit_logo.resize((int(w_jit * (target_h / h_jit)), target_h), Image.Resampling.LANCZOS)

    w_inf, h_inf = inf_logo.size
    inf_logo = inf_logo.resize((int(w_inf * (target_h / h_inf)), target_h), Image.Resampling.LANCZOS)

    # Criar camada de overlay para o bloco de parceiros no TOPO (logo abaixo do logo principal, por volta de y = 130)
    overlay = Image.new("RGBA", card.size, (0, 0, 0, 0))
    draw_ov = ImageDraw.Draw(overlay)

    # Posição do topo (logo abaixo do cabeçalho Domingos Guerra, que ocupa o topo)
    # No banner de 756px de largura, vamos centralizar um bloco "PARCEIROS"
    block_w = 400
    block_h = 75
    block_x = (card.width - block_w) // 2
    block_y = 125

    # Desenhar fundo do bloco de parceiros (retângulo arredondado escuro com borda sutil)
    draw_ov.rounded_rectangle(
        [block_x, block_y, block_x + block_w, block_y + block_h],
        radius=12,
        fill=(19, 41, 61, 230),  # Azul Marinho #13293D translúcido
        outline=(217, 107, 39, 180), # Laranja Térmico #D96B27 sutil
        width=2
    )

    # Texto "PARCEIROS" no topo do bloco
    try:
        font = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 12)
    except:
        font = ImageFont.load_default()

    draw_ov.text((card.width // 2, block_y + 8), "PARCEIROS NA JORNADA", fill=(217, 107, 39, 255), font=font, anchor="ms")

    # Posicionar as duas logos dentro do bloco, lado a lado
    total_logos_w = jit_logo.width + inf_logo.width + 30
    logos_start_x = block_x + (block_w - total_logos_w) // 2
    logos_y = block_y + 24

    # Colar JIT
    card = Image.alpha_composite(card, overlay)
    card.paste(jit_logo, (logos_start_x, logos_y), jit_logo)

    # Colar Infrared
    card.paste(inf_logo, (logos_start_x + jit_logo.width + 30, logos_y + 5), inf_logo)

    # Salvar resultado
    output_rgb = card.convert("RGB")
    output_rgb.save(card_path, "JPEG", quality=95)
    print(f"Bloco de parceiros posicionado com sucesso no TOPO do card: {card_path}")

update_card_top()
