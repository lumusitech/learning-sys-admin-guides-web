---
title: "🧩 Routing y firewall — cómo viajan los paquetes y qué se permite"
level: "Intermedio"
section: "networks"
meta:
  - label: "Estándar"
    value: "IP, OSPF, VRRP, NAT, stateful firewall, IPsec"
  - label: "Prerrequisitos"
    value: "IP, máscaras y servicios"
  - label: "Práctica"
    value: "Linux/FRR, pfSense, OpenWrt; marcas en perfiles"
  - label: "Ver también"
    links:
      - id: "networks/01-fundamentals/03-ip-y-servicios"
        label: "IP y servicios"
      - id: "networks/02-switching/01-vlans"
        label: "VLAN 802.1Q"
---

# 🧩 Routing y firewall — cómo viajan los paquetes y qué se permite

---

## 🎯 El problema: “las VLAN no se hablan” o “abre internet, pero no el servidor”

Un switch conecta equipos dentro de una red. Un router decide entre redes. Un firewall decide **si** ese tráfico puede pasar. Confundir estas tres funciones produce:

- VLANs creadas que no tienen gateway;
- rutas que existen, pero el firewall las bloquea;
- NAT que traduce, pero no hay regla de retorno;
- un servidor publicado que solo funciona desde afuera y no desde la LAN (hairpin);
- dos routers haciendo NAT y una red imposible de diagnosticar.

---

## 📖 Vocabulario de esta página

| Término | Qué significa |
|---|---|
| **Router** | Dispositivo que conecta redes y decide por IP. |
| **L3 switch** | Switch con funciones de routing; enruta VLANs. |
| **SVI** | Interfaz virtual de una VLAN en un switch L3. |
| **Tabla de rutas** | Lista de redes destino, next-hop, interfaz y métrica. |
| **Ruta conectada** | Red directamente conectada a una interfaz. |
| **Ruta estática** | Ruta configurada manualmente. |
| **Ruta por defecto** | `0.0.0.0/0`: “si no sé, manda por esa ruta”. |
| **Longest prefix match** | Gana la ruta más específica, no la primera. |
| **Métrica** | Costo para elegir entre rutas equivalentes. |
| **OSPF** | *Open Shortest Path First*: protocolo de routing dinámico interior. |
| **Área** | Agrupación de routers OSPF que comparte topología. |
| **LSA** | *Link State Advertisement*: anuncio de estado de enlace. |
| **BGP** | *Border Gateway Protocol*: routing entre sistemas autónomos. |
| **AS** | *Autonomous System*: conjunto de redes bajo una política. |
| **VRRP / HSRP** | Protocolos de gateway redundante; una IP virtual compartida. |
| **NAT** | Traducción de direcciones. |
| **SNAT / DNAT** | Traducción de origen / destino. |
| **Port forwarding** | Publicar un puerto interno mediante DNAT. |
| **Hairpin NAT** | Acceso interno a un servicio publicado por la IP pública. |
| **Firewall stateful** | Recuerda conexiones y permite el retorno. |
| **ACL** | *Access Control List*: lista de permitir/denegar. |
| **Zona** | Agrupación de interfaces con una política de seguridad. |
| **DMZ** | *Demilitarized Zone*: segmento para servicios expuestos. |
| **VPN** | *Virtual Private Network*: túnel cifrado entre redes o usuarios. |
| **IPsec** | Suite de protocolos para VPN de sitio a sitio. |
| **WireGuard** | VPN moderna, simple y basada en UDP. |
| **TLS** | *Transport Layer Security*: cifra aplicaciones como HTTPS. |
| **IDS / IPS** | Detección / prevención de intrusiones. |
| **Ruta asimétrica** | Ida por un camino y vuelta por otro; rompe firewalls stateful. |
| **MTU** | Tamaño máximo de paquete; una VPN puede reducirlo. |

---

## 🧠 Concepto y analogía: el router es el cartero, el firewall el guardia

- La **tabla de rutas** es el mapa: “para llegar a esta red, sal por esta puerta”.
- El **router** elige la ruta más específica y envía el paquete al siguiente salto.
- El **firewall** es el guardia: mira origen, destino, puerto y estado antes de dejar pasar.
- **NAT** es la recepción: cambia la dirección para que la respuesta vuelva.
- Una **VPN** es un túnel privado entre dos puertas.

La analogía falla cuando hay políticas por aplicación, inspección TLS o rutas asimétricas. Ahí hay que mirar flujos y logs, no solo la tabla.

---

## 🧩 Routing

### Decisión de reenvío

1. El paquete llega con IP destino.
2. El router busca la ruta **más específica** (longest prefix match).
3. Si hay varias con la misma longitud, decide la métrica.
4. Envía al next-hop o a la interfaz de salida.
5. Si no hay ruta, descarta y puede responder ICMP.

### Rutas típicas

