---
title: "🧩 Diagnóstico y operación — método, herramientas y evidencias"
level: "Intermedio"
section: "networks"
meta:
  - label: "Estándar"
    value: "Diagnóstico por capas; ICMP, DNS, DHCP, SNMP"
  - label: "Prerrequisitos"
    value: "IP, Ethernet, WiFi y routing"
  - label: "Práctica"
    value: "Linux/OpenWrt, Wireshark, iperf3"
  - label: "Ver también"
    links:
      - id: "networks/01-fundamentals/05-routing-y-firewall"
        label: "Routing y firewall"
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
---

# 🧩 Diagnóstico y operación — método, herramientas y evidencias

---

## 🎯 El problema: cambiar cosas sin saber qué falla

En una red, el error más caro no es no saber un comando: es **cambiar varias cosas a la vez** y perder la causa. El diagnóstico profesional es un método:

1. definir el síntoma;
2. acotar el alcance;
3. verificar por capas;
4. obtener evidencia;
5. cambiar una variable;
6. verificar y documentar.

Esta página es el puente entre los conceptos y las marcas: qué mirar, con qué herramienta y cómo probar que el cambio funcionó.

---

## 📖 Vocabulario de esta página

| Término | Qué significa |
|---|---|
| **Baseline** | Estado normal medido y documentado antes del cambio. |
| **Síntoma** | Lo que el usuario observa; no es la causa. |
| **Alcance** | A quién y a qué afecta: un host, un aula, una VLAN, toda la red. |
| **ICMP** | Protocolo de control usado por `ping` y mensajes de error. |
| **RTT** | *Round-Trip Time*: ida y vuelta de un paquete. |
| **Traceroute** | Muestra los saltos hasta un destino. |
| **MTR** | Combina `ping` y `traceroute` con estadísticas. |
| **ARP / neighbor** | Tabla que relaciona IP y MAC en la LAN. |
| **Lease DHCP** | Concesión de IP con tiempo y parámetros. |
| **DNS query** | Consulta de un nombre a un servidor DNS. |
| **Captura / pcap** | Archivo con tramas capturadas para analizar. |
| **SPAN / mirror** | Puerto que copia tráfico de otro para capturarlo. |
| **Syslog** | Protocolo para enviar logs a un servidor central. |
| **SNMP** | Protocolo de monitoreo y gestión de dispositivos. |
| **NetFlow / IPFIX** | Exportación de metadatos de flujos. |
| **IPerf3** | Herramienta para medir throughput entre dos hosts. |
| **TDR** | *Time Domain Reflectometer*: mide distancia/falla en cable. |
| **Runbook** | Procedimiento paso a paso para una operación o incidente. |
| **Cambio** | Modificación controlada con ventana, prueba y rollback. |
| **Rollback** | Volver al estado anterior si el cambio falla. |

---

## 🧠 Método de diagnóstico por capas

| Capa | Pregunta | Herramientas |
|---|---|---|
| 1 Física | ¿Hay link, energía, cable? | LED, tester, PoE, TDR |
| 2 Enlace | ¿MAC, VLAN, STP, errores? | Tabla MAC, contadores, captura |
| 3 Red | ¿IP, máscara, gateway, ruta? | `ip`, `ping`, `traceroute` |
| 4 Transporte | ¿Puerto abierto, TCP/UDP? | `nc`, `ss`, captura |
| 7 Aplicación | ¿DNS, TLS, HTTP, autenticación? | `dig`, `curl`, logs |
| Operación | ¿Cambió algo? ¿Baseline? | Historial, syslog, monitoreo |

### Regla de oro

> Primero se mide, después se cambia. Un cambio sin evidencia es una apuesta.

---

## 🧩 Herramientas y para qué sirven

