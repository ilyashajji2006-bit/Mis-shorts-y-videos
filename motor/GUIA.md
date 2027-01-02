# Cómo se hace un Short

Animación 3D de bloques (three.js) + voz Kokoro + sonido sintetizado. Vertical 1080x1920, 30 fps, 28-40 s.

## Pasos (dentro de `motor/`)
1. `bash preparar.sh`
2. Escribe la historia nueva en `historia.json`: 9-12 frases cortas. `rojas` = palabras destacadas; `personaje: true` = frase de otro personaje.
3. `python3 voz.py` crea `voz.wav` y `tl.json` con los tiempos reales.
4. Reescribe en `scene.js` los decorados y la lista `shots` para la historia nueva. Inicio de cada plano SIEMPRE relativo a la voz: `s(i)` = inicio de la frase i, `e(i)` = final. Los números fijos que quedan (1.62, 4.75, 7.3, 14.95, 18.05, 20.45) son de la primera historia: no reutilizarlos.
5. Reescribe los efectos de `audio.py` igual, relativos a `L[i]['s']` y `L[i]['e']`.
6. `python3 -m http.server 8123 &` (desde `motor/`), y `python3 render.py test 1.0,3.5,...` con un instante por plano. MIRA las imágenes de `st/` y corrige encuadres, caras tapadas y quemadas.
7. `python3 render.py full 0,1,2,...` con todos los planos. Reparte en dos procesos (pares e impares); unos 5 minutos.
8. `python3 audio.py` y `bash montar.sh ../nombre-corto.mp4`
9. Comprueba: duración, hoja de fotogramas, y `verificar_voz.py` (extrae antes el audio a `/tmp/f.wav`, mono, 16 kHz).

## Estilo
- Gancho con curiosidad o risa en los 2 primeros segundos, un plano nuevo cada 1,5-3 s y un final que sorprenda.
- Público: niños de 5 a 12 años. Lee la sección «Público infantil» antes de escribir nada.
- Personajes, historia y sonido originales. Nada de Roblox, marcas ni personajes de otros canales.
- Cada historia distinta de verdad: otro lugar, otros personajes, otro giro. Mira la lista de abajo.
- Subtítulos a 2/3 de altura. Voz elegida por el dueño del canal: em_santa.

## Preparado para doblaje automático de YouTube (desde el 2026-12-26)
El canal usa el doblaje automático de YouTube (español -> inglés, portugués y árabe). Para que salga bien:
- Frases cortas y completas, vocabulario internacional. Sin juegos de palabras, rimas ni expresiones locales que no se puedan traducir.
- Ritmo tranquilo: `speed` entre 0.85 y 1.0 y `gap` de al menos 0.35 entre frases, porque en otros idiomas pueden durar más.
- Música y efectos bajos mientras habla el narrador; los golpes fuertes, en los silencios.
- La historia se debe entender por la imagen: ninguna pista clave escrita en español dentro de los decorados (carteles, notas, móviles). Usa símbolos o dibujos.
- Los subtítulos en español se mantienen.

## Público infantil (desde el 2026-12-26; manda sobre lo demás)
Canal variado para niños de 5 a 12 años. Los vídeos se publican como «creado para niños» (madeForKids true).
Rota los tipos y no repitas el del vídeo anterior (mira la tabla):
1. Comedia: situaciones absurdas en casa, el cole o el barrio.
2. Aventura: mapas, islas, espacio, inventos.
3. Curiosidad real: una pregunta y su respuesta correcta, comprobada en fuentes fiables.
4. Amistad o animales, sin sermón.
5. Susto divertido: como mucho 1 de cada 4 vídeos. Ambiente misterioso, pero el susto tiene explicación graciosa y todo acaba bien.
Nunca: muertes, entierros, sangre, armas, secuestros, extraños que persiguen o vigilan a niños, monstruos que ganan, finales sin resolver, insultos, retos peligrosos que un niño pueda copiar, marcas ni compras, ni pedir datos o comentarios.
Imagen: colores vivos y escenas de día casi siempre; caras alegres; sin destellos rápidos ni gritos fuertes. Música alegre (sintetizada). La primera historia (mi-vecino-cava-de-noche) sirve de ejemplo técnico, NO de tono.

## Historias hechas
| Fecha | Archivo | Lugar | Giro |
|---|---|---|---|
| 2026-12-25 | mi-vecino-cava-de-noche.mp4 | Barrio, sótano, dormitorio | El narrador era el monstruo |

| 2026-12-26 | la-pantalla-del-ascensor.mp4 | Ascensor, pasillo | La pantalla va 10 s por delante y se ve huyendo |
| 2026-12-27 | la-pantalla-del-ascensor-parte-2.mp4 | Pasillo, ascensor | El monstruo no le ataca: le señala la pantalla |
| 2026-12-28 | la-pantalla-del-ascensor-parte-3.mp4 | Ascensor, salón | La pantalla no mostraba el futuro, lo decidía |
| 2026-12-26 | ritmo-espacial.mp4 | Luna, Marte, Saturno, agujero negro | [Juego de ritmo] Se juega con las manos; motor en motor/ritmo |
| 2026-12-27 | ritmo-espacial-2.mp4 | Mercurio, Venus, asteroides, Júpiter | [Juego de ritmo] Episodio 2, se juega con los pies |
| 2026-12-27 | la-isla-del-humor.mp4 | Isla, plaza, panadería, escuela | [Comedia] El tiempo depende del humor de cada uno; el sol es el de Nico; motor en motor/humor |
| 2027-01-01 | la-uva-de-agosto.mp4 | Salón en Nochevieja, clase, pasillo, playa | [Humor absurdo] Se le cae la uva de agosto y se queda sin ese mes; lo tiene el robot aspirador, solo en la playa; motor en motor/uva |
| 2027-01-02 | la-voz-rara-del-audio.mp4 | Autobús, interior del cráneo | [Cuerpo humano] Tu voz suena rara en los audios porque falta el sonido grave de los huesos: un bajista esqueleto que solo oyes tú; motor en motor/voz-rara |
