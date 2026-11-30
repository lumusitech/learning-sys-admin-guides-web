---
title: "🧭 Caso real: escuela secundaria de Pcia. de Buenos Aires — de un coaxil a 12 espacios"
level: "Avanzado"
section: "networks"
meta:
  - label: "Contexto"
    value: "Escuela secundaria, Pcia. de Buenos Aires; 2 plantas; 12 espacios"
  - label: "Punto de partida"
    value: "Internet Telered por coaxil en dirección; 70% con conexión, 30% sin instalar"
  - label: "Objetivo"
    value: "Distribuir internet y una LAN estable a aulas, preceptoría, vicedirección y dirección"
  - label: "Comparativa"
    value: "Parche mínimo vs. red recomendada vs. inversión premium"
  - label: "Ver también"
    links:
      - id: "networks/06-sites/02-proyecto-de-red-desde-cero"
        label: "Método: proyecto de red desde cero"
      - id: "networks/09-reference/02-cableado-y-medios"
        label: "Cableado y medios"
      - id: "networks/02-switching/01-vlans"
        label: "VLAN 802.1Q"
---

# 🧭 Caso real: escuela secundaria de Pcia. de Buenos Aires — de un coaxil a 12 espacios

:::callout{state=warning}
Este caso es **didáctico**. En una escuela real, la red, el cableado y la electricidad pueden estar bajo un proyecto del Estado, del consejo escolar o de arquitectos. No modifiques nada sin autorización escrita y sin coordinar con quien lleva la obra. El objetivo aquí es aprender a decidir, no intervenir un establecimiento ajeno.
:::

---

## 🎯 El problema real

Una escuela secundaria de la Provincia de Buenos Aires tiene internet de **Telered por coaxil** en la dirección. El edificio tiene **planta baja y planta alta**, y unos **12 espacios** que necesitan red:

- **Planta baja:** dirección (donde está el router de Telered), vicedirección, sala de profesores/preceptoría y 3 aulas.
- **Planta alta:** 3 aulas, biblioteca y preceptoría.
- **Exterior:** 1 patio.

En el relevamiento que motivó esta guía, alrededor del **70%** de las escuelas tiene alguna conexión y el **30%** todavía no la tiene instalada, o la consigue como puede a través de un ISP. El problema no es solo “llevar internet”: es que el coaxil llega a un punto y no se puede ramificar por el edificio como si fuera una instalación eléctrica.

La pregunta correcta no es “¿qué router compro?”, sino:

> ¿Cómo convierto una única entrada WAN en una red LAN segmentada, administrable y segura para 12 espacios, sin gastar de más y sin dejar una bomba de tiempo?

---

## 🧪 La variante que se está evaluando: WiFi-only con presupuesto acotado

La red completa que se describe más abajo es el ideal si hay obra y presupuesto. En esta escuela el objetivo real es más acotado:

- **300 m de Cat5e** por unos **70.000 ARS**.
- **Unos 20.000 ARS por AP**, sin comprar switches administrables, router nuevo ni firewall.
- **Sin tomas de corriente en las aulas**.
- **Sin bocas Ethernet** para alumnos: solo WiFi.
- **Como máximo**, separar docentes de estudiantes.

Eso no es “una red completa”: es una **red de distribución WiFi** montada en estrella sobre el router de Telered. Bien hecha, puede dar un servicio decente; mal hecha, termina en 12 repetidores que se pisan entre sí.

### Topología mínima que sí funciona

```text
Internet
  │ coaxil
  ▼
[Router Telered]  (se queda donde está; no se mueve el coaxil)
  │ Ethernet
  ▼
[Switch 16 puertos]  (en dirección, con UPS y tomacorriente)
  ├── AP PB dirección / vicedirección
  ├── AP PB sala de profesores / preceptoría
  ├── AP PB aulas 1–3
  ├── AP PA aulas 4–6
  ├── AP PA biblioteca / preceptoría
  └── AP patio
```

Reglas:

