# Grado autodidacta de Geografía, Política e Historia

Web de estudio a escala mundial, europea y española. El plan completo está en [PLAN.md](PLAN.md): 420 temas en 42 bloques y diez rutas.

## Qué hay en esta fase

- 40 fichas completas: bloques 01 (método y fuentes), 20 (el mundo desde 1991), 30 (España desde 1939) y 33 (elecciones, partidos y opinión). El resto del índice aparece como «En preparación».
- Atlas histórico con 18 fechas, del 3000 a. C. a 2026, y las zonas en disputa.
- Cronología a tres bandas: mundo, Europa y España.
- Mapas mudos de países, capitales, provincias, comunidades, ríos y relieve.
- Calculadora electoral con los votos reales de las generales de 2026 en las 52 circunscripciones, cuatro fórmulas de reparto y suma de mayorías.
- Buscador, tests, repaso espaciado y copia de seguridad del progreso.

## Uso local

Hace falta Node 22. No hay dependencias que instalar.

```
node build.mjs     # genera index.html y dist/
node check.mjs     # comprueba fichas, mapas, enlaces internos y secciones
```

`index.html` es la web completa en un solo archivo y se abre con doble clic. `dist/` es la versión ligera para publicar.

## Publicación

GitHub Actions comprueba cada subida. Mientras el repositorio sea privado, no publica nada. Para publicar, hazlo público, elige «GitHub Actions» en Settings > Pages y vuelve a ejecutar el flujo.

## Escribir fichas

Cada bloque es un archivo de `src/bloques/` y tiene que llevar sus diez fichas. `check.mjs` exige las secciones, la extensión mínima y dos fuentes enlazadas, y comprueba que los lugares existan en el mapa de la fecha elegida. Los datos que caducan llevan `revisada:'AAAA-MM-DD'`.

El flujo «Revisar enlaces» prueba las direcciones externas el día 1 de cada mes y avisa de las fichas sin revisar.

## Licencias de los mapas

No todos los datos permiten uso comercial. Consulta [LICENCIAS.md](LICENCIAS.md) antes de reutilizar esta web.
