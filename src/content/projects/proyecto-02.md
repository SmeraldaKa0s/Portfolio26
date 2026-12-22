---
title: "Pickit: pedidos de varios paquetes y pickers con motivos para llevarlos"
category: "Logistics"
excerpt: "Same-day para Mercado Pago necesitaba pedidos de varios paquetes, pero el sistema entendía un paquete por pedido y nada motivaba a los pickers a cargar más. Rediseñé la app de pickers y la Web Puntos, y sumé un pago extra para los pedidos prioritarios, para que llevar tres cajas fuera posible y tuviera sentido."
order: 2
layout: indice
fullCase: locked
heroLayout: video-first
stats:
  - value: "3%"
    label: "Entregas fantasmas"
    note: "Hoy"
  - value: "1%"
    label: "Entregas fantasmas"
    note: "Meta"
  - value: "65% → 95%"
    label: "Entregas dentro del plazo (SLA)"
    note: "Meta"
  - value: "1 → 10"
    label: "Paquetes por pedido"
    note: "Primera versión"
facts:
  - label: "Rol"
    items: ["Product Designer"]
  - label: "Cliente"
    items: ["Mercado Pago"]
  - label: "Plataforma"
    items: ["Pickit (logística de última milla)"]
  - label: "Procesos"
    items: ["Etiquetado", "Despacho", "Entrega", "Devolución", "Ingreso de ítems"]
  - label: "Año"
    items: ["2026"]
media:
  kind: image
  ratio: "8 / 5"
---

## Impacto

**De 1 a 10 paquetes por pedido. El resto son metas.**

Esto ya está definido: antes un pedido llevaba un paquete, ahora puede llevar hasta 10. Era la última pieza que le faltaba al Same-day para una vertical entera de sellers de Mercado Pago. Y las primeras reglas contra entregas fantasmas (un pedido a la vez, validación de distancia, el motivo nuevo de incidencia) ya salieron.

Lo que sigue son metas y proyecciones, no resultados medidos.

- **Entregas fantasmas:** de 3% a 1%.
- **Entregas a tiempo (SLA):** de 65% a 95%. El SLA es el plazo de entrega que se promete al retailer.
- **Pedidos que no se pudieron retirar ni entregar:** menos de 1%.
- **Proyección del MVP:** un SLA de 4 horas y unas 500 transacciones por mes.

![Métricas proyectadas (MVP) de la iniciativa Same-day multi-bulto](/images/projects/projected_metrics_multibulto_v2.svg)

## Contexto

**Pickit entrega el mismo día, pero el sistema suponía un paquete por pedido.**

Pickit entrega pedidos el mismo día. Pero el sistema suponía un paquete por pedido. Si un seller de Mercado Pago vendía tres productos iguales en una compra, todo se trataba como uno.

## Problema

**Un pedido, tres cajas y un picker sin motivos para llevarlas.**

Esa suposición rompía cinco procesos: etiquetado, despacho, entrega, devolución e ingreso de ítems al punto. La pantalla de despacho se congelaba. Se imprimía una sola etiqueta. Y la app de los pickers, que son quienes retiran y entregan, no sabía cómo manejar varias cajas de un mismo pedido.

Había un segundo problema, más humano. Tres cajas son más peso y más tiempo que una. Los viajes se armaban solo por distancia, sin ningún incentivo, y el picker podía saltearse pedidos o rechazarlos. Nada lo invitaba a tomar el más pesado.

Y un tercero. Algunos pickers marcaban "entregado" lejos de la dirección, porque la app no validaba dónde estaban. Son las entregas fantasmas, y rondaban el 3%.

![Matriz de actores por aplicativos afectados](/images/projects/mapa_actores_aplicativos_pod.svg)

Cada perfil usa distinto cada aplicativo de Pickit. Esta matriz muestra dónde se concentró el diseño.

## Mi rol

**Hice un solo plan para dos problemas que parecían separados.**

Trabajé como Product Designer. Empecé siguiendo un pedido de punta a punta, desde que se crea hasta que se devuelve, y marqué cada lugar donde el sistema daba por hecho "un paquete".

Con Comercial y Desarrollo acotamos la primera versión con tres reglas. Un solo producto por pedido. Todos con código único (el serial de cada paquete), de la categoría points. Hasta 10 paquetes. Y una cuarta que nos ahorró mucho diseño: todo o nada. Si el picker no lleva todos los paquetes, no se entrega.

Después, las ideas. Las trabajé con el seller, el operador del punto, el picker, el equipo interno de atención al cliente y los programadores. Tener a los programadores desde el principio cambió el rumbo: algunas soluciones lindas en pantalla costaban un mundo, y otras que parecían complicadas eran triviales.

De esa mesa salió la idea que unió las dos iniciativas. Tratar los pedidos de varios paquetes como pedidos prioritarios. El sistema ya sabía priorizar al armar viajes, así que reutilizamos esa lógica en vez de construir otra. Y la prioridad traía lo que faltaba, un lugar natural para el pago extra.

## Decisiones de diseño

**Cada pantalla le saca una duda a quien tiene una caja en la mano.**

**En la app de pickers**, empecé por la lista de viajes.

- Los pedidos prioritarios se distinguen con una variante nueva del Tag en el sistema de diseño, con ícono y color propios. Al ofrecer el viaje se ve cuántas paradas y cuántos paquetes son.
- Los pedidos prioritarios pagan un plus al picker, una plata extra sobre la tarifa estándar, como el extra por lluvia. Es la respuesta a por qué alguien llevaría tres cajas.
- El orden de las entregas lo sigue eligiendo el picker, como antes. La app le muestra cuál le queda más cerca, pero la decisión es suya.
- Al colectar, se ve el total a retirar contra lo que el picker ya cargó. Al entregar, no se cierra hasta completar todos.
- Solo un pedido puede estar "en lugar de entrega" a la vez. Si elige otro, la app avisa y pide confirmar.
- A más de 125 metros del destino, la app no deja finalizar la entrega y le pide acercarse.
- Y una salida honesta. Como el multibulto era nuevo, sumé un motivo de incidencia para quien aceptó el viaje pero no pudo colectar o no pudo entregar: "Demasiados paquetes en mi viaje/vehículo". El picker devuelve el pedido sin gastar un reintento, y vuelve a quedar disponible para otro.

**En la Web Puntos**, dos cambios chicos con efecto grande. Cada etiqueta dice "bulto 1 de 3", así que el operador sabe si imprimió todo sin mirar la pantalla. Y "Confirmar" queda deshabilitado hasta escanear todos los códigos del pedido.

**En el back office**, diseñé dónde se marca un pedido como prioritario y dónde se define el monto del plus. Son dos tipos de pedido, común o prioritario.

**En el sistema de diseño**, extendí el branding con un color nuevo. Ese color pidió un ícono y un componente nuevos, y terminé modificando muchos componentes existentes. Aproveché para revisar todo el flujo y acortar el proceso de los viajes.

## Reflexión

**Las restricciones eran la herramienta.**

Entré queriendo diseñar una plataforma genérica. Salí convencido de que una restricción bien negociada es una herramienta de diseño.

Si hubiera insistido con entrega parcial, varios productos por pedido o ítems sin código único desde la primera versión, probablemente seguiríamos en discovery. La versión acotada sale, se mide contra el SLA, y recién ahí decidimos qué sumar.

Lo otro que me llevo es que motivar también es diseño. Un sistema puede permitir tres cajas y aun así nadie las lleva. Hizo falta mirar el viaje desde la calle, con el teléfono en una mano y una caja en la otra. Esa persona no necesita más información. Necesita menos fricción, y una razón para decir que sí.