1. **Un solo router y un solo DHCP**: el de Telered.
2. El switch es **no administrable** si no hay VLAN; solo reparte la LAN.
3. Cada AP va en **modo AP** (bridge), no en modo router/repetidor; DHCP del AP apagado.
4. Cada AP tiene **IP fija fuera del pool DHCP** y queda etiquetado.
5. Todos los cables salen del switch en **estrella**; no se cuelga un AP de otro por WiFi.
6. El switch y los inyectores/PoE van en dirección, con **UPS**.

### ¿Cuántos APs hacen falta?

No son 12 ambientes = 12 APs automáticamente. En un edificio de hormigón, la cantidad se decide midiendo, no adivinando.

| Zona | Espacios | APs previstos | Nota |
|---|---|---|---|
| PB | Dirección, vicedirección, sala de profesores/preceptoría, 3 aulas | 4–5 | El router puede cubrir dirección; vicedirección necesita AP por el hormigón |
| PA | 3 aulas, biblioteca, preceptoría | 3–4 | Priorizar biblioteca y preceptoría; aulas según medición |
| Exterior | Patio | 1 | Outdoor o AP bajo alero; cable exterior |
| **Total** | **12 espacios** | **8–10 APs** | 12 solo si la medición demuestra que hace falta |

Si los APs son de **2,4 GHz solamente**, poner 12 en dos plantas es contraproducente: se pisan y bajan la velocidad de todos. Conviene **menos APs, 5 GHz, potencia media/baja y canales 1/6/11**. Si el AP de 20.000 ARS es 2,4 GHz básico, compra dos de prueba antes de comprar doce.

### PoE: la respuesta corta

**Sí, un switch PoE puede alimentar los APs sin enchufar nada en las aulas, pero solo si los APs aceptan PoE.**

- Si el AP es **802.3af/at**: un switch PoE o un inyector PoE en el rack le lleva datos y energía por el mismo cable. Es la solución limpia para aulas sin tomas.
- Si el AP **no** es PoE: el switch PoE no sirve; necesitas inyector + splitter PoE, o una toma de corriente en el aula. Un splitter agrega un dispositivo y un punto de falla.
- Si el AP es **PoE pasivo** (24 V, típico de MikroTik/Ubiquiti): usa el inyector del fabricante; no lo mezcles con 802.3af/at.
- **Presupuesto PoE:** suma el consumo de los APs (por ejemplo, 8–12 APs × 6–10 W = 50–120 W) y compra un switch con presupuesto PoE suficiente. Un switch de 16 puertos “PoE” con 60 W no alimenta 12 APs.

Comparación práctica:

| Opción | Costo | Ventaja | Desventaja |
|---|---|---|---|
| Switch PoE 16 puertos | Más caro | Un cable por AP, ordenado, UPS central | Hay que comprar APs PoE |
| Switch básico + inyectores PoE | Más barato | Sirve con APs PoE y switch barato | 8–12 inyectores, tomas y cables en el rack |
| Switch básico + fuentes en aula | El más barato | APs no PoE | Necesita tomas en aulas; no es el caso |
| PoE pasivo | Barato | Común en MikroTik/Ubiquiti | No estándar; no mezclar marcas |

**Conclusión:** no compres un switch PoE “por si acaso”. Primero confirma el modelo exacto del AP y si su puerto es 802.3af/at. Si es PoE, el switch PoE es la mejor inversión; si no, el switch PoE no resuelve el problema.

:::callout{state=warning}
No resuelvas la falta de tomas en las aulas con alargues o extensiones eléctricas. Además del riesgo, un alargue atravesando un aula es un punto de falla y un problema de seguridad. Para este caso, la energía debe viajar por el mismo Ethernet con PoE o quedar en el rack.
:::

### Cómo funciona un inyector PoE

Un inyector PoE es un pequeño adaptador que se pone **del lado del switch**, no en el aula:

```text
[Switch básico]
   │ Ethernet
   ▼
[Inyector PoE] ── enchufe 220 V (en el rack)
   │ Ethernet + energía
   ▼
[Cable largo hasta el aula]
   │
   ▼
[AP PoE]  (sin fuente propia)
```

