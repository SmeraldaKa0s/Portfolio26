---
title: "Cuadra: +60% de conversión con un préstamo que se entiende"
category: "Fintech"
excerpt: "La mitad de los usuarios abandonaba antes de pedir su primer préstamo porque no entendía el proceso. Rediseño de una app de microcréditos en Guatemala para que se explique sola."
order: 3
stats:
  - value: "83%"
    label: "de los guatemaltecos sin acceso a crédito bancario"
    note: "Según Cuadra"
  - value: "50%"
    label: "abandonaba antes de pedir su primer préstamo"
    note: "Antes del rediseño"
  - value: "+60%"
    label: "de conversión"
    note: "Tras el lanzamiento"
  - value: "4.9"
    label: "calificación en App Store"
    note: "9.8k reseñas"
facts:
  - label: "Rol"
    items: ["Product Designer"]
  - label: "Cliente"
    items: ["Cuadra, Guatemala (vía PhinxLab)"]
  - label: "Plataforma"
    items: ["App móvil, Android primero"]
  - label: "Qué hice"
    items: ["Discovery", "Arquitectura de información", "UX/UI", "Guía de tono", "Personaje", "Sistema de diseño"]
  - label: "Año"
    items: ["2025"]
media:
  kind: image
  ratio: "8 / 5"
---

Cuadra presta plata a quienes los bancos no miran: en Guatemala, más de 8 de cada 10 personas. Aun así, la mitad de quienes bajaban la app abandonaba antes de pedir su primer préstamo. Rediseñé la experiencia completa y armé el sistema de diseño sobre el que crece el producto, para que pedir un crédito dejara de sentirse como una puerta cerrada.

## Creían que ya habían pedido la plata.

Para saber cuánto podía prestarle a alguien, Cuadra pedía un formulario largo. La mitad se caía en el camino.

Y quien llegaba al final se llevaba una sorpresa. Creía que ya había pedido el préstamo, pero faltaba una aprobación que la app nunca había mencionado. El botón no hacía lo que esperaba, y la duda terminaba en soporte. Después venía el segundo golpe: no quedaba claro cómo pagar ni cuánto costaba atrasarse.

En microcrédito, quien no entiende lo que firma no paga a tiempo, o no vuelve.

## Guatemala no es Argentina.

El cliente lo dijo desde el primer día, y cambió lo que diseñamos:

- **Una cuenta por familia.** Muchas familias comparten un mail, y ese mail es la cuenta de todos. No hay un usuario por dispositivo.
- **Montos chicos, errores grandes.** Préstamos de Q200 a Q800, entre 26 y 104 dólares. Poco para un banco, mucho para quien lo pide.
- **Android, y no el mejor.** Pasos cortos, pantallas livianas, nada que pese.

## Primero, entender qué creía la gente.

Antes de dibujar una pantalla, seguí al usuario por todo el recorrido:

1. **Stakeholders.** Qué necesitaba el negocio del rediseño.
2. **Datos de caída.** Dónde se iba la gente, paso por paso.
3. **Flujos completos.** Del registro al pago, pantalla por pantalla.

La gente no se iba por falta de interés. Se iba porque no entendía qué estaba pasando. Era un problema de comunicación antes que de pantallas.

Con eso armé un benchmark, una nueva arquitectura de información y una persona actualizada a los objetivos del negocio. Prioricé todo con MoSCoW.

<figure><div class="shot-slot">Imagen · mapa de flujos y caídas</div><figcaption>El recorrido completo, del registro al pago, con los puntos de abandono.</figcaption></figure>

<figure><div class="shot-slot">Imagen · arquitectura de información y MoSCoW</div><figcaption>La nueva arquitectura y la priorización.</figcaption></figure>

## Un sistema que crece con el producto.

