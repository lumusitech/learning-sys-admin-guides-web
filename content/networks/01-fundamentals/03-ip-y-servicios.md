---
title: "🧩 IP, máscaras y servicios — direcciones, DHCP, DNS y NAT"
level: "Básico"
section: "networks"
meta:
  - label: "Estándar"
    value: "RFC 791 (IPv4), RFC 8200 (IPv6), DHCP, DNS"
  - label: "Prerrequisitos"
    value: "Qué es una red; Ethernet"
  - label: "Práctica"
    value: "Subnetting y servicios en Linux/OpenWrt"
  - label: "Ver también"
    links:
      - id: "networks/01-fundamentals/02-ethernet-y-medios"
        label: "Anterior: Ethernet y medios"
      - id: "networks/01-fundamentals/05-routing-y-firewall"
        label: "Siguiente: routing y firewall"
---

# 🧩 IP, máscaras y servicios — direcciones, DHCP, DNS y NAT

---

## 🎯 El problema: “tiene IP, pero no navega”

Un equipo puede tener una dirección IP y aun así no funcionar:

- máscara incorrecta: cree que el vecino está en otra red;
- gateway incorrecto: no sabe por dónde salir;
- DHCP entrega IP pero no DNS;
- dos equipos tienen la misma IP;
- NAT mal configurado: sale, pero no vuelve;
- DNS responde, pero el puerto 443 está bloqueado.

IP es la capa que permite **direccionar y enrutar**. Sin máscara, gateway y servicios, la red no está completa.

---

## 📖 Vocabulario de esta página

| Término | Qué significa |
|---|---|
| **IPv4** | Protocolo de direcciones de 32 bits, escrito como cuatro octetos. |
| **IPv6** | Protocolo de direcciones de 128 bits, escrito en hexadecimal. |
| **Octeto** | 8 bits; en IPv4 hay cuatro (0–255). |
| **Máscara** | Indica qué bits de la IP son red y cuáles host. |
| **CIDR** | *Classless Inter-Domain Routing*: notación `/24` para la máscara. |
| **Red / broadcast** | Primera y última dirección de una subred; no se asignan a hosts. |
| **Gateway** | Puerta de salida hacia otras redes. |
| **IP privada** | Rango no enrutable en internet; se usa con NAT. |
| **IP pública** | Dirección enrutable en internet. |
| **NAT** | *Network Address Translation*: traduce direcciones. |
| **PAT** | *Port Address Translation*: muchos hosts comparten una IP pública usando puertos. |
| **CGNAT** | *Carrier-Grade NAT*: NAT del ISP; varios clientes comparten IP pública. |
| **ARP** | *Address Resolution Protocol*: MAC correspondiente a una IPv4 en la LAN. |
| **NDP** | *Neighbor Discovery Protocol*: equivalente a ARP en IPv6. |
| **DHCP** | *Dynamic Host Configuration Protocol*: entrega IP y parámetros. |
| **DORA** | *Discover, Offer, Request, Ack*: cuatro pasos de DHCP. |
| **Lease** | Concesión de una IP por un tiempo. |
| **DNS** | *Domain Name System*: traduce nombres a IP. |
| **FQDN** | *Fully Qualified Domain Name*: nombre completo, por ejemplo `www.ejemplo.com`. |
| **TTL** | *Time To Live*: límite de saltos o tiempo de caché, según contexto. |
| **ICMP** | *Internet Control Message Protocol*: mensajes de control, base de `ping`. |
| **TCP** | Protocolo orientado a conexión, confiable y ordenado. |
| **UDP** | Protocolo sin conexión, rápido, sin garantía de entrega. |
| **Puerto** | Número de 16 bits que identifica un servicio. |
| **Socket** | IP + puerto + protocolo. |
| **MTU** | *Maximum Transmission Unit*: tamaño máximo de paquete en un enlace. |
| **SVI** | *Switched Virtual Interface*: interfaz lógica de una VLAN en un switch L3. |
| **Ruta** | Camino hacia una red destino. |

---

