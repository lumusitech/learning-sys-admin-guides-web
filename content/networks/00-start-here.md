---
title: "🧭 Redes: empieza aquí"
section: "networks"
meta:
  - label: "Fuentes"
    links:
      - href: "https://standards.ieee.org/ieee/802.1Q/10323/"
        label: "IEEE 802.1Q — estándar de VLAN"
        kind: "doc"
      - href: "https://www.rfc-editor.org/rfc/rfc2131"
        label: "RFC 2131 — DHCP"
        kind: "rfc"
  - label: "Alcance"
    value: "Campus, empresa, comercio, casa, WISP y seguridad perimetral"
  - label: "Método"
    value: "Concepto → estándar → diagnóstico → marca → escenario"
  - label: "Estado"
    value: "Fundamentos + perfiles de marca + piloto VLAN"
  - label: "Ver también"
    links:
      - id: "networks/07-brands/00-como-elegir-marca"
        label: "Marcas: cómo elegir"
      - id: "networks/02-switching/01-vlans"
        label: "VLAN 802.1Q multi-marca"
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "scenarios/networks/01-vlan-pvid-mismatch"
        label: "Escenario: PVID mal configurado"
---

# 🧭 Redes: empieza aquí

---

## 🎯 Para qué sirve esta track

Para aprender a administrar redes **entendiendo el problema**, no coleccionando comandos. La meta es que puedas:

1. explicar qué hace un protocolo y por qué existe;
2. reconocer el mismo concepto en Cisco, MikroTik, Aruba, UniFi, Omada, Huawei, Juniper, Fortinet, pfSense, OpenWrt o Linux;
3. diagnosticar una red mixta;
4. elegir la herramienta y la marca adecuadas para el contexto;
5. justificar una decisión y enseñarla a otra persona.

Un experto no es quien recuerda mil comandos: es quien sabe **qué mirar, qué preguntar y qué invariante se rompió**.

---

## 🧠 Cómo está pensada cada guía

Cada tema sigue la misma secuencia:

1. **Concepto y analogía:** qué problema resuelve y una imagen mental.
2. **Estándar:** IEEE/IETF, flujo de paquetes, invariantes y decisiones de diseño.
3. **Diagnóstico:** tabla de síntoma → causa → verificación.
4. **Aplicación por marca:** sintaxis, semántica, persistencia y trampas.
5. **Escenario:** un caso realista con verificación y rollback.
6. **Fuentes y versión:** documentación oficial, versión validada y fidelidad de la práctica.

La analogía ayuda a entrar; el estándar manda cuando la analogía se queda corta.

---

## 🗺️ Mapa de contextos y marcas

No todas las marcas aparecen en todos lados. Esta tabla orienta qué vas a encontrar y por dónde empezar.

| Contexto | Marcas y familias habituales | Qué se administra |
|---|---|---|
| **Casa / prosumer** | TP-Link, ASUS, Netgear, D-Link, Huawei, Xiaomi, Mercusys; OpenWrt; MikroTik/Ubiquiti en setups avanzados | Router WiFi, DHCP/NAT, invitados, VPN simple, mesh, repetidores |
| **Local comercial / PYME** | TP-Link Omada, Ubiquiti UniFi, MikroTik, Aruba Instant On, Cisco Business, Zyxel, Netgear Insight, D-Link | Switch + APs + router/firewall, VLANs, PoE, WiFi de invitados, VPN sede-sede |
| **Escuela / educación** | TP-Link Omada, Ubiquiti UniFi, MikroTik, Aruba Instant On, Cisco Business; Cisco/Aruba/Huawei en proyectos grandes | Aulas, preceptoría, dirección, Wi-Fi por perfiles, VLANs, filtrado y bajo presupuesto |
| **Empresa / campus** | Cisco IOS-XE/Catalyst, Aruba AOS-CX/AOS-S, Huawei VRP, Juniper Junos; Fortinet/Palo Alto en el borde | Switching, routing, 802.1X, OSPF/BGP, HA, políticas, auditoría |
| **WISP / ISP / exterior** | MikroTik, Ubiquiti airMAX/Edge, Cambium, Mimosa, Huawei | Routers de borde, CPE, QoS, VLANs por cliente, enlaces inalámbricos |
| **Seguridad perimetral** | Fortinet FortiOS, pfSense/OPNsense, Palo Alto PAN-OS, Cisco ASA/FTD | Firewall, NAT, VPN, IPS, segmentación |
| **Data center / cloud** | Cisco NX-OS, Arista EOS, Juniper, Nokia, Linux/FRR | EVPN/VXLAN, BGP, leaf-spine, automatización (fase posterior) |