Antes de las pantallas, las piezas. Armé un [sistema de diseño](#nota-cuadra-sistema-de-diseno) para que cada pantalla nueva salga de las mismas, y así lo construí:

### 1. Partir de la marca.

Empecé por el brandbook de Cuadra. Lo que ya existía se respetó. Lo que le faltaba para vivir en una app se sumó: nuevos colores, tramas e ilustraciones.

<figure><video src="/proyectos/cuadra/marca-paleta.mp4" poster="/proyectos/cuadra/marca-paleta-poster.jpg" autoplay muted loop playsinline aria-label="La paleta de Cuadra: Deep Blue, Blue Sky, Neón, Purple y White"></video><figcaption>La paleta de Cuadra, llevada a la app.</figcaption></figure>

<figure><img src="/proyectos/cuadra/marca-piezas.jpg" width="1600" height="814" loading="lazy" alt="Piezas de marca de Cuadra: afiches violeta y azul con la trama de la marca, y la familia de ilustraciones de línea para la app" /><figcaption>Tramas e ilustraciones que se sumaron a la marca.</figcaption></figure>

### 2. De lo chico a lo grande.

Lo armé con atomic design. Primero las piezas básicas: color, tipografía, botones, campos. Después las combinaciones: un paso del formulario, una tarjeta de pago. Al final, las pantallas completas.

<figure><div class="shot-slot">Imagen · átomos, moléculas y organismos</div><figcaption>De un botón a una pantalla de pago.</figcaption></figure>

### 3. Cuati también es sistema.

Cuati, la mascota de la app, tiene emociones que son componentes, con reglas de cuándo aparece cada una. Así el personaje se mantiene coherente en cualquier pantalla nueva.

<figure><div class="shot-slot">Imagen · estados de Cuati como componentes</div><figcaption>Cada emoción, con su momento de uso.</figcaption></figure>

Lo que diseñé para el onboarding sirve para lo que venga después.

## Un proceso que se explica solo.

No rediseñé pantallas sueltas. Rediseñé cómo la app habla, espera y acompaña.

### Pedir lo justo.

Separé lo que hacía falta para aprobar la cuenta de lo que se podía completar después. Con lo mínimo, entrás a evaluación. Con todo completo, accedés al monto total. Mientras tanto, la app te dice cuánto podés pedir y por qué.

<figure><div class="shot-slot">Imagen · formulario en pasos</div><figcaption>El formulario nuevo, partido en pasos cortos.</figcaption></figure>

### Saber siempre en qué paso estás.

Estados visibles, mensajes y notificaciones acompañan la espera de la aprobación. "No entiendo qué pasó" se convirtió en "estoy esperando y la app me cuenta".

<figure><div class="shot-slot">Imagen · estados y notificaciones</div><figcaption>Cada estado de la solicitud, a la vista.</figcaption></figure>

### Pagar sin dudar.

El pago pasó a ser un recorrido: cuánto debés, cuándo y cómo (transferencia, tarjeta o banco), con carga de comprobante y un resumen final. Las promesas de pago te recuerdan la fecha que elegiste.

<figure><div class="shot-slot">Imagen · flujo de pago</div><figcaption>Del monto al comprobante, en un solo recorrido.</figcaption></figure>

### Hablar como la gente.

Escribí una guía de tono: tuteo, palabras de todos los días y un toque de cercanía local. "Plata", no "pisto" ni "dinero". Cada categoría tiene ejemplos y lo que no se dice.

<figure><div class="shot-slot">Imagen · guía de tono</div><figcaption>Qué decir, qué no, y por qué.</figcaption></figure>

### Cuati.

Una mascota que acompaña todo el flujo. Da la bienvenida, explica los pasos difíciles y abre el chat de ayuda. Salta cuando algo sale bien y llora cuando algo se traba: sus emociones cuentan el estado del proceso sin una línea de texto.

<figure><div class="shot-slot">Imagen · Cuati y sus emociones</div><figcaption>Bienvenida, festejo, error: un personaje para cada momento.</figcaption></figure>

## Qué cambió.

- **+60% de conversión.** Muchas más personas llegaron a pedir su préstamo.
- **Menos tickets de soporte.** Cuati y los estados claros respondieron las dudas que antes llegaban a una persona.
- **Más pagos a tiempo.** Entender cuándo y cómo pagar cambió el comportamiento.

Hoy la app tiene 4.9 estrellas con más de 9.8 mil reseñas.

## Lo que me llevo.

**El problema casi nunca es la pantalla.** Era la expectativa. Acortar el formulario ayudó, pero lo que movió el número fue decirle a la persona qué iba a pasar antes de que pasara.

**En crédito, la claridad es el producto.** Lo que se entiende, se paga. Lo que no, se abandona.
