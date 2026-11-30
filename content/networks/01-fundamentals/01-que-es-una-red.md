---
title: "🧩 Qué es una red — de un cable a un paquete"
level: "Básico"
section: "networks"
meta:
  - label: "Estándar"
    value: "Modelos OSI y TCP/IP; IEEE 802 e IETF"
  - label: "Prerrequisitos"
    value: "Ninguno"
  - label: "Vocabulario"
    value: "Cada sigla se define al usarla"
  - label: "Ver también"
    links:
      - id: "networks/01-fundamentals/02-ethernet-y-medios"
        label: "Siguiente: Ethernet y medios"
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
---

# 🧩 Qué es una red — de un cable a un paquete

---

## 🎯 El problema: “no hay internet” no es un diagnóstico

Cuando alguien dice “no hay internet”, puede significar cosas muy distintas:

- el equipo no tiene cable o WiFi;
- tiene cable, pero no dirección IP;
- tiene IP, pero no puede salir de su red;
- puede hacer `ping` a una IP, pero no resolver nombres;
- todo funciona, pero lento;
- solo falla una aplicación.

Una red es una cadena de capas. Si no se separa **dónde se rompe**, se termina cambiando el router cuando el problema era un cable, o reiniciando todo cuando el problema era DNS.

---

## 📖 Vocabulario mínimo de esta página

| Término | Qué significa |
|---|---|
| **Red** | Conjunto de dispositivos que pueden intercambiar datos por un medio común. |
| **Nodo / host** | Cualquier dispositivo conectado: PC, servidor, cámara, impresora, AP. |
| **NIC** | *Network Interface Card*: tarjeta o interfaz de red de un equipo. |
| **MAC** | *Media Access Control*: dirección física de 48 bits de una interfaz. |
| **IP** | *Internet Protocol*: dirección lógica que permite enrutar entre redes. |
| **Paquete** | Unidad de datos de la capa de red (IP). |
| **Trama** | Unidad de datos de la capa de enlace (Ethernet, WiFi). |
| **Segmento** | Unidad de datos de TCP; **datagrama** es la de UDP. |
| **PDU** | *Protocol Data Unit*: nombre genérico de la unidad de cada capa. |
| **Protocolo** | Reglas acordadas para que dos sistemas se entiendan. |
| **LAN** | *Local Area Network*: red local, por ejemplo una escuela. |
| **WAN** | *Wide Area Network*: red amplia; normalmente el enlace del ISP. |
| **ISP** | *Internet Service Provider*: proveedor de internet. |
| **Switch** | Dispositivo que conecta equipos dentro de una LAN y reenvía tramas. |
| **Router** | Dispositivo que conecta redes distintas y decide por dónde enviar paquetes. |
| **AP** | *Access Point*: punto de acceso WiFi; conecta clientes inalámbricos a la LAN. |
| **Firewall** | Filtro de tráfico que permite o bloquea conexiones según reglas. |
| **Cliente / servidor** | Quien pide un servicio / quien lo ofrece. |
| **Topología** | Forma en que se conectan los nodos: estrella, bus, anillo, malla. |
| **Ancho de banda** | Capacidad máxima teórica de un enlace, en bits por segundo. |
| **Latencia** | Tiempo que tarda un dato en ir y volver, en milisegundos. |
| **Jitter** | Variación de la latencia; afecta voz y video. |
| **Pérdida** | Porcentaje de paquetes que no llegan. |
| **PPS** | *Packets Per Second*: paquetes por segundo; importa más que los bits en tráfico pequeño. |
| **Full duplex** | Enviar y recibir al mismo tiempo. |
| **Half duplex** | Enviar o recibir, pero no ambas cosas a la vez. |
| **Unicast** | Un emisor, un destinatario. |
| **Broadcast** | Un emisor, todos los equipos del dominio de broadcast. |
| **Multicast** | Un emisor, un grupo de destinatarios suscritos. |
| **Encapsulación** | Cada capa envuelve los datos de la capa superior con su propia cabecera. |
| **OSI** | *Open Systems Interconnection*: modelo de referencia de 7 capas. |
| **TCP/IP** | Modelo práctico de 4 capas usado en internet. |
| **IEEE** | *Institute of Electrical and Electronics Engineers*: organismo que estandariza Ethernet y WiFi. |
| **IETF** | *Internet Engineering Task Force*: organismo que publica los RFC de internet. |
| **RFC** | *Request for Comments*: documento técnico de un estándar de internet. |
| **IANA** | *Internet Assigned Numbers Authority*: coordina puertos, protocolos y direcciones. |
| **ICANN** | *Internet Corporation for Assigned Names and Numbers*: coordina nombres y direcciones a nivel global. |
| **Puerto** | Número que identifica un servicio dentro de un host (por ejemplo, 443 para HTTPS). |
| **Socket** | Combinación de dirección IP + puerto + protocolo. |
| **NAT** | *Network Address Translation*: traduce direcciones privadas a públicas. |
| **DHCP** | *Dynamic Host Configuration Protocol*: entrega IP, máscara, gateway y DNS automáticamente. |
| **DNS** | *Domain Name System*: traduce nombres a direcciones IP. |
| **ARP** | *Address Resolution Protocol*: obtiene la MAC correspondiente a una IP en la LAN. |

