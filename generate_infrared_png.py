from PIL import Image, ImageDraw, ImageFont
import os

def create_infrared_logo():
    width = 520
    height = 140
    img = Image.new("RGBA", (width, height), (255, 255, 255, 0))
    draw = ImageDraw.Draw(img)

    red_color = (230, 0, 0, 255)
    black_color = (26, 26, 26, 255)

    # Desenhar chevrons (paralelogramos)
    # Linha 1
    draw.polygon([(15, 22), (42, 22), (30, 50), (3, 50)], fill=black_color)
    draw.polygon([(45, 22), (72, 22), (60, 50), (33, 50)], fill=red_color)
    draw.polygon([(75, 22), (102, 22), (90, 50), (63, 50)], fill=black_color)

    # Linha do Meio
    draw.polygon([(3, 55), (30, 55), (18, 83), (-9, 83)], fill=red_color)
    draw.polygon([(33, 55), (60, 55), (48, 83), (21, 83)], fill=black_color)
    draw.polygon([(63, 55), (90, 55), (78, 83), (51, 83)], fill=red_color)

    # Linha Inferior
    draw.polygon([(15, 88), (42, 88), (30, 116), (3, 116)], fill=black_color)
    draw.polygon([(45, 88), (72, 88), (60, 116), (33, 116)], fill=red_color)
    draw.polygon([(75, 88), (102, 88), (90, 116), (63, 116)], fill=black_color)

    try:
        font_path = "C:/Windows/Fonts/ariblk.ttf"
        font = ImageFont.truetype(font_path, 52)
        font_r = ImageFont.truetype("C:/Windows/Fonts/arialbd.ttf", 20)
    except:
        font = ImageFont.load_default()
        font_r = font

    draw.text((125, 38), "INFRARED", fill=red_color, font=font)
    draw.text((435, 38), "®", fill=red_color, font=font_r)

    output_path = os.path.join("IDENTIDADE", "LOGOMARCA_INFRARED.png")
    img.save(output_path, "PNG")
    print(f"Logomarca Infrared PNG gerada em: {output_path}")

create_infrared_logo()