## 🧠 Concepto y analogía: barrio, calle y portero

- La **IP** es la dirección de una casa.
- La **máscara** dice qué parte de la dirección es el barrio y qué parte es la casa.
- El **gateway** es la salida del barrio.
- **DNS** es la guía telefónica: nombre → dirección.
- **NAT** es la recepción del edificio: los departamentos usan una dirección pública y la recepción reparte las cartas por puerto.
- **DHCP** es el encargado de asignar direcciones cuando alguien llega.

La analogía falla cuando hay subredes superpuestas, rutas asimétricas o NAT con hairpin. Ahí hay que mirar la tabla de rutas y los flujos.

---

## 🧩 Direcciones y máscaras

### IPv4

Una dirección IPv4 tiene 32 bits:

```text
192.168.10.25  =  11000000.10101000.00001010.00011001
```

- Cada octeto va de 0 a 255.
- La máscara `/24` (`255.255.255.0`) indica 24 bits de red y 8 de host.
- En `/24`: 256 direcciones; 254 usables (red y broadcast reservados).
- Fórmula de hosts: `2^bits_de_host - 2`.

| CIDR | Máscara | Direcciones | Hosts usables |
|---|---|---:|---:|
| /24 | 255.255.255.0 | 256 | 254 |
| /25 | 255.255.255.128 | 128 | 126 |
| /26 | 255.255.255.192 | 64 | 62 |
| /27 | 255.255.255.224 | 32 | 30 |
| /28 | 255.255.255.240 | 16 | 14 |
| /29 | 255.255.255.248 | 8 | 6 |
| /30 | 255.255.255.252 | 4 | 2 |

### Rangos privados

| Rango | Máscara habitual | Uso |
|---|---|---|
| `10.0.0.0/8` | /8 | Grandes empresas, campus |
| `172.16.0.0/12` | /12 | Empresas y contenedores |
| `192.168.0.0/16` | /16 | Casa, PYME, laboratorio |
| `169.254.0.0/16` | /16 | Link-local; síntoma de DHCP fallido |
| `127.0.0.0/8` | /8 | Loopback |

No se asignan a hosts la dirección de red ni la de broadcast.

### Ejemplo de subred

Para `192.168.10.0/26`:

- red: `192.168.10.0`;
- primer host: `192.168.10.1`;
- último host: `192.168.10.62`;
- broadcast: `192.168.10.63`;
- siguiente subred: `192.168.10.64/26`.

Si un host tiene `/26` y otro `/24`, pueden creer que están en redes distintas. Ese es un error de máscara, no de cable.

### IPv6 mínimo

- 128 bits, escrito en hexadecimal: `2001:db8::1/64`.
- `/64` es el tamaño habitual de una LAN.
- `::1` es loopback; `fe80::/10` es link-local.
- **SLAAC** permite autoconfigurarse; **DHCPv6** puede entregar DNS u otros datos.
- No hay broadcast; se usa multicast.
- La transición suele ser **dual stack**: IPv4 e IPv6 a la vez.

---

## 🧩 Servicios que hacen que la red funcione

### DHCP: DORA

```text
Cliente                     Servidor DHCP
  │ Discover (broadcast)  →       │
  │ ← Offer (IP propuesta)        │
  │ Request (acepto)      →       │
  │ ← Ack (confirmado)            │
```

- Un solo DHCP por dominio de broadcast; dos DHCP sin coordinación causan conflictos.
- Reservas por MAC para impresoras, APs y servidores.
- El lease tiene tiempo; al vencer, el cliente renueva.
- Si el cliente no obtiene IP, puede autoconfigurarse `169.254.x.x` (APIPA).

### DNS

| Registro | Para qué |
|---|---|
| `A` | Nombre → IPv4 |
| `AAAA` | Nombre → IPv6 |
| `CNAME` | Alias de otro nombre |
| `PTR` | IP → nombre (reverse) |
| `MX` | Servidor de correo |
| `TXT` | Texto, SPF/DKIM/verificaciones |

