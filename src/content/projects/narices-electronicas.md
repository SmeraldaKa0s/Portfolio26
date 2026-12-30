---
title: "Narices electrónicas: una IA que aprende a oler con los vecinos"
category: "Hardware con IA · Medio ambiente"
layout: indice
heroLayout: video-first
fullCase: locked
excerpt: "Una app para que los vecinos del Riachuelo registren los olores que sienten, y una nariz electrónica que se entrena con IA."
order: 4
facts:
  - label: "Equipo"
    items: ["Investigación (2), investigación y diseño (yo), líder (1), ingeniería (15)"]
  - label: "Duración"
    items: ["4 meses"]
  - label: "Tipo de proyecto"
    items: ["App con IA para ACUMAR"]
  - label: "Industria"
    items: ["Medio ambiente"]
index:
  - label: "Impacto"
    slug: "impacto"
  - label: "Contexto y problema"
    slug: "contexto-y-problema"
  - label: "Mi rol"
    slug: "mi-rol"
  - label: "Solución"
    slug: "solución"
  - label: "Discovery"
    slug: "discovery"
  - label: "Reflexión"
    slug: "reflexión"
hero:
  src: "/proyectos/narices/reel.mp4"
  poster: "/proyectos/narices/reel-poster.jpg"
  sound: true
  alt: "Video de Narices electrónicas: el equipo en el Riachuelo, los ingenieros, la app y el dibujo de la nariz electrónica, la pantalla donde los vecinos registran olores por color, el calendario y la comparación con la nariz electrónica"
homeLayout: wide
gallery:
  - component: narices-calendario
  - component: narices-lecturas
media:
  kind: image
  ratio: "8 / 5"
  src: "/proyectos/narices/riachuelo-bote.jpg"
  component: narices-portada
---

