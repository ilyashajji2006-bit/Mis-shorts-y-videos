# Comedia de dibujo animado 3D (La isla del humor)
Estilo: contorno negro, colores vivos, una regla absurda, ejemplos rápidos, el protagonista es la excepción y un giro final. Historia, personajes y pueblo siempre originales: no copiar los de otros canales.

1. Desde `motor/`: `bash preparar.sh`. Dentro de `motor/humor/`: enlaces a las voces (`ln -s ../k k; ln -s ../asr asr`), `echo '{}' > package.json`, `npm i --no-save three @fontsource/baloo-2`, `mkdir -p st sc`.
2. `guion.py`: quién habla, frase, velocidad y pausa. `python3 voz.py` crea `voz.wav` y `tl.json` (tiempos de cada palabra). Nico = em_alex; mujeres = ef_dora.
3. `lib.js`: motor (materiales, contorno, `person`, caras, nubes, lluvia, rayos, casas, palmeras). `scene.js`: decorados, personajes, objetos y tomas (`shot(inicio, fin, ...)`, siempre relativo a la voz con `s(i)`, `e(i)`, `wd(i,palabra)`). `X2.sy` baja el subtítulo si tapa una cara.
4. `audio.py`: música y efectos originales -> `mix.wav`.
5. `python3 -m http.server 8125 &`, `python3 render.py test 1,2,3` (mirar `st/`), `python3 render.py full 0,2,4,6,8` y `1,3,5,7,9` a la vez (unos 8 minutos).
6. `bash montar.sh ../../nombre.mp4`. Comprobar duración, peso (<40 MB), destellos (<3 por segundo) y las voces con `verificar_voz.py`.
