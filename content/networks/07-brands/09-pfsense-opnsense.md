---
title: "🧩 pfSense y OPNsense — perfil de administración"
level: "Intermedio"
section: "networks"
meta:
  - label: "Contexto"
    value: "PYME, laboratorio, borde, VPN y firewall de bajo costo"
  - label: "Gestión"
    value: "Web UI, SSH, backups XML"
  - label: "Versiones"
    value: "pfSense CE/Plus, OPNsense 24.x/25.x"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/07-brands/08-fortinet-fortios"
        label: "Fortinet FortiOS"
---

# 🧩 pfSense y OPNsense — perfil de administración

---

## 🎯 Dónde la encuentras

pfSense y OPNsense son firewalls/routers sobre **FreeBSD** con interfaz web. Se usan en PYME, laboratorios, homes avanzados y como borde económico. OPNsense nació como fork de pfSense; comparten conceptos, pero no son idénticos.

Son una excelente opción para **practicar de verdad** en una VM: routing, VLANs, DHCP, DNS, NAT, VPN y reglas.

---

## 🧠 Modelo mental

1. **Interfaces**: WAN, LAN, OPT; se asignan a NICs.
2. **VLANs**: se crean sobre una interfaz padre y se asignan a una interfaz lógica.
3. **DHCP/DNS**: servicios por interfaz.
4. **Firewall**: reglas por interfaz, flotantes y aliases; se evalúan en orden.
5. **NAT**: port forward (DNAT) y outbound (SNAT).
6. **VPN**: IPsec/OpenVPN/WireGuard según producto.
7. **Backup**: archivo XML de configuración.

La UI es el centro; la CLI se usa para diagnóstico y recuperación.

---

## 🧩 Particularidades que rompen

| Tema | Detalle |
|---|---|
| **Asignación** | WAN/LAN/OPT mal asignadas = sin red |
| **Reglas** | Por interfaz y orden; una regla amplia tapa la específica |
| **Floating rules** | Se evalúan antes; pueden sorprender |
| **NAT reflection** | Hairpin/NAT reflection según caso |
| **DHCP** | Rango, gateway y DNS deben coincidir |
| **DNS Resolver** | Forwarder vs resolver; no mezclar sin entender |
| **VPN** | Rutas y políticas de firewall también aplican al túnel |
| **Hardware** | NICs FreeBSD compatibles; Realtek puede dar problemas |
| **Updates** | Backup antes; no actualizar a ciegas |

---

## 🛠️ Primer contacto

### UI

- **Interfaces → Assignments**: verificar WAN/LAN.
- **Interfaces → VLANs**: crear VLAN y asignarla.
- **Services → DHCP**: rango/gateway/DNS.
- **Firewall → Rules**: LAN allow, WAN block.
- **Firewall → NAT**: port forward/outbound.
- **VPN**: túnel y reglas.
- **Diagnostics**: ping, traceroute, packet capture, states.

### CLI (diagnóstico)

```text
pfSense:     pfctl -s rules; ifconfig; netstat -rn
OPNsense:    pfctl -s rules; ifconfig; netstat -rn
```

---

## ✅ Verificación

- `ifconfig`/UI muestra interfaces up y VLANs.
- El cliente obtiene IP/gateway/DNS.
- `pfctl -s rules`/UI muestra reglas esperadas.
- `Diagnostics → States` muestra sesiones NAT.
- El túnel VPN tiene rutas y reglas.
- Backup XML descargado y restaurado en un lab.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| Sin Internet | WAN/gateway/DNS | Interfaces/status |
| VLAN no pasa | VLAN no asignada | Interfaces/VLANs |
| Regla no aplica | Orden/interfaz/floating | Rules |
| Port forward falla | NAT/firewall | NAT + rules |
| VPN conecta pero no navega | Rutas/reglas | Routes/firewall |
| Update rompe | Incompatibilidad | Backup/rollback |

---

## 🧪 Práctica real

- **VM**: pfSense/OPNsense con 2–3 NICs virtuales; fidelidad A.
- **Hardware**: mini PC con NICs Intel; excelente para laboratorio.
- **Fidelidad**: A.

---

## 🎓 Cuándo elegir pfSense/OPNsense

**A favor:** costo, flexibilidad, VPN, laboratorio, comunidad, hardware propio.

**En contra:** soporte comercial variable, hardware a cargo, actualizaciones, funciones UTM más limitadas que Fortinet.

---

## 🔗 Fuentes

- pfSense Docs: <https://docs.netgate.com/pfsense/en/latest/>
- OPNsense Docs: <https://docs.opnsense.org/>
- Verifica versión y hardware antes de producción.
