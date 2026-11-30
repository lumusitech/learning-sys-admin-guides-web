---
title: "🧩 Ethernet y medios — tramas, cables y PoE"
level: "Básico"
section: "networks"
meta:
  - label: "Estándar"
    value: "IEEE 802.3 (Ethernet), 802.3af/at/bt (PoE), 802.1Q (VLAN)"
  - label: "Prerrequisitos"
    value: "Qué es una red"
  - label: "Práctica"
    value: "Cable, switch y AP; sin emulación de marca"
  - label: "Ver también"
    links:
      - id: "networks/01-fundamentals/01-que-es-una-red"
        label: "Anterior: qué es una red"
      - id: "networks/02-switching/01-vlans"
        label: "VLAN 802.1Q"
      - id: "networks/09-reference/02-cableado-y-medios"
        label: "Referencia de cableado"
---

# 🧩 Ethernet y medios — tramas, cables y PoE

---

## 🎯 El problema: “el cable está conectado, pero no funciona”

Un LED encendido no garantiza que el enlace sea bueno. Puede haber:

- cable con un par roto o mal crimpado;
- velocidad negociada a 100 Mbps en un enlace de 1 Gbps;
- dúplex incorrecto y colisiones;
- un bucle de switching;
- un puerto PoE que no entrega la potencia que el AP necesita;
- un cable CCA que falla con el tiempo o con PoE.

Ethernet define cómo se transmiten tramas por un medio. Entender la trama y el medio evita diagnosticar “a ciegas”.

---

## 📖 Vocabulario de esta página

| Término | Qué significa |
|---|---|
| **Ethernet** | Familia de estándares IEEE 802.3 para redes cableadas. |
| **Trama** | Unidad de datos de capa 2; incluye MAC de destino y origen. |
| **MAC** | Dirección física de 48 bits de una interfaz. |
| **FCS** | *Frame Check Sequence*: campo de control de errores al final de la trama. |
| **MTU** | *Maximum Transmission Unit*: tamaño máximo de carga IP que cabe en una trama; típico 1500 bytes. |
| **UTP** | *Unshielded Twisted Pair*: par trenzado sin blindaje. |
| **STP / FTP** | Par trenzado con blindaje global / con blindaje por pares. |
| **Cat5e / Cat6 / Cat6a** | Categorías de cable de cobre según capacidad y frecuencia. |
| **RJ45** | Conector de 8 contactos usado en Ethernet de cobre. |
| **T568A / T568B** | Normas de orden de colores para terminaciones. |
| **MDI / MDIX** | Interfaz de equipo terminal / interfaz de switch; auto-MDIX corrige el cable. |
| **Autonegociación** | Acuerdo automático de velocidad y dúplex entre dos puertos. |
| **Dúplex** | Capacidad de transmitir y recibir a la vez (full) o no (half). |
| **PoE** | *Power over Ethernet*: energía por el mismo cable de datos. |
| **PSE / PD** | *Power Sourcing Equipment* (switch/inyector) / *Powered Device* (AP, cámara). |
| **802.3af / at / bt** | Estándares PoE de hasta 15,4 W / 30 W / 90 W por puerto. |
| **Fibra óptica** | Medio que transporta luz; inmune a interferencia electromagnética. |
| **SFP** | *Small Form-factor Pluggable*: módulo transceptor intercambiable. |
| **OM / OS** | Categorías de fibra multimodo (OM3/OM4) y monomodo (OS2). |
| **VLAN** | *Virtual LAN*: división lógica de una LAN en dominios de broadcast. |
| **Access / trunk** | Puerto de acceso a una VLAN / puerto que transporta varias VLAN. |
| **PVID** | *Port VLAN ID*: VLAN nativa o sin etiqueta de un puerto. |
| **STP / RSTP** | *Spanning Tree Protocol* / *Rapid STP*: evita bucles de capa 2. |
| **LACP** | *Link Aggregation Control Protocol*: agrupa enlaces en un canal lógico. |
| **Bucle** | Camino cerrado que hace que una trama se repita sin fin. |
| **CRC** | *Cyclic Redundancy Check*: verificación de integridad; un error CRC indica trama corrupta. |
| **Runt / giant** | Trama demasiado corta / demasiado larga. |

---

## 🧠 Concepto y analogía: la trama es un sobre con remitente y destinatario

Una trama Ethernet es como un sobre:

```text
┌────────────┬────────────┬──────────┬───────────────┬─────┐
│ MAC destino│ MAC origen │ Tipo/Long│ Datos (IP)    │ FCS │
└────────────┴────────────┴──────────┴───────────────┴─────┘
```

- **MAC destino**: a quién va dirigida.
- **MAC origen**: quién la envía.
- **Tipo/Longitud**: qué protocolo va dentro (por ejemplo, IPv4).
- **Datos**: la carga útil, normalmente un paquete IP.
- **FCS**: suma de verificación; si no coincide, se descarta.

El switch aprende qué MAC está en qué puerto y reenvía solo al puerto correcto. Si no la conoce, la inunda por todos los puertos menos el de origen (unknown unicast flooding). Si es broadcast, la inunda por todo el dominio de broadcast.

La analogía del sobre deja de servir cuando hay **VLAN, trunk o agregación**: ahí el sobre lleva etiquetas y el switch decide por más de una tabla.

---

## 🧩 Estándar, trama y cable

### Trama Ethernet