No hace falta memorizar la tabla ahora. Vuelve a ella cuando aparezca un término.

---

## 🧠 Concepto y analogía: la carta y los sobres

Imagina que envías una carta:

- el **contenido** es la aplicación (un mensaje, una foto, una consulta web);
- el **sobre** lleva la dirección de destino y de origen;
- el **cartero** decide por qué calles llevarla;
- la **oficina de correos** la entrega en el barrio correcto.

En una red pasa algo parecido, pero con varios sobres dentro de otros:

```text
Aplicación:      "quiero ver esta página"
      │
Transporte:      TCP/UDP agrega puertos y control
      │
Red:             IP agrega direcciones lógicas
      │
Enlace:          Ethernet/WiFi agrega direcciones MAC
      │
Física:          bits, voltaje, luz o radio
```

La analogía sirve para entender la **encapsulación**. Deja de servir cuando el “sobre” se pierde, se duplica, llega fuera de orden o el cartero tiene que fragmentarlo. Para eso están los protocolos.

### MAC e IP no son lo mismo

- **MAC**: dirección física de la interfaz, grabada o asignada al fabricante. Se usa **dentro de la LAN**.
- **IP**: dirección lógica, asignada por DHCP o manual. Se usa **entre redes**.

Un equipo puede cambiar de IP sin cambiar de MAC. Una MAC puede aparecer en otra red si se mueve la placa, pero no se enruta por internet como una IP.

### Ancho de banda no es velocidad

Una autopista de 8 carriles tiene mucha capacidad, pero si hay un peaje lento, el viaje sigue siendo lento. El **ancho de banda** es la capacidad; la **latencia** es el tiempo; el **jitter** es la variación; la **pérdida** es cuántos paquetes no llegan.

Por eso un enlace de 1 Gbps puede sentirse peor que uno de 100 Mbps si tiene pérdida o latencia alta.

---

## 🧩 Modelos y flujo

### OSI vs TCP/IP

| OSI (7 capas) | TCP/IP (4 capas) | Qué maneja | Ejemplo |
|---|---|---|---|
| 7 Aplicación | Aplicación | Servicios y datos | HTTP, DNS, SSH |
| 6 Presentación | Aplicación | Formato, cifrado | TLS, UTF-8 |
| 5 Sesión | Aplicación | Diálogo | Sesiones |
| 4 Transporte | Transporte | Puertos, entrega | TCP, UDP |
| 3 Red | Internet | Direcciones y rutas | IP, ICMP |
| 2 Enlace | Acceso a red | MAC y tramas | Ethernet, WiFi |
| 1 Física | Acceso a red | Bits y medio | Cable, radio, fibra |

OSI es un modelo de referencia; TCP/IP es el que se implementa. En diagnóstico se usan ambos: “capa 1” para cable, “capa 2” para MAC/VLAN, “capa 3” para IP/ruta, “capa 4” para puerto, “capa 7” para aplicación.

### El viaje de un paquete

1. La aplicación genera datos.
2. TCP o UDP los divide y agrega puertos.
3. IP agrega direcciones de origen y destino.
4. Ethernet/WiFi agrega MAC y una comprobación de errores.
5. El medio transporta bits.
6. Cada dispositivo de la ruta desencapsula hasta la capa que necesita y vuelve a encapsular.

