---
title: "Dondeestudio: carreras con futuro"
category: "Agentic AI · EdTech"
excerpt: "Una app para elegir carrera cuando nadie te lo explicó: búsqueda semántica sobre toda la oferta universitaria argentina, con el mercado de trabajo y los sueldos reales de cada carrera."
order: 1
stats:
  - value: "13.531"
    label: "carreras universitarias"
  - value: "129"
    label: "universidades"
    note: "69 estatales, 60 privadas"
  - value: "1.271"
    label: "sedes en el mapa"
  - value: "100"
    label: "consultas para medir la búsqueda"
media:
  kind: video
  ratio: "8 / 5"
  src: "/videos/pauta.mp4"
  poster: "/videos/pauta-poster.jpg"
  background: "#0d5a43"
---

En la Argentina hay más de 13.500 carreras universitarias, pero quien termina el secundario sin nadie en su familia que haya ido a la universidad elige entre muy pocas. Dondeestudio pone toda la oferta en un solo lugar, buscable escribiendo como hablás, para que elegir deje de depender de lo que ya conocés.

**Rol:** Producto y diseño · **Equipo:** Belisario Studio · **Construido con:** Claude Code · **Fecha:** 2026

## El problema: elegís entre las carreras que conocés

Si en tu familia nadie fue a la universidad, tu lista de opciones es corta: abogacía, medicina, las tradicionales. Las demás no aparecen en tu radar.

Lo vivimos en carne propia, anotándonos en distintas carreras y en terciarios, y lo escuchamos una y otra vez hablando con gente de todo tipo de carreras. El patrón se repite: no hay una idea clara de por qué estudiás lo que estudiás, y sí una expectativa de que el título trae trabajo.

Pero esa salida laboral que prometen las webs de las universidades depende de cosas que ninguna te cuenta: los contactos que hiciste, a qué universidad fuiste, dónde queda, cuánto te moviste dentro de la comunidad universitaria. A eso se suman carreras largas, con planes de estudio que cambian más lento que el mercado. Y con la inteligencia artificial esa distancia crece.

Las webs de las universidades tampoco ayudan a comparar. Son confusas, viejas y tienen tanta información que no responden la pregunta que más pesa: **¿de qué voy a trabajar y cuánto voy a ganar?**

## Para quién

Jóvenes desde los 17 años que terminan el secundario y no tienen en su familia a alguien que les explique cómo funciona la universidad. Tienen todo por decidir y muy poca información para hacerlo.

## Qué construimos

La primera etapa resuelve la base: que toda la oferta universitaria se pueda encontrar.

**Buscar como hablás.** Escribís "algo de salud a distancia en Córdoba que sea pública" y un modelo de lenguaje lo convierte en filtros. Los filtros quedan a la vista y se pueden sacar de a uno, para que siempre sepas por qué ves lo que ves.

**Una búsqueda que perdona.** Corrige errores de tipeo, sugiere "¿Quisiste decir…?" y cuando no encuentra nada te dice qué probar. Nunca te deja frente a una pantalla vacía.

**Descubrir carreras que no buscabas.** La vista semántica dibuja las carreras en un plano: las que se parecen quedan cerca. Si buscás medicina, ves alrededor carreras que quizás no sabías que existían.

**El mapa.** Las 1.271 sedes, ubicadas en el mapa, con búsqueda por cercanía: "abogacía cerca de Av. Colón 500, Córdoba".

**Una carrera, un nombre.** En la fuente oficial, "Abogado", "Abogado/a" y "Abogado (Plan 2017)" eran tres carreras distintas. Casi la mitad del catálogo tenía variantes así. Las unificamos para que comparar sea comparar.

**Cada dato, con su fuente.** Cada ficha linkea a la fuente oficial con la fecha en que se extrajo.

## Cómo lo construimos: un producto hecho por agentes

Dondeestudio lo construyeron agentes de IA con Claude Code, de punta a punta: el extractor que baja las 13.531 carreras de la fuente oficial, la base de datos, el buscador, el mapa y la vista semántica. El trabajo humano se movió a otro lugar: decidir qué construir, en qué orden y con qué reglas.

El riesgo del código escrito por agentes es conocido: cada pieza se ve bien por separado, pero el conjunto se desordena. Ya había una función igual dos carpetas más allá, o un supuesto que nadie escribió. La respuesta no fue revisar más, que no escala, sino convertir cada regla en algo que se controla solo.

**Un plan que los agentes pueden seguir.** El producto vive en un plan escrito, dividido en etapas y pasos, con lo que tiene que pasar para dar cada uno por terminado. Las decisiones de producto se toman antes de escribir código y quedan registradas: qué se pidió, qué se decidió y por qué.

**Contexto de producto para los agentes.** Los agentes leen una guía antes de diseñar: quién usa el producto, qué datos existen y cuáles no, y las reglas que ningún rediseño puede romper. Cuando una corrección de diseño se hace a mano, se convierte en una regla nueva para que el próximo agente no repita el error.

**Barreras automáticas.** Cada cambio pasa por cuatro controles que lo rechazan solo, sin que nadie lo lea: tipos estrictos, un linter, un techo de complejidad y un detector de código duplicado. Cada umbral salió de medir el código real, y cada excepción dice por qué existe.

**Medir antes de prender.** Armamos un set de 100 consultas reales para evaluar la búsqueda. Cada mejora se activa solo si los números la respaldan: prenderla sin esa medición es opinión, no dato.

**No inventar.** Si un dato no existe, no se muestra ni se estima. Si la fuente oficial cambia de forma, el extractor falla en vez de guardar datos incompletos.

**La IA también está adentro del producto.** Un modelo de lenguaje convierte lo que escribís en filtros. Los embeddings ubican cada carrera según su significado, y eso alimenta la búsqueda y la vista que agrupa carreras parecidas. Un segundo modelo reordena los resultados para que lo más relevante quede arriba.

## Lo que viene

- **Transparencia laboral.** Mostrar, para cada carrera, cuánto trabajo real hay y cuánto se gana. Es la razón de ser del proyecto.
- **Los terciarios.** 2.889 instituciones que no están en ningún catálogo. Hay que relevarlas una por una: es la parte difícil y la misión.
- **Fechas de inscripción**, que ninguna fuente centraliza.
- **Un rediseño completo** del front, sobre lo que aprendimos con el MVP.

## Lo que me llevo

**Con IA, construir dejó de ser el cuello de botella.** El trabajo de producto pasó a ser decidir qué no mostrar, qué medir y qué promesa no hacer.
