---
title: "📖 Glosario de redes — siglas y términos sin dar nada por sentado"
level: "Básico"
section: "networks"
meta:
  - label: "Uso"
    value: "Consulta rápida mientras se lee la track"
  - label: "Alcance"
    value: "Conceptos, Ethernet, IP, WiFi, routing, firewall y operación"
  - label: "Ver también"
    links:
      - id: "networks/01-fundamentals/01-que-es-una-red"
        label: "Empezar por qué es una red"
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
---

# 📖 Glosario de redes — siglas y términos sin dar nada por sentado

---

## 🎯 Cómo usar este glosario

Cada término tiene:

1. **la sigla completa** en inglés o español;
2. **qué significa** en una frase;
3. **dónde se usa** en la track.

No es una lista para memorizar. Es una referencia para consultar cuando una guía, un log o una consola usa una palabra que no deberías tener que adivinar.

---

## 📋 A–C

| Término | Significado |
|---|---|
| **ACL** | *Access Control List*: lista de reglas que permite o bloquea tráfico. |
| **AP** | *Access Point*: punto de acceso WiFi que conecta clientes inalámbricos a la LAN. |
| **ARP** | *Address Resolution Protocol*: obtiene la MAC de una IPv4 en la LAN. |
| **AS** | *Autonomous System*: conjunto de redes bajo una misma política de routing. |
| **BGP** | *Border Gateway Protocol*: protocolo de routing entre sistemas autónomos. |
| **BSSID** | Identificador de una radio/AP concreto; normalmente su MAC. |
| **CAPWAP** | *Control and Provisioning of Wireless Access Points*: protocolo entre controlador y AP. |
| **CGNAT** | *Carrier-Grade NAT*: NAT del ISP; varios clientes comparten IP pública. |
| **CIDR** | *Classless Inter-Domain Routing*: notación `/24` para máscara de red. |
| **CPE** | *Customer Premises Equipment*: equipo en el domicilio del cliente (router, ONT, radio). |
| **CRC** | *Cyclic Redundancy Check*: verificación de integridad de una trama. |

## 📋 D–F

| Término | Significado |
|---|---|
| **dBm** | Potencia de señal referida a 1 mW; en WiFi, más cerca de 0 es más fuerte. |
| **DFS** | *Dynamic Frequency Selection*: canales 5 GHz que deben detectar radar. |
| **DHCP** | *Dynamic Host Configuration Protocol*: entrega IP, máscara, gateway y DNS. |
| **DMZ** | *Demilitarized Zone*: segmento para servicios expuestos a internet. |
| **DNAT** | *Destination NAT*: cambia la IP de destino; se usa para publicar servicios. |
| **DNS** | *Domain Name System*: traduce nombres a direcciones IP. |
| **DORA** | *Discover, Offer, Request, Ack*: los cuatro pasos de DHCP. |
| **EAP** | *Extensible Authentication Protocol*: framework de autenticación usado por 802.1X. |
| **ESS** | *Extended Service Set*: varios APs con el mismo SSID. |
| **FCS** | *Frame Check Sequence*: campo de control de errores de una trama Ethernet. |
| **FQDN** | *Fully Qualified Domain Name*: nombre completo de un host, por ejemplo `www.ejemplo.com`. |
| **FTP** | *File Transfer Protocol*: protocolo clásico de transferencia de archivos; sin cifrar. |

## 📋 G–L

| Término | Significado |
|---|---|
| **Gateway** | Puerta de salida de una red hacia otras redes. |
| **HSRP** | *Hot Standby Router Protocol*: gateway redundante de Cisco. |
| **HTTP / HTTPS** | Protocolo de web / web cifrada con TLS. |
| **IANA** | *Internet Assigned Numbers Authority*: coordina puertos, protocolos y direcciones. |
| **ICANN** | *Internet Corporation for Assigned Names and Numbers*: coordina nombres y direcciones globales. |
| **ICMP** | *Internet Control Message Protocol*: mensajes de control; base de `ping`. |
| **IDS / IPS** | *Intrusion Detection / Prevention System*: detecta / bloquea intrusiones. |
| **IEEE** | *Institute of Electrical and Electronics Engineers*: estandariza Ethernet y WiFi. |
| **IETF** | *Internet Engineering Task Force*: publica los RFC de internet. |
| **IP** | *Internet Protocol*: direccionamiento y enrutamiento de paquetes. |
| **IPsec** | Suite de protocolos para VPN cifradas de sitio a sitio. |
| **IPv4 / IPv6** | Versiones 4 (32 bits) y 6 (128 bits) del protocolo IP. |
| **ISP** | *Internet Service Provider*: proveedor de internet. |
| **LACP** | *Link Aggregation Control Protocol*: agrupa varios enlaces en uno lógico. |
| **LAN** | *Local Area Network*: red local. |
| **LSA** | *Link State Advertisement*: anuncio de estado de enlace en OSPF. |
| **LLDP** | *Link Layer Discovery Protocol*: descubre vecinos y capacidades en capa 2. |

## 📋 M–P