| Campo | Tamaño típico | Para qué |
|---|---:|---|
| Preámbulo + SFD | 8 bytes | Sincronización del receptor |
| MAC destino | 6 bytes | Destino |
| MAC origen | 6 bytes | Origen |
| EtherType / Longitud | 2 bytes | Protocolo o longitud |
| Datos | 46–1500 bytes | Carga IP |
| FCS | 4 bytes | Detección de errores |

- Trama mínima: **64 bytes**; máxima estándar: **1518 bytes** (sin VLAN).
- Una etiqueta VLAN 802.1Q agrega **4 bytes**; el máximo pasa a 1522.
- **MTU** habitual: 1500 bytes de carga IP. Jumbo frames (9000) solo si toda la ruta lo soporta.

### Cables de cobre

| Categoría | Ancho de banda | Uso típico |
|---|---:|---|
| Cat5e | 100 MHz | 1 GbE hasta 100 m |
| Cat6 | 250 MHz | 1 GbE hasta 100 m; 10 GbE hasta 55 m |
| Cat6a | 500 MHz | 10 GbE hasta 100 m |
| Cat7/8 | 600/2000 MHz | Instalaciones específicas; no son mágicas |

Reglas:

- **Cobre sólido** para cableado permanente; **stranded** solo para patch cords.
- **90 m** de cable permanente + 10 m de patch = 100 m máximo.
- Evita **CCA** (aluminio con baño de cobre): no cumple PoE ni dura.
- Respeta separación de eléctrico y cruza a 90°.
- Certifica cada enlace; “link up” no es certificación.

### Fibra

- **Monomodo OS2**: larga distancia, láser; más cara.
- **Multimodo OM3/OM4**: distancias medias, LED/VCSEL; común en edificios y data center.
- Conectores **LC/SC**; el transceptor debe coincidir con el tipo de fibra.
- La fibra elimina problemas de tierra y rayos entre edificios.

### PoE

| Estándar | Potencia en el puerto | Uso |
|---|---:|---|
| 802.3af (PoE) | 15,4 W | APs, cámaras, teléfonos |
| 802.3at (PoE+) | 30 W | APs WiFi 6, cámaras PTZ |
| 802.3bt (PoE++) | 60/90 W | APs de alta potencia, paneles |

- El **PSE** (switch o inyector) entrega; el **PD** (AP/cámara) consume.
- No todos los APs son PoE; verifica el estándar y el consumo.
- Un switch PoE tiene un **presupuesto total**; no es la suma infinita de todos los puertos.
- PoE pasivo (24 V) no es 802.3af/at; no se mezcla.

---

## 📋 Diagnóstico de capa 1 y 2

| Síntoma | Causa probable | Verificación |
|---|---|---|
| Sin link | Cable, puerto, PoE | LED, tester, otro puerto |
| Link a 100 Mbps | Cable de 2 pares, daño, autonegociación | `ethtool`, tester, cambiar cable |
| Errores CRC | Cable, conector, interferencia | Contadores del puerto, tester |
| Colisiones | Dúplex half, hub, bucle | `ethtool`, contadores, STP |
| Tormenta de broadcast | Bucle de capa 2 | STP, topología, captura |
| PoE no enciende | Estándar incorrecto, presupuesto, cable | `show power inline`, medición |
| Intermitencia | Conector flojo, CCA, humedad | Certificación, reterminación |

---

## 🛠️ Dónde aparece en las marcas

| Concepto | Cisco | MikroTik | Aruba | UniFi / Omada | Linux |
|---|---|---|---|---|---|
| Estado del puerto | `show interfaces` | `interface print` | `show interface` | Puertos/UI | `ip -s link` |
| Velocidad/dúplex | `show interfaces` | `ethernet print` | `show interface` | Puertos/UI | `ethtool` |
| Tabla MAC | `show mac address-table` | `bridge host` | `show mac-address-table` | Clientes/UI | `bridge fdb` |
| PoE | `show power inline` | `poe` | `show power-over-ethernet` | Puertos/UI | `ethtool --show-pse` |
| VLAN access/trunk | `switchport` | `bridge vlan` | `vlan` | Red/UI | `bridge vlan` |
| STP | `spanning-tree` | `bridge` | `spanning-tree` | UI | `bridge stp` |

La sintaxis exacta y la persistencia se ven en los perfiles de marca.

---

## ✅ Verificación

1. Link y velocidad negociada en ambos extremos.
2. Sin errores CRC, runts, giants ni colisiones.
3. PoE entregando la clase correcta y el AP encendido.
4. VLAN y PVID correctos (ver guía de VLAN).
5. Prueba de throughput y latencia, no solo `ping`.
6. Certificación del cable en installations permanentes.

---

## ⚠️ Qué no hacer

- **No uses CCA** para PoE ni cableado permanente.
- **No crimpes cable sólido** directo; usa keystone/patch panel.
- **No hagas cadena de switches de escritorio** sin STP ni documentación.
- **No desactives STP** para “evitar bloqueos”; el bloqueo es una protección.
- **No mezcles PoE pasivo con 802.3af/at** sin verificar.
- **No midas la red solo con un test de velocidad**.

---

## 🔗 Referencias internas

- [Qué es una red](/learning-sys-admin-guides-web/networks/01-fundamentals/01-que-es-una-red/)
- [IP y servicios](/learning-sys-admin-guides-web/networks/01-fundamentals/03-ip-y-servicios/)
- [VLAN 802.1Q](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/)
- [Cableado y medios](/learning-sys-admin-guides-web/networks/09-reference/02-cableado-y-medios/)