La presencia cambia por país, sector y año. Toma la tabla como **orientación**, no como una cuota de mercado.

### Cómo elegir tu ruta

- **Casa o local chico:** empieza por fundamentos, VLAN, DHCP/NAT y WiFi de invitados. Practica con OpenWrt, pfSense o el router que tengas.
- **PYME / retail:** suma Omada/UniFi, PoE, VLANs de voz/datos/invitados y VPN sede-sede.
- **Escuela / educación:** suma el caso de 12 espacios, VLANs por perfil, Wi-Fi para alumnos/docentes/invitados y proyecto desde cero.
- **Empresa / campus:** suma OSPF, VRRP, 802.1X, LACP, QoS y automatización.
- **WISP:** suma routing avanzado, QoS, VLAN por cliente y enlaces inalámbricos.
- **Seguridad:** suma firewall stateful, NAT, VPN y segmentación.
- **Data center:** déjalo para después del piloto; es otro nivel de profundidad.

---

## 🗺️ Ruta de fundamentos

La track no asume que ya sabes una sigla. Si empiezas desde cero, sigue este orden:

1. [Qué es una red](/learning-sys-admin-guides-web/networks/01-fundamentals/01-que-es-una-red/) — capas, MAC/IP, paquetes, latencia y dominios.
2. [Ethernet y medios](/learning-sys-admin-guides-web/networks/01-fundamentals/02-ethernet-y-medios/) — tramas, cables, fibra, PoE, errores.
3. [IP, máscaras y servicios](/learning-sys-admin-guides-web/networks/01-fundamentals/03-ip-y-servicios/) — subredes, DHCP, DNS, NAT, ARP.
4. [WiFi](/learning-sys-admin-guides-web/networks/01-fundamentals/04-wifi/) — radio, canales, SSID, seguridad, roaming.
5. [Routing y firewall](/learning-sys-admin-guides-web/networks/01-fundamentals/05-routing-y-firewall/) — rutas, OSPF, NAT, zonas y VPN.
6. [Diagnóstico y operación](/learning-sys-admin-guides-web/networks/01-fundamentals/06-diagnostico-y-operacion/) — método, herramientas, evidencias y cambios.
7. [Glosario](/learning-sys-admin-guides-web/networks/01-fundamentals/07-glosario/) — cada sigla expandida.

Después de los fundamentos, la [guía de VLAN](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/) aplica los conceptos en seis marcas, y la [Rosetta](/learning-sys-admin-guides-web/networks/09-reference/01-brand-rosetta/) traduce la semántica entre fabricantes.

---

## 🔐 Cobertura de marcas

La track cubre las familias importantes por **sistema de administración**, no por modelo comercial:

| Grupo | Perfiles |
|---|---|
| Enterprise/campus | Cisco IOS/IOS-XE, Aruba AOS-S/AOS-CX, Huawei VRP, Juniper Junos |
| Seguridad/edge | Fortinet FortiOS, pfSense/OPNsense; Palo Alto y Cisco FTD en fase posterior |
| SMB/comercial | MikroTik RouterOS v7, Ubiquiti UniFi/Edge, TP-Link Omada/JetStream, Aruba Instant On, Cisco Business |
| Casa/prosumer | OpenWrt y páginas por marca: ASUS, Netgear, TP-Link consumer, D-Link, Huawei, Xiaomi, Mercusys |
| Linux/base | `iproute2`, `bridge`, `nftables`, FRRouting |
| Data center | Cisco NX-OS, Arista EOS, Nokia SR OS (fase posterior) |

Cada perfil declara versión, modelo de gestión, persistencia y qué se puede practicar de verdad.

### Perfiles disponibles

