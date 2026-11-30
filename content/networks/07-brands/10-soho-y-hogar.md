---
title: "🧩 SOHO y hogar — ASUS, Netgear, D-Link, Zyxel, Xiaomi y Mercusys"
level: "Básico"
section: "networks"
meta:
  - label: "Contexto"
    value: "Casa, local chico, oficina sin rack"
  - label: "Gestión"
    value: "Web/app del fabricante; OpenWrt en modelos compatibles"
  - label: "Versiones"
    value: "Firmware del modelo; verificar EOL"
  - label: "Ver también"
    links:
      - id: "networks/07-brands/00-como-elegir-marca"
        label: "Cómo elegir marca"
      - id: "networks/01-fundamentals/04-wifi"
        label: "WiFi: concepto y diagnóstico"
---

# 🧩 SOHO y hogar — ASUS, Netgear, D-Link, Zyxel, Xiaomi y Mercusys

---

## 🎯 Dónde la encuentras

En casas, departamentos, oficinas chicas y locales sin rack. Son equipos **todo en uno**: router, switch, AP y firewall básico en una caja. La administración suele ser por web o app, sin CLI de campus.

Este perfil es grupal a propósito: los flujos se parecen, pero **cada marca y modelo tiene límites distintos**. Cuando un modelo necesite detalle propio, se crea su página.

---

## 🧠 Modelo mental

Un router SOHO normalmente hace:

- **WAN**: recibe IP del ISP (DHCP, PPPoE, IP fija).
- **LAN**: switch interno + DHCP + DNS proxy.
- **NAT**: comparte una IP pública.
- **WiFi**: uno o más SSID; invitados; a veces aislamiento.
- **Firewall básico**: bloqueo WAN→LAN, port forwarding, DMZ.
- **Extras**: control parental, QoS, VPN, mesh, USB.

No es un switch administrable: no esperes VLAN 802.1Q, LACP, STP configurable ni 802.1X.

---

## 🧩 Particularidades que rompen

| Tema | Qué pasa |
|---|---|
| **Guest network** | No siempre es una VLAN; puede ser solo aislamiento WiFi |
| **Doble NAT** | Router del ISP + router propio; rompe VPN/port forward |
| **DMZ** | No es una zona segura; expone un host |
| **Port forwarding** | Depende de IP fija/reserva DHCP |
| **Firmware EOL** | Sin parches; riesgo alto |
| **App/cloud** | Puede requerir cuenta y depender de Internet |
| **WPS** | Cómodo pero inseguro; desactivar |
| **Mesh** | No es roaming enterprise ni VLAN |
| **OpenWrt** | Solo modelos compatibles; puede perder garantía/funciones |

---

## 🛠️ Primer contacto

No hay CLI universal. El orden es:

1. Identificar modelo, versión de firmware y estado EOL.
2. Entrar por web/app con credenciales cambiadas.
3. Revisar WAN (IP, gateway, DNS) y LAN (subred, DHCP).
4. Revisar WiFi: SSID, seguridad WPA2/WPA3, invitados, WPS.
5. Revisar port forwarding/DMZ/UPnP.
6. Actualizar firmware y **exportar backup** si existe.
7. Documentar credenciales y topología.

Diagnóstico básico:

```text
ping 1.1.1.1
nslookup example.com
traceroute 1.1.1.1
```

Desde la UI: logs, clientes conectados, estado WAN, uso de CPU/memoria si existe.

---

## ✅ Verificación

- WAN obtiene IP y DNS.
- LAN entrega DHCP en el rango esperado.
- WiFi conecta con WPA2/WPA3; WPS apagado.
- Invitados no acceden a la LAN (si el modelo lo permite).
- Port forwarding apunta a una IP reservada.
- Firmware actualizado y backup guardado.
- El equipo no está en la lista EOL del fabricante.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| Sin Internet | WAN/DNS/doble NAT | Estado WAN, ping IP vs nombre |
| WiFi lento | Canal/interferencia/2,4 GHz | Analizador WiFi |
| Invitados ven la LAN | Aislamiento no disponible | Prueba real |
| VPN no conecta | Doble NAT/CGNAT | Traceroute/WAN IP |
| Puerto no abre | IP dinámica/DMZ | Reserva DHCP |
| Router comprometido | Firmware EOL/clave débil | Versión, logs |

---

## 🧪 Práctica real

- **Router propio**: cambiar SSID, invitados, DHCP, port forwarding y backup.
- **OpenWrt**: en VM o router compatible; fidelidad A para Linux/VLAN.
- **Fidelidad**: A/B en el equipo; D en el modelo exacto sin hardware.

No practiques en el router de una escuela o empresa sin autorización.

---

## 🎓 Cuándo elegir SOHO

**A favor:** precio, simplicidad, instalación rápida, soporte masivo.

**En contra:** sin VLAN/CLI enterprise, firmware EOL, poca visibilidad, seguridad limitada, dependencia de app/cloud.

Para un local con cajas y cámaras, o una escuela, conviene un mínimo de VLAN/segmentación; un SOHO puro puede no alcanzar.

---

## 🔗 Fuentes

- ASUS: <https://www.asus.com/support/>
- Netgear: <https://www.netgear.com/support/>
- D-Link: <https://support.dlink.com/>
- Zyxel: <https://www.zyxel.com/support/>
- Xiaomi/Mercusys: soporte del modelo
- OpenWrt: <https://openwrt.org/docs/start>
