from PIL import Image, ImageDraw, ImageFont
import os

def create_jit_logo():
    width = 900
    height = 220

    # Criar imagem com fundo transparente
    img = Image.new("RGBA", (width, height), (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)

    # 1. Desenhar o Círculo Emblema à Esquerda
    circle_center = (110, 110)
    circle_radius = 90
    navy_color = (19, 41, 61, 255)      # #13293D
    white_color = (255, 255, 255, 255)  # #FFFFFF

    # Círculo externo Azul Marinho
    draw.ellipse(
        [
            (circle_center[0] - circle_radius, circle_center[1] - circle_radius),
            (circle_center[0] + circle_radius, circle_center[1] + circle_radius)
        ],
        fill=navy_color
    )

    # Círculo interno Branco
    inner_radius = 65
    draw.ellipse(
        [
            (circle_center[0] - inner_radius, circle_center[1] - inner_radius),
            (circle_center[0] + inner_radius, circle_center[1] + inner_radius)
        ],
        fill=white_color
    )

    # Desenhar o monograma "JIT" estilizado em Azul Marinho dentro do círculo branco
    # Usando linhas grossas e arredondadas para replicar exatamente o selo original
    cx, cy = circle_center

    # Letra J (curva à esquerda)
    draw.arc([cx - 42, cy - 25, cx - 2, cy + 30], start=0, end=180, fill=navy_color, width=10)
    draw.line([cx - 42, cy - 25, cx - 42, cy - 5], fill=navy_color, width=10)

    # Haste central (I)
    draw.rectangle([cx - 5, cy - 45, cx + 5, cy + 35], fill=navy_color)

    # Barra horizontal do T
    draw.line([cx - 30, cy - 32, cx + 20, cy - 32], fill=navy_color, width=10)

    # Perna direita do T
    draw.arc([cx + 2, cy - 20, cx + 38, cy + 35], start=270, end=360, fill=navy_color, width=10)
    draw.line([cx + 38, cy - 10, cx + 38, cy + 25], fill=navy_color, width=10)
    draw.rectangle([cx + 25, cy + 20, cx + 45, cy + 30], fill=navy_color) # base da perna

    # 2. Adicionar o Texto à Direita (em Azul Marinho #13293D para uso geral ou Branco #FFFFFF)
    # Vamos tentar carregar uma fonte robusta (Montserrat ou Arial Bold)
    try:
        font_path_bold = "C:/Windows/Fonts/arialbd.ttf"
        font_path_black = "C:/Windows/Fonts/ariblk.ttf"
        font1 = ImageFont.truetype(font_path_bold, 24)
        font2 = ImageFont.truetype(font_path_black, 32)
        font3 = ImageFont.truetype(font_path_bold, 26)
    except:
        font1 = ImageFont.load_default()
        font2 = font1
        font3 = font1

    text_x = 240

    # Linha 1: JANELA DE
    draw.text((text_x, 48), "JANELA DE", fill=navy_color, font=font1)

    # Linha 2: SEGURANÇA PARA
    draw.text((text_x, 78), "SEGURANÇA PARA", fill=navy_color, font=font2)

    # Linha 3: INSPEÇÃO TERMOGRÁFICA (em Laranja Térmico #D96B27 para destaque máximo)
    orange_color = (217, 107, 39, 255) # #D96B27
    draw.text((text_x, 118), "INSPEÇÃO TERMOGRÁFICA", fill=orange_color, font=font3)

    output_dir = "IDENTIDADE"
    os.makedirs(output_dir, exist_ok=True)
    output_path = os.path.join(output_dir, "LOGOMARCA_JIT.png")

    img.save(output_path, "PNG")
    print(f"Logomarca JIT PNG perfeita gerada em: {output_path}")

create_jit_logo()