| Herramienta | Sirve para | Cuidado |
|---|---|---|
| `ping` | Alcance y RTT | ICMP puede estar bloqueado |
| `traceroute` | Camino y salto que falla | Rutas asimétricas |
| `mtr` | Pérdida/latencia por salto | Interpretar ICMP filtrado |
| `ip addr` / `ip route` | IP, máscara, gateway | Puede haber varias tablas |
| `ip neigh` | ARP/neighbor | Caché vieja |
| `dig` / `nslookup` | DNS | Probar el resolver correcto |
| `nc` | Puerto TCP/UDP | No reemplaza logs de aplicación |
| `curl -v` | HTTP/TLS | Proxy y certificados |
| `ss` | Sockets y puertos | Requiere permisos |
| `tcpdump` | Captura de tráfico | Privacidad y volumen |
| Wireshark | Análisis visual | No capturar datos sensibles |
| `iperf3` | Throughput | Puede saturar el enlace |
| Analizador WiFi | Canales, SNR, interferencia | Medir en el lugar |
| Syslog/SNMP | Historial y tendencia | Configurar retención |

---

## 🧩 Flujos de diagnóstico

### “No tengo internet en un aula”

1. ¿Otros equipos del aula fallan? ¿Solo uno?
2. Link y PoE del AP/switch.
3. IP y gateway del cliente.
4. `ping` al gateway y a una IP externa.
5. DNS.
6. Si es WiFi, canal, SNR y clientes.
7. Cambiar una variable y volver a medir.

### “La red va lenta”

1. ¿Todos o algunos?
2. Latencia, jitter y pérdida, no solo velocidad.
3. Errores CRC/colisiones en switches.
4. Saturación de uplink.
5. Interferencia WiFi/canal.
6. Cliente o servidor lento.
7. Captura si hay retransmisiones.

### “El cambio funcionó en mi PC, no en el resto”

1. VLAN/PVID.
2. DHCP y DNS por segmento.
3. Ruta de retorno.
4. Firewall/ACL.
5. Caché ARP/DNS.
6. Prueba desde un cliente real, no solo el administrador.

---

## 🧩 Operación y cambios

- **Inventario:** qué equipos, versiones, IPs, puertos y responsables.
- **Baseline:** latencia, uso, errores y cobertura normales.
- **Backup:** configuración antes de cambiar; saber restaurar.
- **Ventana:** horario y comunicación.
- **Un cambio por vez:** si falla, sabes qué volver atrás.
- **Rollback:** probado, no improvisado.
- **Documentación:** qué se cambió, por qué, cómo se verificó.
- **Monitoreo:** alertas de caída, errores, saturación y UPS.

---

## 📋 Tabla de evidencias

| Evidencia | Qué demuestra |
|---|---|
| Ping al gateway | Capa 3 local |
| Ping a IP externa | Ruta/NAT |
| `dig` | DNS |
| `curl -v` | Aplicación/TLS |
| Contadores de puerto | Capa 1/2 |
| Captura | Qué se envió/recibió |
| Log del firewall | Si permitió/bloqueó |
| `iperf3` | Capacidad real |
| Site survey | Cobertura/interferencia |

---

## ✅ Verificación de un cambio

1. El síntoma original desapareció.
2. No se rompió otra cosa (prueba de regresión).
3. La evidencia quedó guardada.
4. El rollback funciona.
5. El inventario y la documentación están actualizados.

---

## ⚠️ Qué no hacer

- **No reinicies** sin capturar evidencia.
- **No cambies varias variables** a la vez.
- **No captures tráfico** sin autorización y cuidado de datos.
- **No confíes en un solo `ping`**.
- **No documentes después**; hazlo durante el cambio.
- **No apliques un cambio sin rollback**.

---

## 🔗 Referencias internas

- [Routing y firewall](/learning-sys-admin-guides-web/networks/01-fundamentals/05-routing-y-firewall/)
- [WiFi](/learning-sys-admin-guides-web/networks/01-fundamentals/04-wifi/)
- [Glosario](/learning-sys-admin-guides-web/networks/01-fundamentals/07-glosario/)
- [Guía de systemd y journalctl](/learning-sys-admin-guides-web/guides/systemd_journalctl/)
