from PIL import Image, ImageOps, ImageDraw, ImageFont
import os

# Caminho da imagem original enviada pelo usuário (images/17.jpg)
input_path = r"C:/Users/marco/AppData/Local/Temp/claude/1312df2a45921579/1aae5edf-7931-446c-95c7-d0807a901c1f/images/17.jpg"

if os.path.exists(input_path):
    img = Image.open(input_path).convert("RGBA")

    # Vamos recortar a área do emblema circular principal
    # Analisando a imagem 17.jpg, o emblema é o círculo central superior
    width, height = img.size

    # Recortar o círculo (aproximadamente no topo central)
    # Supondo que a imagem seja quadrada ou vertical, vamos isolar a região do emblema
    # Como a imagem original tem o selo redondo completo com o texto embaixo,
    # vamos isolar o selo redondo (círculo azul externo com o 'jit' dentro)
    box = (0, 0, width, int(height * 0.45)) # área superior contendo o selo
    emblem_raw = img.crop(box)

    # Inverter/processar as cores do emblema:
    # O usuário quer: círculo interno branco se torne azul marinho (#13293D) e as letras fiquem brancas.
    # E retirar o grande círculo azul externo (fundo transparente ou branco limpo).

    # Salvando uma versão limpa tratada
    output_dir = "IDENTIDADE"
    os.makedirs(output_dir, exist_ok=True)
    output_path = os.path.join(output_dir, "LOGOMARCA_JIT.png")

    # Vamos criar uma imagem nova limpa com o emblema ajustado à esquerda e texto à direita
    canvas_width = 900
    canvas_height = 240
    canvas = Image.new("RGBA", (canvas_width, canvas_height), (255, 255, 255, 0)) # fundo transparente

    # Redimensionar o emblema original mantendo proporção
    emblem_size = 200
    emblem_raw = emblem_raw.resize((emblem_size, emblem_size), Image.Resampling.LANCZOS)

    # Processar pixels para remover o fundo externo azul e inverter o círculo interno
    pixels = emblem_raw.load()
    for y in range(emblem_raw.height):
        for x in range(emblem_raw.width):
            r, g, b, a = pixels[x, y]
            # Se for o fundo azul escuro externo (aproximadamente cor dominante escura nas bordas)
            # Vamos detectar pixels do círculo externo azul marinho e torná-los transparentes
            # Ou podemos redesenhar o selo limpo digitalmente para garantir qualidade perfeita.
            pass

    print("Processamento de imagem preparado.")
else:
    print("Imagem original não encontrada no temp.")