- Necesitas **un inyector por AP**.
- El inyector toma Ethernet del switch y le suma energía; el AP recibe ambas por el mismo cable.
- La toma de 220 V queda en el rack, junto al switch y la UPS, no en el aula.
- Debe coincidir con el AP: **802.3af** (hasta 15,4 W) o **802.3at** (hasta 30 W). Si el AP es PoE pasivo de 24 V, usa el inyector del fabricante.
- Un inyector **no da VLAN ni segmentación**; solo alimenta.
- Si el AP no es PoE, un inyector solo no sirve: necesitarías un **splitter PoE** en el AP para convertir a 5/12 V. Funciona sin toma en el aula, pero agrega un dispositivo, conversión de voltaje y otro punto de falla.

**Si hay tomas en el lugar donde va el AP**, el AP más simple con fuente propia puede ser más barato. Pero si la toma queda abajo y el AP va en el techo, el cableado eléctrico o el alargue vuelven a ser el problema. En aulas sin tomas, el AP PoE es la opción correcta.

### Prueba piloto: 3 APs antes de comprar 10

No compres el despliegue completo de una vez. Haz una prueba con:

- **1 AP en sala de profesores** (zona de mayor uso docente).
- **1 AP en vicedirección** (el caso crítico por el hormigón).
- **1 AP en un aula del fondo** (la peor cobertura).

Para la prueba alcanza con:

- un switch básico de **8 puertos**;
- 3 tiradas de Cat5e;
- 3 APs en modo AP;
- 3 inyectores PoE si los APs son PoE y no hay tomas;
- el router de Telered como único DHCP.

Mediciones que importan:

1. señal y velocidad en el aula, no solo en el pasillo;
2. roaming entre APs (si el equipo cambia solo);
3. cantidad de clientes simultáneos;
4. SSID de docentes y de estudiantes con claves distintas;
5. aislamiento de clientes en el SSID de estudiantes;
6. estabilidad durante una clase completa.

Si el AP de prueba no soporta **dos SSID**, no fuerces la compra de otro modelo solo por eso: se puede iniciar con un SSID de docentes y retirar el de estudiantes. Dos SSID no requieren switch administrable; solo un AP que los soporte.

| Fase | APs | Switch | Energía |
|---|---:|---|---|
| **Piloto** | 3 | 8 puertos básico | 3 inyectores PoE o 3 tomas si los APs no son PoE |
| **Final** | 8–10 | 16 puertos | Switch PoE o 8–10 inyectores |

La prueba no es un gasto perdido: los 3 APs y el switch de 8 puertos se reutilizan o se revenden; el cable de las 3 tiradas queda instalado.

### Cable: 300 m y 12 tiradas

300 m alcanzan **solo si las tiradas son cortas y no desperdicias cable**. Hagamos un cálculo conservador desde el switch en dirección:

| Tramo | Tiradas | Largo estimado |
|---|---:|---:|
| PB: vice, profesores, 3 aulas, patio | 6 | 6 × 15 m = 90 m |
| PA: 3 aulas, biblioteca, preceptoría | 5 | 5 × 25 m = 125 m |
| Vertical y acometidas | — | 30 m |
| **Subtotal** | **11** | **245 m** |
| Holgura 15–20% | — | **37–49 m** |
| **Total** | | **282–294 m** |

Está **al límite**. Si una tirada mide 35 m, si el patio necesita 40 m o si dejas 3 m de servicio en cada extremo, te quedas corto. Compra una caja de **305 m** y ten previsto un segundo tramo de 100 m. No uses el cable interior para el patio: para exterior hace falta cubierta UV/LLDPE, gel o caño estanco.

Cat5e es suficiente para APs de 1 GbE y tramos < 100 m. Exige **cobre sólido 100%** (no CCA) y terminaciones en keystone/patch panel; no crimpes cable sólido directo.

### Segmentación docentes/estudiantes con switch básico

Con un switch **no administrable** no hay VLAN real. Lo máximo razonable es:

- SSID `ESCUELA-DOCENTES` con WPA2/WPA3 y clave propia.
- SSID `ESCUELA-ALUMNOS` o `INVITADOS` con **aislamiento de clientes** y límite de ancho de banda, si el AP lo soporta.
- Los alumnos no deben ver la LAN administrativa ni las impresoras.
- Cambiar la clave del router de Telered, desactivar WPS y administración remota.