- [Marcas: cómo elegir y estudiar cada familia](/learning-sys-admin-guides-web/networks/07-brands/00-como-elegir-marca/) — mapa de contextos, criterios y TCO.
- [Cisco IOS-XE](/learning-sys-admin-guides-web/networks/07-brands/01-cisco-ios-xe/)
- [Aruba AOS-CX, AOS-S e Instant On](/learning-sys-admin-guides-web/networks/07-brands/02-aruba-aos/)
- [Huawei VRP](/learning-sys-admin-guides-web/networks/07-brands/03-huawei-vrp/)
- [Juniper Junos](/learning-sys-admin-guides-web/networks/07-brands/04-juniper-junos/)
- [MikroTik RouterOS 7](/learning-sys-admin-guides-web/networks/07-brands/05-mikrotik-routeros/)
- [Ubiquiti UniFi y Edge](/learning-sys-admin-guides-web/networks/07-brands/06-ubiquiti-unifi/)
- [TP-Link Omada y JetStream](/learning-sys-admin-guides-web/networks/07-brands/07-tp-link-omada/)
- [Fortinet FortiOS](/learning-sys-admin-guides-web/networks/07-brands/08-fortinet-fortios/)
- [pfSense y OPNsense](/learning-sys-admin-guides-web/networks/07-brands/09-pfsense-opnsense/)
- [SOHO y hogar](/learning-sys-admin-guides-web/networks/07-brands/10-soho-y-hogar/)
- [Linux, OpenWrt y FRRouting](/learning-sys-admin-guides-web/networks/07-brands/11-linux-openwrt-frr/)

---

## 🧪 Práctica: qué es real y qué no

- **Desde el teléfono:** solo lectura. Nunca imágenes de VM, ISO, discos ni packs.
- **Desde PC/macOS:** documentación y laboratorios.
- **Laboratorios:** pueden ser emulación real (MikroTik CHR, pfSense, OpenWrt, Linux/FRR), controlador real (UniFi, Omada), laboratorio oficial del fabricante, traducción de configuración o hardware físico.
- Cada lab declara su **nivel de fidelidad** y qué no se puede probar.

No se simula una marca con otra y se presenta como real. FRRouting sirve para practicar protocolos y CLI estilo Cisco, no para decir que es Cisco IOS.

---

## 🧭 Caso de sitio: escuela secundaria

El caso de Pcia. de Buenos Aires muestra cómo pasar de **un coaxil de Telered en dirección** a una red para **12 espacios en dos plantas**, con tres niveles de inversión:

- [Escuela secundaria: de un coaxil a 12 espacios](/learning-sys-admin-guides-web/networks/06-sites/01-escuela-secundaria-bsas/);
- [Proyecto de red desde cero](/learning-sys-admin-guides-web/networks/06-sites/02-proyecto-de-red-desde-cero/);
- [Cableado y medios](/learning-sys-admin-guides-web/networks/09-reference/02-cableado-y-medios/).

---

## 📋 Estado de la track

Esta entrega valida el formato y cubre la base:

- este mapa de contextos y marcas;
- la ruta de fundamentos (qué es una red, Ethernet, IP, WiFi, routing, diagnóstico y glosario);
- los [perfiles de marca](/learning-sys-admin-guides-web/networks/07-brands/00-como-elegir-marca/);
- la [Rosetta de marcas](/learning-sys-admin-guides-web/networks/09-reference/01-brand-rosetta/);
- la guía [VLAN 802.1Q](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/) en seis familias;
- el escenario [PVID mal configurado](/learning-sys-admin-guides-web/scenarios/networks/01-vlan-pvid-mismatch/).

El siguiente bloque son las guías de L2/L3 con configuración por dispositivo y los casos de casa/local. Data center queda para una fase posterior.

---

## 🛠️ Convenciones

- **Concepto primero:** si no puedes explicarlo sin comandos, todavía no lo entiendes.
- **Estándar antes que marca:** la marca implementa; el estándar define.
- **Comando con propósito:** cada comando aparece con qué verifica o qué cambia.
- **Versión explícita:** una UI o CLI puede cambiar entre firmware y controlador.
- **Sin capturas obligatorias:** texto y tablas primero, para móvil y offline.
- **Fuente y fecha:** documentación oficial enlazada y fecha de revisión.

---

## 🔗 Referencias internas

- [Fundamentos: qué es una red](/learning-sys-admin-guides-web/networks/01-fundamentals/01-que-es-una-red/)
- [Fundamentos: glosario](/learning-sys-admin-guides-web/networks/01-fundamentals/07-glosario/)
- [VLAN 802.1Q: concepto y marcas](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/)
- [Rosetta de marcas](/learning-sys-admin-guides-web/networks/09-reference/01-brand-rosetta/)
- [Escenario: PVID mal configurado](/learning-sys-admin-guides-web/scenarios/networks/01-vlan-pvid-mismatch/)
- [Guía de segmentación de red](/learning-sys-admin-guides-web/guides/network_segmentation/)
- [Escenarios de networking](/learning-sys-admin-guides-web/scenarios/networking/01-detect-ssh-brute-force/)
