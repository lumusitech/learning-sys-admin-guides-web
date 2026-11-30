---
title: "🧩 WiFi — radio, canales, SSID y seguridad"
level: "Básico"
section: "networks"
meta:
  - label: "Estándar"
    value: "IEEE 802.11 (WiFi), WPA2/WPA3, 802.1X"
  - label: "Prerrequisitos"
    value: "Qué es una red; Ethernet y medios"
  - label: "Práctica"
    value: "AP real, controlador UniFi/Omada o laboratorio oficial"
  - label: "Ver también"
    links:
      - id: "networks/01-fundamentals/02-ethernet-y-medios"
        label: "Ethernet, PoE y cableado"
      - id: "networks/01-fundamentals/05-routing-y-firewall"
        label: "Routing y firewall"
---

# 🧩 WiFi — radio, canales, SSID y seguridad

---

## 🎯 El problema: “tiene WiFi, pero no funciona”

WiFi no es “Ethernet sin cables”. Es un medio compartido, regulado y afectado por el entorno:

- el cliente ve muchas barras, pero hay interferencia;
- un aula tiene señal y la de al lado no, por el hormigón;
- muchos APs se pisan y todo va lento;
- el usuario se mueve y la conexión se corta porque no hay roaming;
- la red de invitados no está aislada de la administrativa;
- el AP no tiene PoE y no hay toma donde va montado.

La clave es separar **cobertura**, **capacidad**, **interferencia** y **seguridad**.

---

## 📖 Vocabulario de esta página

| Término | Qué significa |
|---|---|
| **RF** | *Radiofrecuencia*: ondas electromagnéticas usadas para transmitir. |
| **Hz** | Hertz: ciclos por segundo; 2,4 GHz = 2.400 millones de ciclos. |
| **dBm** | Potencia de señal en decibelios referida a 1 mW; más cerca de 0 es más fuerte. |
| **SNR** | *Signal-to-Noise Ratio*: relación señal/ruido; más alta es mejor. |
| **802.11** | Familia de estándares IEEE para WiFi. |
| **AP** | *Access Point*: punto de acceso que da servicio WiFi. |
| **SSID** | *Service Set Identifier*: nombre visible de la red WiFi. |
| **BSSID** | Identificador de una radio/AP concreto; suele ser la MAC. |
| **ESS** | *Extended Service Set*: varios APs con el mismo SSID. |
| **WLC** | *Wireless LAN Controller*: controlador central de APs. |
| **Roaming** | Paso de un cliente de un AP a otro sin perder la sesión. |
| **802.11k / r / v** | Ayudas de roaming: vecinos, transición rápida y avisos de red. |
| **WPA2 / WPA3** | Protocolos de seguridad WiFi; WPA3 es el más reciente. |
| **PSK** | *Pre-Shared Key*: clave compartida; modo “personal”. |
| **802.1X / EAP** | Autenticación por identidad contra un servidor; modo “enterprise”. |
| **RADIUS** | Servidor de autenticación, autorización y accounting. |
| **Aislamiento de clientes** | Impide que clientes del mismo SSID se hablen entre sí. |
| **Portal cautivo** | Página de aceptación/login antes de navegar. |
| **DFS** | *Dynamic Frequency Selection*: canales 5 GHz que deben detectar radar. |
| **MIMO** | Múltiples antenas para transmitir/recibir en paralelo. |
| **OFDMA** | Acceso por subportadoras; mejora eficiencia en WiFi 6. |
| **Site survey** | Medición de cobertura, interferencia y capacidad en el lugar. |
| **PoE** | Energía por Ethernet para alimentar el AP. |
| **WPS** | *WiFi Protected Setup*: botón/PIN de alta rápida; no recomendado. |
| **PMF** | *Protected Management Frames*: protección de tramas de gestión. |

---

## 🧠 Concepto y analogía: una sala llena de conversaciones

WiFi es como una sala donde todos hablan por radio:

- el **canal** es la frecuencia donde se habla;
- el **ancho de canal** es cuánto espacio ocupa cada conversación;
- la **potencia** es cuánto grita el AP;
- el **ruido** son otras redes, microondas, Bluetooth, paredes;
- el **cliente** también grita; no alcanza con que el AP lo escuche si el cliente no puede responder.

La analogía falla porque la radio no es simétrica: un AP potente puede “llegar” al celular, pero el celular no tiene potencia para volver. Por eso se diseña con **potencia equilibrada**, no máxima.

---

## 🧩 Bandas, canales y capacidad

| Banda | Ventaja | Problema |
|---|---|---|
| 2,4 GHz | Mayor alcance, penetra mejor | Pocos canales, mucha interferencia |
| 5 GHz | Más canales y velocidad | Menor alcance, más paredes |
| 6 GHz | Más espectro (WiFi 6E/7) | Requiere clientes compatibles |

### Canales 2,4 GHz

- Solo **1, 6 y 11** se consideran no solapados en 20 MHz.
- Usar 40 MHz en 2,4 GHz empeora la interferencia.
- Un AP por aula en 2,4 GHz puede ser contraproducente.