Dos SSID no separan tráfico por sí solos: si el AP no tiene aislamiento de clientes, todos siguen en la misma LAN. Verifícalo antes de prometer “segmentación”. Dos SSID **no requieren comprar un switch administrable**; el requisito es que el AP los soporte. Si el AP básico solo permite uno, empieza con el SSID de docentes y retira el de estudiantes.

Para separar de verdad hacen falta **VLAN + switch administrable + router/firewall con reglas**. Eso ya no entra en este presupuesto; no lo prometas como “segmentación” si solo hay dos SSIDs.

### Presupuesto realista (orden de magnitud)

| Ítem | Cálculo con tus datos | ARS |
|---|---|---:|
| Cable Cat5e 300 m | proveedor | 70.000 |
| APs | 8–12 × 20.000 | 160.000–240.000 |
| Switch 16 puertos básico | 1 unidad | 30.000–70.000 |
| PoE | switch PoE o 8–12 inyectores | variable; sumar |
| UPS | switch + router + inyectores | 60.000–120.000 |
| Conectores, keystones, cajas, tester | material | 20.000–50.000 |
| Canalización/mano de obra | variable | a cotizar |
| **Base sin PoE ni obra** | cable + APs + switch + UPS + material | **340.000–550.000** |

Los 70.000 + 20.000 por AP **no cubren** el switch, el PoE, la UPS, los conectores ni la instalación. Si el presupuesto es fijo, la palanca más grande es **comprar 8 APs buenos en vez de 12 baratos** y reutilizar el router de Telered.

### Recomendación para esta escuela

1. **Compra 3 APs para el piloto** (5 GHz, PoE si es posible): profesores, vicedirección y un aula del fondo. La medición decide el número final.
2. **Switch de 8 puertos** para el piloto y **16 puertos** para el final; si los APs son PoE, PoE; si no, básico + inyectores.
3. **8–10 APs** como punto de partida, no 12; reserva 2 para agregar después.
4. **UPS** para router, switch e inyectores; sin energía, no hay WiFi.
5. **Patio**: AP outdoor o bajo alero con cable exterior; si no hay presupuesto, déjalo para la segunda fase.
6. **SSIDs separados** con aislamiento de clientes; no prometas VLAN sin switch administrable.
7. **Etiqueta y documenta** cada cable y AP; el próximo que entre no debería adivinar.

---

## 🧠 Modelo mental: no es “repartir internet”, es construir una red

Hay tres planos que conviene separar desde el primer día:

| Plano | Qué resuelve | Ejemplo |
|---|---|---|
| **WAN / borde** | Traer internet del ISP | Módem Telered, router/firewall, NAT |
| **LAN / distribución** | Llevar la red a cada ambiente | Switches, cableado, VLANs, rack |
| **Acceso / usuarios** | Conectar personas y dispositivos | Wi-Fi, puertos de aula, impresoras |

El **coaxil no se ramifica** con splitters caseros dentro de la escuela. El módem del ISP se queda en el punto de entrada; desde ahí sale **Ethernet** hacia el router/firewall y empieza la LAN. Si hay que mover el módem o tocar el coaxil, lo hace el ISP.

### La regla de oro

> Un router, un firewall, un DHCP, una puerta de salida. Todo lo demás es switching y acceso.

Cada router adicional que se conecta “para tener más puertos” crea otro NAT, otro DHCP y otra red que nadie documenta. Ese es el origen de la mitad de los problemas de una escuela.

---

## 📋 Relevamiento antes de comprar

Antes de elegir marcas, hay que medir el edificio. Una planilla simple evita comprar de más o quedarse corto.

