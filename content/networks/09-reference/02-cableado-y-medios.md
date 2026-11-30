---
title: "🔌 Cableado y medios: cobre, fibra, coaxil y PoE"
level: "Intermedio"
section: "networks"
meta:
  - label: "Estándares"
    value: "TIA-568, ISO/IEC 11801, IEEE 802.3"
  - label: "Uso"
    value: "Interior, exterior, backbone, PoE y acometida del ISP"
  - label: "Decisión"
    value: "Cat6 cobre para interior; fibra para distancia/edificios; coaxil solo ISP"
  - label: "Ver también"
    links:
      - id: "networks/06-sites/01-escuela-secundaria-bsas"
        label: "Caso: escuela secundaria"
      - id: "networks/06-sites/02-proyecto-de-red-desde-cero"
        label: "Proyecto de red desde cero"
      - id: "guides/cable_diagnostics"
        label: "Diagnóstico de cables"
---

# 🔌 Cableado y medios: cobre, fibra, coaxil y PoE

---

## 🎯 El problema

La mayoría de las fallas de red “misteriosas” termina en el cableado: un enlace que negocia a 100 Mbps, un PoE que reinicia el AP, un cable exterior que se degrada con el sol, un coaxil con un splitter de más. El cable es la parte más difícil de cambiar después de una obra.

La decisión correcta no es “Cat6 porque es mejor”, sino:

> ¿Qué distancia hay, qué velocidad necesito, qué ambiente atraviesa, qué alimentación lleva y cuánto va a durar?

---

## 🧠 Modelo mental: el canal completo

Un enlace de cobre no es solo el cable:

```text
[NIC / switch] ─ patch cord ─ [patch panel] ─ cable permanente ─ [keystone] ─ patch cord ─ [dispositivo]
```

El estándar limita el **canal completo** a 100 m:

- **90 m** de cable permanente;
- **10 m** repartidos entre los patch cords de ambos extremos.

Si el cable permanente mide 95 m, el enlace puede “funcionar” a 100 Mbps o fallar intermitentemente. No es un problema de switch.

---

## 📋 Categorías de cobre

| Categoría | Velocidad típica | Ancho de banda | Uso recomendado |
|---|---|---:|---|
| Cat5e | 1 GbE | 100 MHz | Existente; no para obra nueva |
| **Cat6** | 1 GbE / 10G hasta 55 m | 250 MHz | **Estándar para interior de escuela/PyME** |
| Cat6a | 10 GbE hasta 100 m | 500 MHz | Backbone, laboratorios, mayor margen |
| Cat7/Cat7a | 10 GbE | 600/1000 MHz | No es TIA; evita si no hay ecosistema certificado |
| Cat8 | 25/40 GbE | 2000 MHz | Data center; no para escuela |

Para una escuela, **Cat6 100% cobre 23 AWG** es la relación costo/margen correcta. Cat5e solo se justifica para reutilizar una instalación existente ya certificada.

### Construcción del cable

| Término | Qué significa | Por qué importa |
|---|---|---|
| **U/UTP** | Sin blindaje | Interior sin interferencia |
| **F/UTP** | Folio global | Ambientes con EMI; requiere tierra |
| **S/FTP** | Malla + pares apantallados | Industrial/EMI fuerte; instalación cuidadosa |
| **Solid** | Conductor rígido | Cable permanente; no para patch cords |
| **Stranded** | Hebras flexibles | Patch cords; no para tramos fijos |
| **23 AWG** | Diámetro del conductor | Menos pérdida y mejor PoE que 24/26 AWG |
| **CCA** | Aluminio bañado en cobre | **Evitar** en permanente: fragilidad y resistencia |

---

## 🧩 Interior, exterior y backbone

| Tramo | Cable | Detalle |
|---|---|---|
| Aula/oficina | Cat6 U/UTP cobre | 90 m; keystone; patch panel |
| Zona con EMI | Cat6 F/UTP o Cat6a F/UTP | Tierra en un extremo según diseño |
| Entre plantas | Cat6 si < 90 m; fibra OM3/OS2 si no | Fibra evita tierra y distancia |
| Exterior aéreo | Cat6 exterior UV con mensajero | No usar cable interior |
| Exterior enterrado | Fibra o Cat6 armored/gel-filled | Caño/ducto; protección |
| Acometida ISP | Coaxil RG6/RG11 del ISP | No se ramifica ni se modifica |

### Exterior: lo que falla

- **UV:** el PVC común se resquebraja; usa chaqueta LLDPE/UV.
- **Agua:** usa gel-filled o armored para enterrado; sella conectores.
- **Roedores:** armored o conduit.
- **Tensión:** no cuelgues el cable del propio conector; usa mensajero/soporte.
- **Tormentas:** fibra entre edificios o protectores de línea y puesta a tierra.

### Fibra: cuándo sí

Usa fibra si:

- el tramo supera 90 m;
- hay edificios separados con tierras distintas;
- hay alto riesgo de rayos;
- necesitas backbone 10G/40G;
- el ambiente tiene EMI fuerte.

Para una escuela, **OM3/OM4 multimodo con LC** suele ser suficiente para 10G en distancias cortas; **OS2 monomodo** para distancias largas o futuro. Usa transceptores SFP/SFP+ compatibles con el switch y documenta el tipo.

---

## 🔌 Coaxil: solo la acometida del ISP

El coaxil de Telered/HFC **no es una LAN**. Es la acometida DOCSIS hasta el módem:

```text
Poste/caja ISP ─ coaxil ─ [módem] ─ Ethernet ─ [firewall/router] ─ LAN
```

Reglas:

- No agregues splitters “para llevar internet a otra aula”; degradan la señal y causan cortes.
- No muevas el módem sin el ISP; la calidad del coaxil se mide.
- No uses adaptadores coaxil→Ethernet baratos como si fueran switches.
- Si el módem no está en bridge, el router de la escuela puede quedar en doble NAT; coordina con el ISP.
- La distribución interna se hace por **Ethernet/fibra**, no por coaxil.

---

## ⚡ PoE: alimentar APs y cámaras

PoE transporta datos y energía por el mismo cable. Es ideal para APs, cámaras y teléfonos.

| Estándar | Potencia por puerto | Uso |
|---|---:|---|
| 802.3af (PoE) | 15,4 W | APs básicos, cámaras |
| 802.3at (PoE+) | 30 W | APs Wi-Fi 6, cámaras PTZ |
| 802.3bt (PoE++) | 60/90 W | APs de alta densidad, paneles |

Reglas:

- Verifica el **presupuesto PoE** del switch, no solo los watts por puerto.
- Cable 23 AWG y distancias cortas reducen la caída de tensión.
- En mazos grandes, el cable se calienta; respeta la guía del fabricante.
- No alimentes equipos que no negocien PoE con inyectores pasivos sin documentarlo.
- Deja margen: 20–30% de presupuesto PoE libre.

---

## 🛠️ Terminaciones y certificación

### Terminaciones

- **Keystone** en la pared; **patch panel** en el rack.
- **Patch cords** de fábrica para los extremos; no críes cable sólido.
- Respeta el código de colores T568A o T568B en **ambos** extremos.
- No destrenses más de lo necesario; mantén el par.
- Etiqueta cable y puerto antes de cerrar.

### Pruebas

| Prueba | Qué detecta |
|---|---|
| Wiremap | Pares invertidos, abiertos, cortos |
| Longitud | Tramos fuera de norma |
| Atenuación | Pérdida por distancia/calidad |
| NEXT | Diafonía entre pares |
| Return loss | Reflexiones por terminación |
| Certificación | Cumple categoría (Cat6) |

Un tester básico de continuidad no certifica Cat6. Para aceptación de obra, pide **informe de certificación** por enlace.

---

## 📦 BOM de cableado para una escuela de 12 espacios

Ejemplo orientativo, no una lista de compra cerrada:

| Material | Cantidad | Nota |
|---|---:|---|
| Cat6 U/UTP 100% cobre 23 AWG, caja 305 m | 2–3 | Según recorridos |
| Keystones Cat6 | 30 | Tomas + reserva |
| Patch panel 24 puertos Cat6 | 2 | Uno por rack/planta |
| Patch cords Cat6 | 30–40 | 0,5/1/2 m |
| Faceplates | 24 | 1–2 tomas por punto |
| Canaleta/caño | según obra | Separado de eléctrico |
| Rack 12–18U | 1 | Cerrado y ventilado |
| Regleta/PDU | 1–2 | Con protección |
| UPS | 1–2 | Firewall/core/switches |
| Etiquetas | 1 kit | Identificación |
| Certificación | 1 servicio | Informe por enlace |

Si hay exterior: cable UV/armored, mensajero, protectores y fibra si el tramo lo exige.

> En la variante **WiFi-only** del caso escolar, este BOM se reduce: una caja de 305 m, keystones para 8–10 APs, un switch de 16 puertos y PoE. No se compran 30 tomas ni dos patch panels si no hay bocas de aula.

---

## 🧯 Errores frecuentes

1. **Cat5e “porque funciona”** en obra nueva.
2. **CCA** para ahorrar; se rompe y no cumple PoE.
3. **Cable interior en exterior**; UV y agua lo destruyen.
4. **Crimpar cable sólido** en vez de keystone/patch panel.
5. **Superar 90 m** y culpar al switch.
6. **Ramificar coaxil** con splitters.
7. **No certificar** y aceptar “link up” como prueba.
8. **No etiquetar**; el próximo administrador pierde horas.
9. **PoE al límite**; el AP reinicia al encender otra cámara.
10. **Sin protección** en enlaces exteriores.

---

## ✅ Decisión rápida

| Situación | Decisión |
|---|---|
| Aula/oficina nueva | Cat6 U/UTP cobre 23 AWG |
| Edificio con EMI | Cat6 F/UTP, con tierra |
| Entre plantas < 90 m | Cat6; si hay dudas, fibra |
| Entre edificios | Fibra OM3/OS2 |
| Patio/exterior | Cat6 UV/armored o fibra |
| Acometida ISP | Coaxil del ISP, módem en entrada |
| APs/cámaras | PoE 802.3af/at según consumo |
| Obra nueva | Certificar cada enlace |

---

## 🔗 Referencias internas

- [Caso: escuela secundaria de Pcia. de Buenos Aires](/learning-sys-admin-guides-web/networks/06-sites/01-escuela-secundaria-bsas/)
- [Proyecto de red desde cero](/learning-sys-admin-guides-web/networks/06-sites/02-proyecto-de-red-desde-cero/)
- [Diagnóstico de cables](/learning-sys-admin-guides-web/guides/cable_diagnostics/)
- [VLAN 802.1Q](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/)
- [Redes: empieza aquí](/learning-sys-admin-guides-web/networks/00-start-here/)