<style>
.case-index.case-index.case-index .case-index__excerpt{display:none}
.case-index.case-index.case-index .case-index__title{font-weight:700;font-size:clamp(32px,3.4vw,48px);line-height:1.1;letter-spacing:-.035em;text-wrap:balance}
.case-index .project__body{container:caso / inline-size;--texto:rgb(255 255 255/.86)}
.case-index .project__body.project__body.project__body>section>h2{margin-top:136px;margin-bottom:24px;font:400 14px/1.2 var(--font-sans);letter-spacing:0;color:var(--muted);scroll-margin-top:var(--sticky-top,100px)}
.case-index .project__body>section>.duo.duo.duo{max-width:none;display:grid;gap:24px;margin:0}
.case-index .project__body .duo .duo__frase{max-width:none;margin:0;font-family:var(--font-display);font-weight:700;font-size:clamp(28px,4.2cqi,37px);line-height:1.2;letter-spacing:-.035em;color:var(--fg);text-wrap:balance}
.case-index .project__body .duo .duo__texto{max-width:none;margin:0;font-size:15px;line-height:1.6;color:var(--texto);text-wrap:pretty}
.case-index .project__body.project__body section>h3{margin:0 0 8px!important;font-size:20px;font-weight:700;letter-spacing:-.02em}
.case-index .project__body.project__body section>.duo+h3{margin-top:72px!important}
.case-index .project__body.project__body section>figure+h3{margin-top:112px!important}
.case-index .project__body.project__body section>h3+p{margin-bottom:32px;font-size:15px;color:var(--texto)}
.case-index .project__body.project__body section>.duo+figure{margin-top:56px!important}
.case-index .project__body.project__body section>figure .lam{margin-top:0}
.case-index .project__body.project__body section>figure{margin-top:0}
@container caso (min-width:680px){
.case-index .project__body>section>.duo.duo.duo{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px 48px;align-items:start}
.case-index .project__body .duo .duo__texto{padding-top:7px}
.case-index .project__body>section>.duo.duo.duo.duo--sola{grid-template-columns:minmax(0,600px)}
}
@media(max-width:899.98px){.case-index .project__body.project__body.project__body>section>h2{margin-top:96px;margin-bottom:16px}.case-index .project__body.project__body section>figure+h3{margin-top:72px!important}.case-index .project__body.project__body section>.duo+h3{margin-top:48px!important}.case-index .project__body.project__body section>.duo+figure{margin-top:40px!important}}
.case-index .project__body .nc-num.nc-num{max-width:none;margin:0;padding:40px 0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:32px 24px;border-block:1px solid var(--border-color)}
.case-index .project__body section>.nc-num.nc-num{margin-top:56px}
.case-index .project__body.project__body>.nc-num.nc-num{margin-top:56px}
.nc-num>div{display:flex;flex-direction:column;justify-content:space-between;gap:12px;margin:0}
.nc-num dt{margin:0;font:700 14px/1.3 var(--font-display);letter-spacing:-.01em;text-transform:uppercase;color:var(--fg);text-wrap:balance}
.nc-num dd{margin:0;display:flex;align-items:center;gap:10px;font:700 40px/1 var(--font-display);letter-spacing:-.035em;color:var(--fg)}
.nc-num dd::before{content:"";flex:none;width:8px;height:8px;border-radius:50%;background:#5fd38d}
@container caso (min-width:680px){.case-index .project__body .nc-num.nc-num{grid-template-columns:repeat(auto-fit,minmax(0,max-content));gap:32px 64px;grid-template-columns:repeat(4,max-content)}}
@container caso (max-width:679.98px){.case-index .project__body .nc-num.nc-num:has(>:last-child:nth-child(3)){grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}.nc-num:has(>:last-child:nth-child(3)) dt{font-size:13px}.nc-num:has(>:last-child:nth-child(3)) dd{font-size:28px;gap:8px}}
</style>

<dl class="nc-num"><div><dt>Productos lanzados</dt><dd>2</dd></div><div><dt>Registraron un olor</dt><dd>90%</dd></div><div><dt>La usaron sin ayuda</dt><dd>70%</dd></div></dl>

## Impacto

<div class="duo"><p class="duo__frase">Lanzamos una app y una nariz electrónica que se entrena con IA</p><p class="duo__texto">Los vecinos anotan en la app lo que huelen, y con eso se entrena la nariz. Se siguieron usando después del proyecto y sus datos sirven para crear normativas.</p></div>

## Contexto y problema

<div class="duo"><p class="duo__frase">Vivían con el olor del río y no podían demostrarlo</p><p class="duo__texto">Es uno de los ríos más contaminados del mundo, con enfermedades ligadas a eso, y nadie medía los olores de forma continua. La nariz los mide con sensores y la app suma lo que siente la gente.</p></div>

## Mi rol

<div class="duo"><p class="duo__frase">Participé de la investigación y diseñé la app</p><p class="duo__texto">Con el equipo de UNTREF salimos al río y entrevistamos a vecinos y científicos. Después hice los flujos, las pantallas y el prototipo.</p></div>

## Solución

<div class="duo duo--sola"><p class="duo__frase">Una app que convierte el olor en evidencia</p></div>

### La marca

De lo que nos contaron salió una escala, y de la escala salieron los colores.

<figure data-live="narices-paneles"></figure>

### Los datos

El vecino anota una sola cosa y la app la muestra de cuatro formas.

<figure data-live="narices-lecturas"></figure>

### El sistema de diseño

Color e intensidad arman cada componente.

<figure data-live="narices-sistema"></figure>

## Discovery

<div class="duo duo--sola"><p class="duo__frase">Antes de diseñar hubo que entender el río y a su gente</p></div>

<figure data-live="narices-discovery"></figure>

## Reflexión

<div class="duo"><p class="duo__frase">Lo más difícil fue hacer simple algo tan técnico</p><p class="duo__texto">De un lado, 15 personas ingenieras con su propio lenguaje. Del otro, vecinos de barrios humildes que necesitaban palabras claras y pocos pasos.</p></div>