| Dato | Qué preguntar | Por qué importa |
|---|---|---|
| Ambientes | Lista, planta, uso, cantidad de personas | Dimensiona tomas, APs y switches |
| Tomas existentes | ¿Hay cableado? ¿Categoría? ¿Certificado? | Evita repetir obra |
| Puestos | PC fijas, notebooks, proyectores, impresoras | Capacidad y puertos |
| Dispositivos | Teléfonos, cámaras, TV, laboratorio | VLAN y PoE |
| Distancias | Recorrido real del cable, no en línea recta | Límite de 90 m permanente |
| Canalizaciones | Caños, cielorraso, cámaras, patios | Costo de instalación |
| Energía | Tablero, tomas, UPS, puesta a tierra | Estabilidad y seguridad |
| ISP | Telered, coaxil/HFC, IP pública/CGNAT, bridge | Diseño de WAN y VPN |
| Wi-Fi | Muros, cantidad de aulas, interferencia | Cantidad y ubicación de APs |
| Operación | ¿Quién administra? ¿Hay referente TIC? | Soporte real, no solo instalación |
| Seguridad | Horarios, accesos, personas ajenas | VLAN de invitados y rack cerrado |

### Preguntas que definen el diseño

1. ¿La escuela necesita **Wi-Fi para alumnos** o solo docentes y administración?
2. ¿Hay **servidor local**, laboratorio o recursos que deban funcionar sin internet?
3. ¿Se van a conectar **cámaras, impresoras o teléfonos**?
4. ¿El ISP entrega **IP pública** o CGNAT? ¿Permite **bridge**?
5. ¿Hay **dos plantas** con losa de hormigón? ¿Dónde está el hueco vertical?
6. ¿Quién va a **administrar** VLANs, claves y firmware cuando termine el proyecto?

Sin estas respuestas, cualquier topología es una apuesta.

---

## 🗺️ Topología recomendada

Para 12 espacios y dos plantas, la topología correcta es **estrella jerárquica**, no cadena de switches:

```text
Internet
  │ coaxil / HFC
  ▼
[Módem Telered]  (en el punto de entrada; idealmente en bridge)
  │ Ethernet
  ▼
[Firewall / Router]  ← único DHCP, NAT, VLANs, reglas
  │ trunk 802.1Q
  ▼
[Switch core / rack dirección]
  ├── trunk / fibra ──► [Switch planta baja] ──► aulas, preceptoría, biblioteca, APs
  └── trunk / fibra ──► [Switch planta alta] ──► aulas, vicedirección, APs
```

### Distribución real de los 12 espacios

| Planta | Espacios | APs / tomas en la variante WiFi-only |
|---|---|---:|
| Baja | Dirección (router), vicedirección, sala de profesores/preceptoría, 3 aulas | 4–5 APs |
| Alta | 3 aulas, biblioteca, preceptoría | 3–4 APs |
| Exterior | Patio | 1 AP outdoor |
| **Total** | **12 espacios** | **8–10 APs** (12 solo si la medición lo exige) |

Un diseño completo con tomas de aula, impresoras y reservas rondaría **24–30 tomas**, pero no es el objetivo de esta variante. Si algún día se hace la obra, el switch y el cableado deben permitir crecer sin rehacer todo.

### ¿Core separado o un solo switch?

- **Recomendado:** un switch core de 8–24 puertos en el rack y un switch de acceso por planta. Permite trunk, VLANs, PoE y reemplazo por partes.
- **Mínimo:** un switch administrable de 24 puertos en el rack y tiradas directas a los 12 espacios, si ninguna supera los 90 m y el edificio lo permite.
- **Evitar:** cadena de switches de 8 puertos de escritorio, uno colgando de otro, sin VLAN ni documentación.

Si la distancia entre plantas o edificios supera los 100 m, o hay riesgos de tierra/tormenta, el backbone debe ser **fibra óptica**, no cobre.

---

## 🧩 VLANs y direccionamiento

Una escuela no necesita 20 VLANs, pero sí separar lo que no debe mezclarse:

| VLAN | Nombre | Red | Uso |
|---:|---|---|---|
| 10 | MGMT | `10.10.10.0/24` | Switches, APs, firewall |
| 20 | DIRECCION | `10.10.20.0/24` | Dirección, vicedirección, secretaría |
| 30 | DOCENTES | `10.10.30.0/24` | Docentes, preceptoría, biblioteca |
| 40 | ALUMNOS | `10.10.40.0/24` | Wi-Fi y PCs de alumnos |
| 50 | INVITADOS | `10.10.50.0/24` | Visitantes; solo internet |
| 60 | IMPRESORAS/IOT | `10.10.60.0/24` | Impresoras, cámaras, proyector |
| 999 | NATIVA/BLACKHOLE | — | Sin uso; evita VLAN 1 |

