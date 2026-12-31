# Grado autodidacta de Geografía, Política e Historia

Web de estudio a escala mundial, europea y española: https://marcosvg9.github.io/grado-geopolithistoria/ El plan completo está en [PLAN.md](PLAN.md): 420 temas en 42 bloques y diez rutas.

## Qué hay

- 420 fichas completas, las de los 42 bloques del plan, con mapa de situación, desarrollo, práctica, debate, pregunta abierta y test.
- Atlas histórico con 18 fechas, del 3000 a. C. a 2026, y las zonas en disputa.
- Cronología a tres bandas: mundo, Europa y España.
- Mapas mudos de países, capitales, provincias, comunidades, ríos y relieve, y de los estados o regiones de diez países, con modo de estudio.
- Calculadora electoral con los votos reales de las generales de 2026 en las 52 circunscripciones, cuatro fórmulas de reparto y suma de mayorías. Mapas de resultados y simulación de otras reglas en nueve países, y el sistema de China.
- Laboratorio con proyección de población, climogramas de 19 ciudades y comparación de proyecciones cartográficas.
- Taller de fuentes: ocho documentos históricos para comentar, relatos que se contradicen y un gráfico que enseña cómo se exagera un dato.
- Exámenes de bloque, de ruta y del grado entero, con test y desarrollo, corregidos al final.
- Lectura en voz alta de las fichas y de Profundizar, con la voz del propio dispositivo.
- Profundizar: 24 mecanismos explicados paso a paso, 12 dossiers de temas en debate, 30 biografías, 20 proyectos y 8 líneas de trabajo final.
- Buscador, tests, repaso espaciado y copia de seguridad del progreso.

## Uso local

Hace falta Node 22. No hay dependencias que instalar.

```
node build.mjs     # genera index.html y dist/
node check.mjs     # comprueba fichas, mapas, enlaces internos y secciones
```

`index.html` es la web completa en un solo archivo y se abre con doble clic. `dist/` es la versión ligera para publicar.

## Publicación

GitHub Actions comprueba cada subida a `main` y, si todo pasa, publica la web en GitHub Pages.

## Escribir fichas

Cada bloque es un archivo de `src/bloques/` y tiene que llevar sus diez fichas. `check.mjs` exige las secciones, la extensión mínima y dos fuentes enlazadas, y comprueba que los lugares existan en el mapa de la fecha elegida. Los datos que caducan llevan `revisada:'AAAA-MM-DD'`.

El flujo «Revisar enlaces» prueba las direcciones externas el día 1 de cada mes y avisa de las fichas sin revisar.

## Licencias de los mapas

No todos los datos permiten uso comercial. Consulta [LICENCIAS.md](LICENCIAS.md) antes de reutilizar esta web.
