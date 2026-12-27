# Serie de juegos de ritmo (Ritmo Espacial)
Juego de 20-30 s para seguir con el cuerpo. Episodio 1, con las manos: I/D = tocar la mesa, blanco = palmada, barra larga = cerrar el puño. Episodio 2, con los pies (lo pidió el dueño del canal): I/D = pisar, blanco = los dos pies, barra larga = mantener el pie abajo. Sin narrador. Bucle perfecto.

1. `npm i --no-save three @fontsource/bungee @fontsource/poppins`, `pip install soundfile scipy playwright`, `mkdir -p st sc`
2. `notas.py`: BPM y lista de notas (pulso, lado, nota midi, duración si se aguanta). `python3 notas.py` crea `notas.json`.
3. `musica.py`: canción original sintetizada; cada golpe del juego es una nota de la melodía. `python3 musica.py` crea `mix.wav`.
4. `scene.js`: mundos (TH), planetas, mascota (pulpo astronauta), zapatillas (los guantes están en el commit 3cd2745) y marcador. `B`, `DUR=64*B` y `EP` deben coincidir con `notas.py` y `musica.py`. Los mensajes (`MS`) y los carteles (`wd`) van en pulsos. `LEN=DUR*V` debe ser múltiplo de 35 para que el suelo enlace; todo lo que gira o se balancea usa vueltas enteras (`ci`, `ro`).
5. `python3 -m http.server 8124 &`, `python3 render.py test 0,5,10...` (mirar `st/`), `python3 render.py full 0,2,4,6` y `1,3,5,7` a la vez (unos 3 minutos).
6. `bash montar.sh ../../nombre.mp4` y `python3 sinc.py ../../nombre.mp4` (el desfase debe ser menor de 20 ms).

Para que el bucle no se corte, la duración debe ser un número entero de compases y de fotogramas: 128 BPM x 16 compases = 30 s; 144 BPM = 26,667 s (800 fotogramas).

## Episodios
| Fecha | Archivo | BPM | Golpes | Mundos |
|---|---|---|---|---|
| 2026-12-26 | ritmo-espacial.mp4 | 128 | 65 | Luna, Marte, Saturno, agujero negro |
| 2026-12-27 | ritmo-espacial-2.mp4 | 144 | 75 | Mercurio, Venus, asteroides, Júpiter (con los pies) |