Reglas de firewall mínimas:

- **Alumnos** → internet y recursos educativos; no pueden iniciar conexiones a dirección, preceptoría, management ni impresoras.
- **Invitados** → solo internet; aislamiento de clientes; sin acceso a la LAN.
- **Docentes** → internet, impresoras y biblioteca; no management.
- **Dirección** → internet y recursos administrativos; no management salvo excepción.
- **MGMT** → solo desde el equipo de administración o VPN.
- **Impresoras/IOT** → solo los puertos y destinos necesarios.

La VLAN **no es seguridad por sí sola**: sin reglas de firewall, dos VLANs pueden enrutarse entre sí. El firewall es el que decide.

### DHCP y DNS

- Un solo DHCP: el firewall/router. No dejes el DHCP del módem Telered activo si está en bridge; si no se puede, documenta el doble NAT.
- Reservas por MAC para impresoras, APs y servidores.
- DNS: el del ISP o un resolver filtrado (NextDNS, Pi-hole) para bloquear malware y contenido no educativo.
- NTP: usa el del firewall o un pool; no dependas de la hora de los equipos.

---

## 🔌 Cableado: interior, exterior y coaxil

El cableado es la parte que más caro sale cambiar después. Aquí sí conviene no improvisar.

| Tramo | Cable recomendado | Por qué |
|---|---|---|
| Interior, aulas y oficinas | **Cat6 U/UTP 100% cobre, 23 AWG** | 1 GbE con margen; 90 m permanente + 10 m de patch |
| Interior con interferencia | **Cat6 F/UTP** o Cat6a F/UTP | Protección contra EMI; respeta puesta a tierra |
| Backbone entre plantas | **Cat6** si < 90 m; **fibra OM3/OS2** si hay distancia o riesgo eléctrico | Fibra evita bucles de tierra y rayos |
| Exterior / patio | **Cat6 exterior UV, LLDPE, gel-filled o armored** | Resistencia a sol, lluvia y roedores |
| Enterrado directo | **Fibra o cable exterior armored/gel-filled** | No uses cable interior en caño enterrado |
| Coaxil del ISP | **No se toca**: RG6/RG11 del ISP, módem en el punto de entrada | Evita pérdidas, splitters y fallas de DOCSIS |

Reglas prácticas:

- **Nada de CCA** (copper-clad aluminum) para tramos permanentes; exige cobre.
- No crimpes cable sólido directamente: usa keystone, patch panel y patch cords.
- Respeta **90 m** de cable permanente; el canal completo no debe superar 100 m.
- Separa al menos 30 cm del cableado eléctrico; cruza a 90°.
- Usa caño, bandeja o canaleta; sella pasos cortafuego.
- Etiqueta ambos extremos: `PB-AULA1-01`, `PA-AP2-01`.
- Certifica los enlaces con tester; guarda el informe.
- Para exteriores, usa **protección contra sobretensión** y puesta a tierra; si hay tormentas, fibra.

### El coaxil de Telered

- El módem se queda cerca del punto de entrada; no lo muevas sin el ISP.
- No agregues splitters “para llevar señal a otra aula”; el coaxil no es una LAN.
- Desde el módem sale **Ethernet** al firewall. Si el módem no tiene puerto Ethernet o está bloqueado, pide al ISP el modo bridge o el equipo adecuado.
- Si Telered entrega **CGNAT**, no tendrás IP pública para VPN entrante; usa VPN con relay, IPv6 si está disponible, o pide IP pública al ISP.

---

## 📦 Marcas y equipamiento por presupuesto

No existe “la mejor marca” universal. Para una escuela, la prioridad es **soporte, repuestos, administración y presupuesto**, no el datasheet más grande.

### Nivel 1 — Parche temporal (salir del paso)

