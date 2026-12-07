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

## Cambios v1.2
- Gastronomía ampliada a 10 platos/bebidas con fotografía propia.
- Alemán turístico ampliado por situaciones.
- Historia de Berlín ampliada a nueve periodos explicativos.
- Transporte ampliado: U-Bahn, S-Bahn, tranvía, bus, regional/FEX, zonas y mapas BVG.
- Contexto histórico ampliado en el apartado Qué es de los 15 puntos de interés.
- Podcast y Videoguía siguen pendientes de enlaces de NotebookLM.

## Cambios v1.3
- "Berlín en dos minutos" pasa a "Berlín · Conoce la ciudad".
- Nueva lectura larga para el vuelo: carácter de Berlín, orientación, barrios, visitas adicionales, cultura, ocio, zonas verdes, gastronomía, deporte, cine y 15 curiosidades.
- Índice interno navegable en la ficha de Berlín.
- Texto de créditos personalizado: Diseño creado por Victor para el viaje Navideño Sorpresa de 2026.
- Podcast y Videoguía siguen pendientes de enlaces de NotebookLM.

## V1.5 candidata de pruebas
- Conserva el contenido de V1.3 y amplía imágenes únicas de 15 lugares y 5 mercados.
- 8 podcasts M4A y 8 videoguías MP4 originales en `media/`; el vídeo 07 es la versión horizontal regenerada.
- Audio AAC y vídeo H.264/AAC verificados con ffprobe.
- Reproductores internos, botón Guardar offline por archivo y Eliminar descarga.
- Los 16 medios no se precargan. Se almacenan individualmente en `berlin-pazos-media-v1`.
- PWA actualizable, conserva el almacenamiento de medios y preferencias.
- Berlin Quiz con 60 preguntas y dos sorpresas familiares.
- Aa con Normal, Grande, Muy grande y XXL.

**Importante**: paquete grande, ~450 MB de multimedia. Para subir a GitHub usa Git local o GitHub Desktop; la subida web de muchos archivos grandes puede fallar. Ningún archivo individual supera 100 MB. El ZIP es para extraer; no subir el ZIP como página. Prueba offline en móvil real, especialmente Safari iOS y almacenamiento disponible. Las imágenes generadas son ilustraciones sintéticas representativas, no fotografías documentales originales de los lugares.

Visual in this file was generated with Microsoft Copilot.

### Cambios v1.6 (parche)
- Berlín · Conoce la ciudad dividido en 11 subsecciones, lectura Anterior/Siguiente y Continuar leyendo.
- Mensajes de error del reproductor más específicos.
- Caché de aplicación actualizada a v1.6 sin eliminar la caché multimedia.
- Se preservan las rutas y archivos de V1.5. Requiere que los medios estén publicados en GitHub Pages.