### Canales 5 GHz

- Muchos canales; algunos son **DFS** y deben detectar radar.
- 20/40/80 MHz; más ancho no siempre es mejor en alta densidad.
- Potencia media/baja y canales distintos entre APs vecinos.

### Cobertura vs capacidad

- **Cobertura**: que el cliente vea señal suficiente.
- **Capacidad**: que muchos clientes puedan usarla a la vez.
- Un AP con 40 clientes puede tener “5 barras” y no dar abasto.
- Para aulas llenas, importa la densidad de APs y la banda; no solo la potencia.

---

## 🧩 Seguridad

| Modo | Qué usa | Cuándo |
|---|---|---|
| Abierto | Sin cifrado | Nunca en producción |
| WEP | Clave estática obsoleta | No usar |
| WPA2-PSK | Clave compartida | Casa, PYME, invitados |
| WPA3-PSK | SAE, mejor protección | Equipos compatibles |
| WPA2/WPA3 Enterprise | 802.1X + RADIUS | Empresa, campus |
| Portal cautivo | Página de aceptación | Invitados, con aislamiento |

Reglas:

- WPA2/WPA3 con clave larga; no WEP, no WPS.
- Red de invitados **aislada** de la LAN y con límite de ancho de banda.
- `SSID` oculto no es seguridad; solo complica el soporte.
- Desactiva administración remota del AP y cambia credenciales por defecto.
- Actualiza firmware; el AP es un dispositivo de red expuesto.

---

## 🧩 Roaming y controlador

- Un cliente decide cuándo cambiar de AP; no siempre lo hace en el mejor momento.
- **802.11k** ayuda a conocer vecinos; **802.11r** acelera la transición; **802.11v** permite sugerir un AP.
- Sin roaming asistido, una videollamada puede cortarse al caminar.
- En redes con varios APs, un **controlador** (UniFi, Omada, Aruba, Cisco) simplifica SSID, canales, firmware y estadísticas.
- En modo autónomo, cada AP se configura por separado; más riesgo de deriva.

---

## 📋 Diagnóstico WiFi

| Síntoma | Causa probable | Verificación |
|---|---|---|
| Muchas barras, poca velocidad | Interferencia/capacidad | Analizador, canal, clientes |
| Zona muerta | Potencia/material/posición | Site survey, mapa |
| Cortes al moverse | Roaming | Logs, 802.11k/r/v |
| Solo 2,4 GHz | Cliente o AP | Banda del cliente |
| Invitados ven la LAN | Sin aislamiento/VLAN | Prueba desde invitado |
| Autenticación falla | PSK/802.1X/RADIUS | Logs del AP/controlador |
| AP no enciende | PoE | Switch/inyector, clase PoE |

Herramientas: analizador WiFi del portátil, aplicación móvil, `iw` en Linux, controlador, y una prueba de throughput real.

---

## 🛠️ Dónde aparece en las marcas

| Concepto | Cisco | MikroTik | Aruba | UniFi | Omada | OpenWrt |
|---|---|---|---|---|---|---|
| SSID | WLAN | `/interface wireless` | SSID profile | WiFi/UI | SSID/UI | `wifi` |
| Seguridad | WPA profile | `security-profile` | AAA profile | Settings/UI | Settings/UI | `wifi-iface` |
| Canal | `channel` | `channel` | ARM/UI | Radio/UI | Radio/UI | `channel` |
| Controlador | WLC/Catalyst | CAPsMAN | Aruba Central/VC | UniFi Network | Omada Controller | — |
| Invitados | Guest WLAN | `guest`/VLAN | Role/VLAN | Guest/UI | Guest/UI | red aislada |

La configuración exacta se desarrolla en los perfiles de marca; aquí importa el **modelo**.

---

## ✅ Verificación

1. Señal y SNR en los puntos críticos, no solo al lado del AP.
2. Canales sin solapamiento y potencia equilibrada.
3. Throughput y latencia con varios clientes.
4. Roaming durante una llamada o transferencia.
5. Invitados aislados y con límite.
6. PoE y UPS funcionando.

---

## ⚠️ Qué no hacer

- **No uses WEP, WPS ni SSID abierto** en producción.
- **No pongas todos los APs al máximo de potencia**; se pisan.
- **No uses solo 2,4 GHz** si los clientes soportan 5 GHz.
- **No ocultes el SSID** como medida de seguridad.
- **No prometas segmentación** solo por tener dos SSID.
- **No instales APs sin medir** el hormigón y la interferencia.

---

## 🔗 Referencias internas

- [Ethernet y medios](/learning-sys-admin-guides-web/networks/01-fundamentals/02-ethernet-y-medios/)
- [IP y servicios](/learning-sys-admin-guides-web/networks/01-fundamentals/03-ip-y-servicios/)
- [Routing y firewall](/learning-sys-admin-guides-web/networks/01-fundamentals/05-routing-y-firewall/)
- [Glosario](/learning-sys-admin-guides-web/networks/01-fundamentals/07-glosario/)