| Componente | Ejemplo | Cuándo usarlo |
|---|---|---|
| Router | El del ISP, o un router consumer de gama alta | Solo mientras se aprueba el proyecto |
| Switch | Switch no administrable de 8/16 puertos | Si no hay VLAN ni PoE |
| Wi-Fi | Repetidores/mesh consumer | Cobertura puntual, no como red definitiva |
| Cable | Cat5e existente o Cat6 básico | Reutilizar lo que ya está certificado |

**Riesgos:** un solo dominio de broadcast, sin VLAN, sin aislamiento de invitados, sin PoE centralizado, sin gestión, bucles por cadena de switches y un solo punto de falla. Sirve para una semana, no para un año.

### Nivel 2 — Recomendado para 12 espacios

| Componente | Opciones habituales | Criterio |
|---|---|---|
| Firewall/router | MikroTik hEX/RB5009, TP-Link Omada ER605, Ubiquiti UniFi UXG-Lite, pfSense en mini PC | VLANs, DHCP, NAT, firewall, VPN |
| Core | Switch administrable 8–24 puertos con 2 SFP | Trunk, VLAN, spanning tree, backups |
| Acceso | 2 switches PoE 24 puertos (uno por planta) | PoE para APs, puertos de aula |
| Wi-Fi | TP-Link Omada EAP610/650, Ubiquiti U6+, Aruba Instant On AP22 | 8–10 APs, gestión centralizada |
| Rack | 12–18U, cerrado, con ventilación | Orden y seguridad |
| UPS | 1–2 para firewall, core y switches | 15–30 min de autonomía |
| Cableado | Cat6 cobre + keystones + patch panel | La base de todo |

Esta es la opción que suele tener mejor relación costo/beneficio: **marcas SMB con controlador**, VLANs, PoE y repuestos accesibles.

### Nivel 3 — “Lo mejor de lo mejor” (cuando el presupuesto lo permite)

| Componente | Ejemplo | Cuándo se justifica |
|---|---|---|
| Core/acceso | Cisco Catalyst 9200/9300, Aruba CX 6300, Juniper EX | Soporte, 802.1X, stack, garantía |
| Firewall | FortiGate, Palo Alto, Cisco FTD | IPS, filtrado, VPN, alta disponibilidad |
| Wi-Fi | Aruba AP, Ruckus, Cisco Catalyst AP | Roaming, densidad, gestión enterprise |
| Backbone | Fibra OM3/OS2 entre plantas | Distancia, tormentas, crecimiento |
| Redundancia | Fuentes redundantes, stack, segundo WAN | Continuidad real |
| Operación | Monitoring, 802.1X, backups automáticos | Red administrada, no solo instalada |

Para 12 espacios, un core redundant de data center es **sobredimensionado**. Si hay que elegir dónde poner el dinero: **cableado certificado, UPS, APs suficientes, firewall y capacitación** antes que un switch de gama alta.

### Marcas baratas que conviene mirar

- **TP-Link Omada:** relación precio/gestión muy buena; switches PoE y APs económicos.
- **Ubiquiti UniFi:** ecosistema integrado; APs y switches confiables; requiere controlador.
- **MikroTik:** router/firewall y switches con excelente relación precio/funciones; curva de aprendizaje mayor.
- **Aruba Instant On:** simple, buena garantía; ideal para presupuesto medio.
- **Cisco Business:** familiaridad Cisco, pero menor ecosistema que Catalyst.
- **Equipo enterprise usado** (Cisco 2960X, Aruba 2920): puede servir, pero evalúa ruido, consumo, firmware, garantía y soporte; no lo compres sin repuestos.

Evita marcas sin firmware, sin documentación, sin garantía local o con administración solo por app cloud obligatoria.

---

## 🛠️ Proyecto desde cero en 8 fases

El detalle está en [Proyecto de red desde cero](/learning-sys-admin-guides-web/networks/06-sites/02-proyecto-de-red-desde-cero/). Para esta escuela, el orden es:

