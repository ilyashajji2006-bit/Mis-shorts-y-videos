# Serie de juegos de ritmo (Ritmo Espacial)
Juego de 30 s para seguir con las manos: I/D = tocar la mesa, blanco = palmada, barra larga = cerrar el puño. Sin narrador. Bucle perfecto.

1. `npm i --no-save three @fontsource/bungee @fontsource/poppins`, `pip install soundfile scipy playwright`, `mkdir -p st sc`
2. `notas.py`: BPM y lista de notas (pulso, lado, nota midi, duración si se aguanta). `python3 notas.py` crea `notas.json`.
3. `musica.py`: canción original sintetizada; cada golpe del juego es una nota de la melodía. `python3 musica.py` crea `mix.wav`.
4. `scene.js`: mundos (TH), planetas, mascota (pulpo astronauta), guantes y marcador. `B=60/128` y `DUR=30` deben coincidir con `notas.py` y `musica.py`. Los tiempos de los mensajes (`msg`) y de `wd` también.
5. `python3 -m http.server 8124 &`, `python3 render.py test 0,5,10...` (mirar `st/`), `python3 render.py full 0,2,4,6` y `1,3,5,7` a la vez (unos 3 minutos).
6. `bash montar.sh ../../nombre.mp4` y `python3 sinc.py` (el desfase debe ser menor de 20 ms).

Para que el bucle no se corte, la duración debe ser un número entero de compases y de fotogramas: 128 BPM x 16 compases = 30 s.

## Episodios
| Fecha | Archivo | BPM | Golpes | Mundos |
|---|---|---|---|---|
| 2026-12-26 | ritmo-espacial.mp4 | 128 | 65 | Luna, Marte, Saturno, agujero negro |