| Tipo | Ejemplo | Uso |
|---|---|---|
| Conectada | `10.10.10.0/24` en VLAN 10 | Red local |
| Estática | `192.168.50.0/24 via 10.10.10.1` | Enlace simple |
| Default | `0.0.0.0/0 via ISP` | Salida a internet |
| OSPF | `10.20.0.0/16 via vecino` | Red dinámica |
| BGP | `0.0.0.0/0` del ISP | Borde internet |

### OSPF mínimo

- Los routers intercambian **hello** y forman vecinos.
- Comparten **LSA** con el estado de sus enlaces.
- Cada uno calcula el camino más corto.
- Un área 0 es el backbone; las demás se conectan a ella.
- No es obligatorio en una escuela; sí en una red con varios routers.

### Gateway redundante

VRRP/HSRP permiten que dos routers compartan una IP virtual. Si el principal falla, el secundario responde. El host no cambia su gateway.

---

## 🧩 NAT y firewall

### Tipos de NAT

| Tipo | Qué cambia | Ejemplo |
|---|---|---|
| SNAT | IP origen | LAN sale con IP pública |
| DNAT | IP destino | Publicar un servidor |
| PAT | IP + puerto | Muchos hosts con una IP |
| Hairpin | Origen y destino | LAN accede a su propia IP pública |

### Firewall stateful

- La primera conexión se evalúa con la política.
- La respuesta se permite por la tabla de estados.
- Si el retorno va por otro camino, el firewall no lo reconoce (ruta asimétrica).
- **Default deny** es la postura recomendada: permitir solo lo necesario.

### Zonas típicas

| Zona | Origen | Destino permitido |
|---|---|---|
| LAN | Usuarios internos | Internet, servidores internos |
| DMZ | Servidores publicados | Internet, lo mínimo a LAN |
| Guest | Invitados | Solo internet |
| Management | Administración | Solo desde red de gestión/VPN |
| WAN | Internet | Solo puertos publicados |

### VPN

- **Sitio a sitio**: une dos redes; IPsec o WireGuard.
- **Cliente a sitio**: un usuario remoto entra a la LAN; WireGuard, OpenVPN, SSL VPN.
- **MTU**: un túnel agrega cabeceras; si no se ajusta, algunos paquetes grandes fallan.
- **Split tunnel**: solo el tráfico corporativo va por la VPN; el resto sale directo.

---

## 📋 Diagnóstico

| Síntoma | Causa probable | Verificación |
|---|---|---|
| VLAN no tiene gateway | Falta SVI/ruta | `ip route`, ping gateway |
| Ping a IP, no a nombre | DNS | `dig` |
| Sale, no vuelve | NAT/route/firewall | Captura, conntrack |
| Port forward no funciona | DNAT/regla/ISP | Regla, `nc` externo |
| Hairpin falla | Falta regla | Probar desde LAN |
| VPN conecta, no pasa tráfico | Ruta/MTU/firewall | `ping`, `traceroute`, MTU |
| Ruta asimétrica | Dos salidas | `traceroute`, logs |

---

## 🛠️ Dónde aparece en las marcas

| Concepto | Cisco | MikroTik | Aruba | UniFi / Omada | Fortinet / pfSense | Linux |
|---|---|---|---|---|---|---|
| Ruta | `ip route` | `/ip route` | `ip route` | Red/UI | Policy/Route | `ip route` |
| OSPF | `router ospf` | `/routing ospf` | OSPF/UI | — | OSPF/UI | FRR |
| NAT | `ip nat` | `/ip firewall nat` | NAT/UI | Gateway/UI | NAT/Policy | `nft` |
| Firewall | ACL/zone | `/ip firewall filter` | ACL/UI | Rules/UI | Policy | `nft` |
| VPN | IPsec/DMVPN | IPsec/WireGuard | VPN/UI | VPN/UI | IPsec/SSL | WireGuard/IPsec |

La sintaxis exacta se desarrolla en los perfiles; aquí importa el **orden de decisión**.

---

## ✅ Verificación

1. El gateway de cada VLAN responde.
2. La ruta más específica es la esperada.
3. NAT y retorno funcionan desde fuera y desde dentro.
4. El firewall bloquea lo que debe y permite lo necesario.
5. La VPN pasa tráfico y respeta MTU.
6. Los logs muestran la decisión, no solo “falló”.

---

## ⚠️ Qué no hacer

- **No pongas `permit any any`** para “probar” y lo dejes en producción.
- **No uses dos routers con NAT** sin documentar.
- **No publiques management a internet**.
- **No cambies rutas y firewall al mismo tiempo**.
- **No ignores la ruta de retorno**.
- **No confundas NAT con seguridad**.

---

## 🔗 Referencias internas

- [IP y servicios](/learning-sys-admin-guides-web/networks/01-fundamentals/03-ip-y-servicios/)
- [VLAN 802.1Q](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/)
- [Diagnóstico y operación](/learning-sys-admin-guides-web/networks/01-fundamentals/06-diagnostico-y-operacion/)
- [Glosario](/learning-sys-admin-guides-web/networks/01-fundamentals/07-glosario/)
