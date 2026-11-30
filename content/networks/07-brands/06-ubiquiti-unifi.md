---
title: "🧩 Ubiquiti UniFi y Edge — perfil de administración"
level: "Intermedio"
section: "networks"
meta:
  - label: "Contexto"
    value: "SMB, comercio, campus chico, WISP"
  - label: "Gestión"
    value: "Controlador UniFi, app/cloud, EdgeOS en EdgeMAX"
  - label: "Versiones"
    value: "UniFi Network 9.x; EdgeOS según modelo"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/07-brands/00-como-elegir-marca"
        label: "Cómo elegir marca"
---

# 🧩 Ubiquiti UniFi y Edge — perfil de administración

---

## 🎯 Dónde la encuentras

Ubiquiti cubre dos mundos:

- **UniFi**: APs, switches, gateways y cámaras; se administra desde un **controlador** (local, UniFi OS o cloud). La mayoría de switches/APs no tienen CLI de configuración.
- **EdgeMAX/EdgeSwitch**: línea con **EdgeOS** (base Vyatta) y CLI; no es lo mismo que UniFi.

En comercios y SMB es habitual por precio, Wi-Fi y una UI muy buena. La trampa es asumir que “UniFi” es una sola cosa.

---

## 🧠 Modelo mental

En UniFi:

1. El dispositivo se **adopta** en un controlador.
2. La configuración vive en el controlador, no en el equipo.
3. Redes/VLAN, perfiles de puerto, SSID, firewall y políticas se aplican desde la UI.
4. El controlador debe estar disponible para cambios; si es cloud, dependés de Internet.

En EdgeOS:

- CLI con `configure`, `set`, `commit`, `save`.
- VLANs, routing, firewall y NAT se configuran en el equipo.
- No se administra desde el controlador UniFi.

---

## 🧩 Particularidades que rompen

| Tema | UniFi | EdgeOS |
|---|---|---|
| **Config** | En controlador | En el equipo |
| **VLAN** | Red + perfil de puerto | `set interfaces ethernet ... vif` |
| **Trunk** | Perfil “All”/redes permitidas | VLAN en interfaz |
| **Native VLAN** | En perfil de puerto | Configuración de interfaz |
| **WiFi** | SSID + red + política | No aplica (AP UniFi) |
| **Firewall** | Reglas del gateway/controlador | `set firewall` |
| **Backup** | Backup del controlador | `save`/export |
| **Cloud** | Dependencia opcional | No |

Errores típicos: aplicar la VLAN a la red pero no al puerto, usar “All” sin querer, dejar el controlador sin backup, o mezclar EdgeOS con UniFi.

---

## 🛠️ Primer contacto

### UniFi

- Verificar adopción y firmware.
- Revisar **Networks** (VLAN/subred), **Port Profiles**, **WiFi**, **Firewall**.
- Comprobar el perfil del puerto del AP/switch.
- Exportar backup del controlador.

### EdgeOS

```text
show version
show configuration
show interfaces
show ip route
show firewall
```

```text
configure
set interfaces ethernet eth1 vif 10 address 10.10.10.1/24
set interfaces ethernet eth1 vif 10 description USUARIOS
commit
save
```

---

## ✅ Verificación

- El dispositivo está “Connected”/adoptado.
- La red/VLAN existe y el puerto tiene el perfil correcto.
- El cliente WiFi obtiene IP de la VLAN esperada.
- El gateway enruta y aplica firewall.
- El backup del controlador existe y se puede restaurar.
- Firmware compatible en todos los dispositivos.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| AP no adopta | VLAN/management/firewall | Controlador/logs |
| WiFi sin IP | SSID en red equivocada | Networks/SSID |
| VLAN no llega | Perfil de puerto | Port Profiles |
| Cambios no aplican | Controlador offline | Estado del controller |
| EdgeOS no responde | Commit/rollback | `show configuration` |
| Backup ausente | No se exportó | Controller backup |

---

## 🧪 Práctica real

- **UniFi Network Server** en Docker/VM: controlador real, sin switches/APs reales.
- **EdgeRouter**: VM/hardware; verificar licencia/imagen.
- **Fidelidad**: B para UniFi; A/C para EdgeOS según plataforma.

---

## 🎓 Cuándo elegir Ubiquiti

**A favor:** relación precio/UI, Wi-Fi, ecosistema, despliegue rápido.

**En contra:** dependencia del controlador/cloud, poca CLI en UniFi, firmware y ciclos de vida, funciones enterprise limitadas.

---

## 🔗 Fuentes

- UniFi Help: <https://help.ui.com/>
- Ubiquiti Downloads: <https://ui.com/download>
- Verifica el modelo y la versión de UniFi Network/EdgeOS.
