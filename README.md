# Página de Guí-Pia

## Editar el contenido

Todo se edita en `contenido.js`: frase, links, integrantes, historia, discografía, video, conciertos, fanarts y créditos.

- **Discos:** van en el orden en que salieron, y el último aparece destacado. Mientras no llegue la fecha de `estreno`, aparece como "Sale el ...". Si un disco no tiene link de Spotify, el botón lleva al perfil de la banda.
- **Conciertos:** anoten la hora tal como la anuncian, con su zona horaria (`America/Santiago` o `America/Ciudad_Juarez`). La página la muestra en la hora de quien la visita. Los que ya pasaron se mueven solos a "Conciertos anteriores".
- **Fanarts:** pongan la imagen en `img/fanarts/` y agreguen una línea en la lista `fanarts`. El autor se suma solo a Créditos.
- **Vista previa al compartir el link:** en `index.html`, en la etiqueta `og:image`, reemplacen `USUARIO` y `REPOSITORIO` por los suyos.

## Publicar en GitHub Pages

1. Suban estos archivos a un repositorio, con `index.html` en la raíz.
2. En el repo: Settings → Pages → Source: "Deploy from a branch" → rama `main`, carpeta `/ (root)` → Save.
3. En un par de minutos la página queda en `https://USUARIO.github.io/REPOSITORIO/`.

## Probar en el computador

Ábranla con la extensión Live Server de VS Code. Si abren `index.html` con doble clic, el video de YouTube puede no cargar.