| Término | Significado |
|---|---|
| **MAC** | *Media Access Control*: dirección física de 48 bits de una interfaz. |
| **MDI / MDIX** | Interfaz de equipo terminal / de switch; auto-MDIX corrige el cable. |
| **MIMO** | *Multiple Input Multiple Output*: varias antenas para transmitir/recibir en paralelo. |
| **MTR** | *My Traceroute*: combina ping y traceroute con estadísticas. |
| **MTU** | *Maximum Transmission Unit*: tamaño máximo de carga IP en un enlace. |
| **NAT** | *Network Address Translation*: traduce direcciones privadas y públicas. |
| **NDP** | *Neighbor Discovery Protocol*: ARP y descubrimiento en IPv6. |
| **NIC** | *Network Interface Card*: interfaz o tarjeta de red. |
| **NTP** | *Network Time Protocol*: sincroniza relojes. |
| **OFDMA** | *Orthogonal Frequency-Division Multiple Access*: subportadoras para varios clientes; WiFi 6. |
| **OSI** | *Open Systems Interconnection*: modelo de referencia de 7 capas. |
| **OSPF** | *Open Shortest Path First*: routing dinámico interior por estado de enlace. |
| **PAT** | *Port Address Translation*: muchos hosts comparten IP usando puertos. |
| **pcap** | Formato de archivo de captura de paquetes. |
| **PDU** | *Protocol Data Unit*: unidad de datos de una capa. |
| **PoE** | *Power over Ethernet*: energía por el cable de datos. |
| **PPS** | *Packets Per Second*: paquetes por segundo. |
| **PSK** | *Pre-Shared Key*: clave compartida en WPA2/WPA3 personal. |
| **PSE / PD** | *Power Sourcing Equipment* / *Powered Device*: quien entrega / quien recibe PoE. |
| **PVID** | *Port VLAN ID*: VLAN nativa o sin etiqueta de un puerto. |

## 📋 Q–S

| Término | Significado |
|---|---|
| **QoS** | *Quality of Service*: prioriza tráfico crítico (voz, video). |
| **RADIUS** | Servidor de autenticación, autorización y accounting para 802.1X/VPN. |
| **RF** | *Radiofrecuencia*: ondas usadas por WiFi. |
| **RFC** | *Request for Comments*: documento técnico de un estándar de internet. |
| **RJ45** | Conector de 8 contactos para Ethernet de cobre. |
| **RSTP** | *Rapid Spanning Tree Protocol*: versión rápida de STP. |
| **RTT** | *Round-Trip Time*: tiempo de ida y vuelta. |
| **SFP** | *Small Form-factor Pluggable*: transceptor intercambiable para fibra/cobre. |
| **SLAAC** | *Stateless Address Autoconfiguration*: autoconfiguración IPv6 sin DHCP. |
| **SNAT** | *Source NAT*: cambia la IP de origen. |
| **SNMP** | *Simple Network Management Protocol*: monitoreo y gestión de equipos. |
| **SNR** | *Signal-to-Noise Ratio*: relación señal/ruido. |
| **SPAN** | *Switched Port Analyzer*: puerto espejo para capturar tráfico. |
| **SSID** | *Service Set Identifier*: nombre de la red WiFi. |
| **STP** | *Spanning Tree Protocol*: evita bucles de capa 2. |
| **SVI** | *Switched Virtual Interface*: interfaz lógica de una VLAN en un switch L3. |

## 📋 T–Z

| Término | Significado |
|---|---|
| **TCP** | *Transmission Control Protocol*: transporte confiable, ordenado y con conexión. |
| **TDR** | *Time Domain Reflectometer*: mide distancia a una falla en el cable. |
| **TLS** | *Transport Layer Security*: cifra aplicaciones como HTTPS. |
| **TTL** | *Time To Live*: límite de saltos IP o tiempo de caché DNS. |
| **UDP** | *User Datagram Protocol*: transporte sin conexión ni garantía. |
| **UTP** | *Unshielded Twisted Pair*: par trenzado sin blindaje. |
| **VLAN** | *Virtual LAN*: división lógica de una LAN en dominios de broadcast. |
| **VLSM** | *Variable Length Subnet Mask*: subredes de distinto tamaño. |
| **VPN** | *Virtual Private Network*: túnel cifrado entre redes o usuarios. |
| **VRRP** | *Virtual Router Redundancy Protocol*: gateway redundante estándar. |
| **WAN** | *Wide Area Network*: red amplia; enlace del ISP. |
| **WLC** | *Wireless LAN Controller*: controlador de APs. |
| **WPA2 / WPA3** | Protocolos de seguridad WiFi; WPA3 es el más reciente. |
| **WPS** | *WiFi Protected Setup*: alta rápida por botón/PIN; no recomendado. |
| **WISP** | *Wireless ISP*: proveedor de internet inalámbrico. |
| **802.1Q** | Estándar de etiquetado VLAN en Ethernet. |
| **802.1X** | Estándar de control de acceso a red por autenticación. |
| **802.3** | Familia de estándares Ethernet. |
| **802.3af / at / bt** | Estándares PoE de 15,4 W / 30 W / 60–90 W por puerto. |
| **802.11** | Familia de estándares WiFi. |

---

## 🧠 Cómo leer una sigla desconocida

1. Busca la expansión en este glosario o en la documentación oficial.
2. Identifica la capa: física, enlace, red, transporte o aplicación.
3. Pregunta qué problema resuelve, no solo qué significa.
4. Verifica si es un estándar, una implementación de marca o un nombre comercial.
5. Si la sigla aparece en un log, busca el contexto: interfaz, vecino, estado.

---

## 🔗 Referencias internas

- [Qué es una red](/learning-sys-admin-guides-web/networks/01-fundamentals/01-que-es-una-red/)
- [Ethernet y medios](/learning-sys-admin-guides-web/networks/01-fundamentals/02-ethernet-y-medios/)
- [IP y servicios](/learning-sys-admin-guides-web/networks/01-fundamentals/03-ip-y-servicios/)
- [WiFi](/learning-sys-admin-guides-web/networks/01-fundamentals/04-wifi/)
- [Routing y firewall](/learning-sys-admin-guides-web/networks/01-fundamentals/05-routing-y-firewall/)
- [Diagnóstico y operación](/learning-sys-admin-guides-web/networks/01-fundamentals/06-diagnostico-y-operacion/)
