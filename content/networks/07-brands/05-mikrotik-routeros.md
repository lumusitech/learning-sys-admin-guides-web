---
title: "🧩 MikroTik RouterOS 7 — perfil de administración"
level: "Intermedio"
section: "networks"
meta:
  - label: "Contexto"
    value: "PYME, WISP, casa avanzada, routing y CPE"
  - label: "Gestión"
    value: "WinBox, WebFig, SSH, API, CHR"
  - label: "Versiones"
    value: "RouterOS 7.x; no asumir v6"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/02-switching/01-vlans"
        label: "VLAN 802.1Q"
---

# 🧩 MikroTik RouterOS 7 — perfil de administración

---

## 🎯 Dónde la encuentras

MikroTik es muy común en WISP, PYME, redes rurales, hoteles y setups de bajo costo. RouterOS corre en hardware RouterBOARD, en **CHR** (Cloud Hosted Router, VM) y en algunos dispositivos con switch integrado.

Es potente y barato, pero su configuración no perdona: el firewall, el bridge y las VLAN se pueden romper de formas silenciosas.

---

## 🧠 Modelo mental

RouterOS es un sistema operativo de routing con menús jerárquicos:

```text
/interface
/ip address
/ip route
/ip firewall filter
/ip firewall nat
/interface bridge
/interface vlan
```

La configuración se guarda al instante en el equipo, pero **no siempre queda persistida** hasta exportar/guardar según el caso. Usa:

```text
/export file=backup-2026-11-29
/system backup save name=backup-2026-11-29
```

El **bridge** es el switch software; para VLANs hace falta `vlan-filtering=yes` y declarar puertos tagged/untagged. Sin eso, las VLAN no funcionan como esperás.

---

## 🧩 Particularidades que rompen

| Tema | Detalle |
|---|---|
| **Bridge VLAN** | `vlan-filtering=yes`; sin esto no hay VLAN real |
| **PVID** | `pvid` en el puerto; untagged en `/interface bridge vlan` |
| **Tagged** | El trunk se declara como `tagged` en bridge vlan |
| **Firewall** | Cadenas `input`, `forward`, `output`; el orden importa |
| **NAT** | `srcnat` para salida; `dstnat` para port forward |
| **Safe mode** | `Ctrl-X`/safe mode para revertir si te quedás sin acceso |
| **Hardware offload** | Algunas funciones desactivan offload; verificar performance |
| **v6 vs v7** | Sintaxis y comportamiento cambiaron; no copiar recetas viejas |
| **CHR** | Licencia gratuita con límites; verificar antes de producción |

---

## 🛠️ Primer contacto

```text
/system resource print
/interface print
/ip address print
/ip route print
/ip firewall filter print
/ip firewall nat print
/interface bridge print
/interface bridge vlan print
```

VLAN de ejemplo:

```text
/interface bridge add name=br1 vlan-filtering=yes
/interface vlan add name=vlan10 interface=br1 vlan-id=10
/interface bridge port add bridge=br1 interface=ether1 pvid=10
/interface bridge port add bridge=br1 interface=ether24
/interface bridge vlan add bridge=br1 tagged=br1,ether24 untagged=ether1 vlan-ids=10
/ip address add address=10.10.10.1/24 interface=vlan10
```

Firewall mínimo (ejemplo conceptual, adaptar a tu política):

```text
/ip firewall filter add chain=input connection-state=established,related action=accept
/ip firewall filter add chain=input protocol=icmp action=accept
/ip firewall filter add chain=input action=drop
```

No copies un firewall sin entender qué permite y qué corta.

---

## ✅ Verificación

- `/interface bridge vlan print` muestra tagged/untagged correctos.
- `/ip address print` tiene la SVI/VLAN con IP.
- `/ip route print` muestra default y connected.
- `/ip firewall filter print` tiene reglas en orden y contadores.
- `/ping` y `/tool traceroute` desde el router.
- Un host de la VLAN obtiene DHCP y navega.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| VLAN no pasa | `vlan-filtering` apagado | `/interface bridge print` |
| PVID mal | `pvid`/untagged | `/interface bridge vlan print` |
| Sin Internet | NAT/firewall/route | `/ip firewall nat print`, `/ip route print` |
| Te quedaste afuera | Regla input sin management | Safe mode/consola |
| Bajo throughput | Offload desactivado | `/interface print` |
| Receta no funciona | Es v6, no v7 | `/system resource print` |

---

## 🧪 Práctica real

- **CHR**: descargar imagen, VM, licencia gratuita con límites; excelente para routing/firewall/VLAN.
- **Hardware**: hAP/CRS usado; verificar RouterOS soportado.
- **GNS3/EVE-NG**: CHR; no distribuir licencias.
- **Fidelidad**: A (CHR).

---

## 🎓 Cuándo elegir MikroTik

**A favor:** precio, funciones, routing, WISP, CHR, comunidad.

**En contra:** seguridad por defecto, documentación dispersa, errores de firewall/bridge, soporte variable.

---

## 🔗 Fuentes

- MikroTik Documentation: <https://help.mikrotik.com/docs/>
- CHR: <https://mikrotik.com/download>
- Verifica RouterOS 7 y el modelo exacto.