1. **Relevamiento:** planos, ambientes, tomas, distancias, ISP y energía.
2. **Requisitos:** usuarios, dispositivos, Wi-Fi, seguridad, disponibilidad y presupuesto.
3. **Diseño lógico:** VLANs, direccionamiento, DHCP, DNS, reglas.
4. **Diseño físico:** rack, switches, APs, recorridos, cableado, UPS.
5. **Compras:** BOM, repuestos, garantías, licencias.
6. **Obra:** cañerías, tiradas, terminaciones, patch panel, etiquetado.
7. **Configuración:** firewall, switches, APs, VLANs, pruebas.
8. **Entrega:** documentación, credenciales, backups, capacitación y soporte.

### Cronograma realista para una escuela

- **Semana 1–2:** relevamiento y diseño.
- **Semana 3:** compras y coordinación con el ISP.
- **Vacaciones o fin de semana largo:** obra de cableado.
- **Semana 4–5:** configuración y pruebas.
- **Semana 6:** capacitación y entrega.

La obra no se hace con alumnos en el edificio. Coordina con dirección, mantenimiento y el ISP.

---

## ✅ Verificación y aceptación

Antes de decir “está terminado”:

- Cada ambiente tiene al menos una toma certificada y etiquetada.
- Todos los APs tienen PoE y management.
- Los alumnos no llegan a dirección, preceptoría ni management.
- Invitados solo salen a internet; no ven la LAN.
- DHCP entrega IP correcta por VLAN; no hay dos DHCP.
- El firewall es el único NAT.
- El Wi-Fi cubre aulas, pasillos y patio; el roaming funciona.
- El backbone entre plantas no supera 90 m de cobre o es fibra.
- UPS mantiene firewall, core y switches; probaste el apagado.
- Configuraciones respaldadas y credenciales en un gestor seguro.
- Hay un plano, un port map y un runbook de incidentes.

---

## 🧯 Errores frecuentes

1. **Doble NAT:** módem + router + otro router; VPN y port forwarding dejan de funcionar.
2. **Coaxil ramificado:** splitters que degradan DOCSIS y causan cortes.
3. **Cadena de switches:** un switch de 8 puertos colgado de otro, sin STP ni VLAN.
4. **VLAN 1 para todo:** sin separación de alumnos, invitados y administración.
5. **Wi-Fi por intuición:** un AP por aula o uno solo para todo el edificio; muros y interferencia.
6. **Sin UPS:** un corte de luz reinicia todo y pierde configuración no guardada.
7. **Sin etiquetas:** el próximo que administre no sabe qué cable va a dónde.
8. **Management expuesto:** switches y APs accesibles desde la red de alumnos.
9. **Cable CCA o exterior interior:** falla a los pocos meses.
10. **Comprar antes de medir:** switches de más, APs de menos, rack que no entra.

---

## 🎓 Decisión: parche, recomendado o premium

| Situación | Decisión |
|---|---|
| No hay presupuesto ni aprobación | Parche temporal documentado, con fecha de revisión |
| Hay 12 espacios y se quiere estabilidad | **Nivel 2 recomendado**: firewall + 2 switches PoE + 8–10 APs + Cat6 |
| Hay edificio nuevo, licitación o crecimiento | Nivel 3: fibra, enterprise, 802.1X, UPS y monitoreo |
| Solo se necesita internet en dirección | Router del ISP + un AP; no construir una LAN para 12 espacios |
| 30% sin internet instalado | 4G/5G o Starlink temporal; no compartir vecinos sin acuerdo; planificar ISP definitivo |

La mejor inversión para una escuela no es el equipo más caro: es **cableado bien hecho, energía protegida, Wi-Fi suficiente y alguien capacitado para administrarlo**.

---

## 🔗 Referencias internas

- [Redes: empieza aquí](/learning-sys-admin-guides-web/networks/00-start-here/)
- [Proyecto de red desde cero](/learning-sys-admin-guides-web/networks/06-sites/02-proyecto-de-red-desde-cero/)
- [Cableado y medios](/learning-sys-admin-guides-web/networks/09-reference/02-cableado-y-medios/)
- [VLAN 802.1Q](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/)
- [Rosetta de marcas](/learning-sys-admin-guides-web/networks/09-reference/01-brand-rosetta/)
- [Segmentación de red](/learning-sys-admin-guides-web/guides/network_segmentation/)
- [Diagnóstico de cables](/learning-sys-admin-guides-web/guides/cable_diagnostics/)
