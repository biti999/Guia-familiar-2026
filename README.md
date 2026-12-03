# Berlín · Familia Pazos · versión 1.0

PWA estática lista para GitHub Pages.

## Publicación
1. Descomprime el ZIP.
2. Sube todo el contenido de la carpeta a un repositorio público.
3. En GitHub: Settings → Pages → Deploy from a branch → `main` / root.
4. Espera a que GitHub muestre la URL pública y grábala en la tarjeta NFC.

## Pendiente antes de la versión final
- Sustituir iconos por el logo facilitado por la familia.
- Añadir enlaces de Podcast y Videoguía de NotebookLM.
- Fijar traslado BER → hotel.
- Verificar horarios, precios, terminales y reservas poco antes del viaje.

## Estructura
- `data.js`: contenido editable.
- `app.js`: navegación, favoritos, PWA, tamaño de texto.
- `styles.css`: identidad visual.
- `service-worker.js`: caché offline.

Visuales incluidos: generados con Microsoft Copilot.

## Cambios v1.1
- Integra el logo Familia Pazos en la pantalla sorpresa y en créditos.
- Iconos PWA/favicons derivados del logo aportado.
- Añade tiempo actual de Berlín vía Open-Meteo; si no hay red muestra estado offline.
- Centraliza fuentes y atribuciones en Información y créditos.
- Aplica privacidad de la sorpresa: se muestra 23 de diciembre, nunca fecha de vuelta o duración.
- Podcast y Videoguía permanecen como Próximamente hasta recibir enlaces de NotebookLM.