Un **switch** decide por MAC dentro de la LAN. Un **router** decide por IP entre redes. Un **firewall** mira IP, puertos, estado y, a veces, aplicación.

### Dominios de colisión y broadcast

- **Dominio de colisión:** segmento donde dos equipos pueden chocar al transmitir. Un switch moderno crea un dominio por puerto; un hub compartía uno.
- **Dominio de broadcast:** conjunto de equipos que reciben un broadcast. Un switch lo extiende; un router lo corta; una VLAN lo divide.

Esta distinción explica por qué un switch no “arregla” una red saturada de broadcasts y por qué una VLAN mejora el aislamiento.

### Topologías

| Topología | Ventaja | Problema |
|---|---|---|
| Estrella | Fácil de diagnosticar y crecer | Depende del switch central |
| Bus | Barata en su momento | Colisiones y fallas difíciles |
| Anillo | Redundancia con protocolos | Bucles si se configura mal |
| Malla | Tolerancia a fallas | Costo y complejidad |

En una escuela o empresa se usa **estrella jerárquica**: acceso → distribución → core. No una cadena de switches de escritorio.

---

## 📋 Diagnóstico por capas

| Síntoma | Primera capa a revisar | Verificación |
|---|---|---|
| No hay link | Física (1) | LED, cable, puerto, PoE |
| Link, pero no hay IP | Enlace/red (2–3) | `ip addr`, DHCP, VLAN |
| IP, pero no hay gateway | Red (3) | `ping` al gateway, ruta |
| Gateway responde, no resuelve nombres | Aplicación (7) | `dig`, DNS configurado |
| Resuelve, pero no carga | Transporte/aplicación (4–7) | Puerto, firewall, proxy, TLS |
| Todo lento | Capacidad/calidad | Latencia, pérdida, errores, saturación |

La regla es **no saltar capas**: si no hay link, no tiene sentido revisar DNS.

---

## 🛠️ Dónde aparece en las marcas

| Concepto | Cisco | MikroTik | Aruba | UniFi / Omada | Linux |
|---|---|---|---|---|---|
| Interfaz física | `interface` | `interface` | `interface` | Puertos/UI | `ip link` |
| Dirección IP | `ip address` | `ip address` | `ip address` | Red/UI | `ip addr` |
| Tabla MAC | `show mac address-table` | `bridge host` | `show mac-address-table` | Clientes/UI | `bridge fdb` |
| Ruta | `ip route` | `/ip route` | `ip route` | Red/UI | `ip route` |
| NAT | `ip nat` | `/ip firewall nat` | NAT/UI | Gateway/UI | `nft` |

Los comandos exactos y la persistencia se desarrollan en los perfiles de marca. Aquí importa el **concepto**: todos administran las mismas ideas con nombres distintos.

---

## ✅ Verificación

Antes de decir “la red funciona”, comprueba:

1. link físico en ambos extremos;
2. IP, máscara y gateway correctos;
3. `ping` al gateway;
4. resolución DNS;
5. `ping` a una IP externa;
6. acceso al servicio concreto (HTTP, SSH, impresora);
7. latencia y pérdida bajo carga.

No alcanza con que “abrió Google”. Un administrador verifica la cadena completa.

---

## ⚠️ Qué no hacer

- **No reinicies todo** antes de identificar la capa que falla.
- **No cambies IP, DNS y cable al mismo tiempo**: no sabrás qué funcionó.
- **No midas solo con un test de velocidad**; mide latencia y pérdida.
- **No confundas MAC con IP** al buscar duplicados o filtros.
- **No uses “internet” como sinónimo de LAN**.
- **No memorices comandos sin entender la PDU** que estás mirando.

---

## 🔗 Referencias internas

- [Ethernet y medios](/learning-sys-admin-guides-web/networks/01-fundamentals/02-ethernet-y-medios/)
- [IP, máscaras y servicios](/learning-sys-admin-guides-web/networks/01-fundamentals/03-ip-y-servicios/)
- [WiFi](/learning-sys-admin-guides-web/networks/01-fundamentals/04-wifi/)
- [Glosario de redes](/learning-sys-admin-guides-web/networks/01-fundamentals/07-glosario/)
- [Rosetta de marcas](/learning-sys-admin-guides-web/networks/09-reference/01-brand-rosetta/)