- El cliente necesita un resolver configurado.
- Un DNS lento o caído hace que “no navegue” aunque `ping 8.8.8.8` funcione.
- No confundas DNS con DHCP: uno entrega direcciones, el otro resuelve nombres.

### NAT y PAT

- **SNAT**: cambia la IP de origen; permite que muchos hosts salgan con una IP pública.
- **DNAT / port forwarding**: cambia destino; publica un servicio interno.
- **PAT**: usa puertos para distinguir conexiones.
- **Hairpin NAT**: un host interno accede a un servicio publicado por la IP pública del mismo router; requiere una regla especial.
- **CGNAT**: el ISP también traduce; no tienes IP pública y algunas VPN entrantes no funcionan.

### ARP

En IPv4, para enviar a una IP de la misma subred, el host necesita la MAC. Pregunta por broadcast y el dueño responde. Si la IP está en otra subred, envía a la MAC del gateway.

Síntomas:

- IP duplicada: ARP cambia de MAC y hay intermitencia.
- Gateway con MAC incorrecta: no sale nada.
- Tabla ARP incompleta: `ping` falla incluso con IP correcta.

---

## 📋 Diagnóstico

| Síntoma | Causa probable | Verificación |
|---|---|---|
| `169.254.x.x` | DHCP no respondió | `ip addr`, logs DHCP |
| IP correcta, no hay gateway | Máscara/ruta/DHCP | `ip route`, `ping` gateway |
| Responde IP, no nombres | DNS | `dig`, `nslookup` |
| IP duplicada | Conflicto | ARP, logs, reservas |
| Sale a internet, no vuelve | NAT/port forward | Reglas, captura |
| Solo falla un servicio | Puerto/firewall | `nc`, `curl`, logs |
| IPv6 no funciona | Ruta/RA/DNS | `ip -6 route`, `ping6` |

---

## 🛠️ Dónde aparece en las marcas

| Concepto | Cisco | MikroTik | Aruba | UniFi / Omada | Linux |
|---|---|---|---|---|---|
| IP de interfaz | `ip address` | `/ip address` | `ip address` | Red/UI | `ip addr` |
| DHCP | `ip dhcp pool` | `/ip dhcp-server` | DHCP/UI | Gateway/UI | `dnsmasq`/`kea` |
| DNS | `ip name-server` | `/ip dns` | DNS/UI | Gateway/UI | `resolv.conf` |
| NAT | `ip nat` | `/ip firewall nat` | NAT/UI | Gateway/UI | `nft` |
| Ruta | `ip route` | `/ip route` | `ip route` | Red/UI | `ip route` |
| ARP | `show arp` | `/ip arp` | `show arp` | Clientes/UI | `ip neigh` |

---

## ✅ Verificación

1. IP, máscara y gateway correctos.
2. `ping` al gateway.
3. `ping` a una IP externa (por ejemplo, `1.1.1.1`).
4. Resolución DNS (`dig ejemplo.com`).
5. Prueba del servicio concreto (`curl`, `nc`).
6. Revisión de conflictos ARP/DHCP.

---

## ⚠️ Qué no hacer

- **No asignes IP estáticas dentro del pool DHCP** sin reserva.
- **No uses dos DHCP** en la misma LAN sin coordinación.
- **No cambies la máscara** sin revisar todas las rutas y hosts.
- **No publiques DNS abierto** a internet.
- **No confundas NAT con firewall**: NAT traduce, firewall decide.
- **No ignores IPv6** si el ISP lo entrega.

---

## 🔗 Referencias internas

- [Ethernet y medios](/learning-sys-admin-guides-web/networks/01-fundamentals/02-ethernet-y-medios/)
- [Routing y firewall](/learning-sys-admin-guides-web/networks/01-fundamentals/05-routing-y-firewall/)
- [Diagnóstico y operación](/learning-sys-admin-guides-web/networks/01-fundamentals/06-diagnostico-y-operacion/)
- [Glosario](/learning-sys-admin-guides-web/networks/01-fundamentals/07-glosario/)
