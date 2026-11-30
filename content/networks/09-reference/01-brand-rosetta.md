---
title: "🗺️ Rosetta de marcas: la misma tarea en cada red"
section: "networks"
meta:
  - label: "Alcance"
    value: "VLAN, trunk, L3, LACP, STP, backup y verificación"
  - label: "Marcas"
    value: "Cisco IOS-XE, MikroTik, Aruba AOS-CX, UniFi, Omada, Linux"
  - label: "Uso"
    value: "Mapa de semántica, no catálogo de comandos"
  - label: "Ver también"
    links:
      - id: "networks/02-switching/01-vlans"
        label: "VLAN 802.1Q multi-marca"
      - id: "networks/00-start-here"
        label: "Redes: empieza aquí"
---

# 🗺️ Rosetta de marcas: la misma tarea en cada red

---

## 🎯 Qué es esta tabla

Una **Rosetta** no es una lista de comandos para copiar. Es un mapa para responder:

> Ya sé qué quiero hacer. ¿Cómo se llama esta tarea en esta marca, dónde se guarda y qué semántica cambia?

La misma idea puede llamarse `access`, `untagged`, `PVID` o “red nativa”. Si no entiendes la idea, el comando te va a funcionar una vez y fallar en la siguiente marca.

---

## 🧠 Equivalencias que debes interiorizar

| Concepto estándar | Cisco | MikroTik | Aruba AOS-CX | UniFi | Omada | Linux |
|---|---|---|---|---|---|---|
| Puerto de una sola VLAN | access | `pvid` + `untagged` | `vlan access` | Port Profile nativo | Port Profile nativo | `pvid untagged` |
| Enlace con varias VLANs | trunk | `tagged` | `vlan trunk allowed` | tagged networks | tagged networks | `tagged` |
| VLAN por defecto sin etiqueta | native VLAN | `pvid` | `vlan trunk native` | native network | native network | `pvid` |
| Interfaz L3 de VLAN | SVI | `interface vlan` | SVI | Network gateway | Interface/LAN | `vlan` + bridge |
| Lista de VLANs permitidas | `allowed vlan` | `tagged`/`untagged` | `allowed` | perfil de puerto | perfil de puerto | `bridge vlan` |

La trampa clásica: en un extremo configuras “native 99” y en el otro dejas el PVID 1. El enlace “funciona” para algunas VLANs, pero el tráfico sin etiqueta cae en el dominio equivocado.

---

## 📋 Matriz de tareas

### 1. Crear una VLAN

| Marca | Referencia |
|---|---|
| Cisco IOS-XE | `vlan 20` → `name USUARIOS` |
| MikroTik | `/interface bridge vlan add bridge=bridge1 vlan-ids=20` |
| Aruba AOS-CX | `vlan 20` → `name USUARIOS` |
| UniFi | Settings → Networks → Create New Network |
| Omada | Settings → Wired Networks → LAN → Create New LAN |
| Linux | `bridge vlan add dev br0 vid 20 self` o `ip link add link eth0 name eth0.20 type vlan id 20` |

### 2. Puerto de acceso

| Marca | Referencia |
|---|---|
| Cisco IOS-XE | `switchport mode access` + `switchport access vlan 20` |
| MikroTik | `pvid=20` en el bridge port + `untagged=puerto` en bridge vlan |
| Aruba AOS-CX | `vlan access 20` |
| UniFi | Port Profile con la red como nativa |
| Omada | Port Profile con la LAN como nativa |
| Linux | `bridge vlan add dev eth1 vid 20 pvid untagged` |

### 3. Trunk y VLANs permitidas

| Marca | Referencia |
|---|---|
| Cisco IOS-XE | `switchport mode trunk` + `switchport trunk allowed vlan 10,20,99` |
| MikroTik | `tagged=ether1` en cada VLAN + `vlan-filtering=yes` |
| Aruba AOS-CX | `vlan trunk allowed 10,20,99` |
| UniFi | Port Profile con redes taggeadas |
| Omada | Port Profile con LANs taggeadas |
| Linux | `bridge vlan add dev eth2 vid 10 tagged` y `vid 20 tagged` |

### 4. Native VLAN / PVID

| Marca | Referencia |
|---|---|
| Cisco IOS-XE | `switchport trunk native vlan 99` |
| MikroTik | `pvid=99` en el puerto + `untagged=puerto` para VLAN 99 |
| Aruba AOS-CX | `vlan trunk native 99` |
| UniFi | Red nativa del Port Profile |
| Omada | LAN nativa del Port Profile |
| Linux | `bridge vlan add dev eth2 vid 99 pvid untagged` |

### 5. Interfaz L3 / gateway

| Marca | Referencia |
|---|---|
| Cisco IOS-XE | `interface Vlan20` + `ip address 192.0.2.1 255.255.255.0` |
| MikroTik | `/interface vlan add ...` + `/ip address add ...` |
| Aruba AOS-CX | `interface vlan 20` + `ip address ...` |
| UniFi | Gateway de la Network en el controlador |
| Omada | Gateway/Interface de la LAN |
| Linux | Interfaz VLAN o bridge con IP |

### 6. Agregación de enlaces (LACP)

| Marca | Referencia |
|---|---|
| Cisco IOS-XE | `channel-group 1 mode active` + `interface Port-channel1` |
| MikroTik | `/interface bonding add mode=802.3ad ...` |
| Aruba AOS-CX | `lag 1` + `lacp mode active` |
| UniFi | Link Aggregation en el perfil del switch |
| Omada | LAG en la configuración del switch |
| Linux | `ip link add bond0 type bond mode 802.3ad` |

### 7. Spanning Tree

| Marca | Referencia |
|---|---|
| Cisco IOS-XE | `spanning-tree mode rapid-pvst` + `spanning-tree vlan 20 root primary` |
| MikroTik | `/interface bridge set bridge1 protocol-mode=rstp` |
| Aruba AOS-CX | `spanning-tree mode rpvst` + `spanning-tree vlan 20 root primary` |
| UniFi | STP en Settings → Network → Advanced |
| Omada | STP en la configuración del sitio/switch |
| Linux | `bridge stp_state 1` (STP básico; no es RSTP empresarial) |

### 8. Backup y restauración

| Marca | Referencia |
|---|---|
| Cisco IOS-XE | `show running-config` / `copy running-config startup-config` |
| MikroTik | `/export file=backup` + `/system backup save` |
| Aruba AOS-CX | `copy running-config startup-config` + `show running-config` |
| UniFi | Backup del controlador; el switch se re-adopta |
| Omada | Backup del controlador; el switch se re-adopta |
| Linux | Copia de `/etc/network`, `systemd-networkd`, `NetworkManager` o el manifiesto de IaC |

### 9. Verificación

| Marca | Referencia |
|---|---|
| Cisco IOS-XE | `show vlan brief`, `show interfaces trunk` |
| MikroTik | `/interface bridge vlan print`, `/interface bridge port print` |
| Aruba AOS-CX | `show vlan`, `show interface trunk` |
| UniFi | Estado del puerto y cliente en el controlador |
| Omada | Estado del puerto y cliente en el controlador |
| Linux | `bridge vlan show`, `bridge link show` |

---

## 🔄 Cómo elegir la marca

| Contexto | Primera opción habitual | Por qué |
|---|---|---|
| Casa | Router del ISP, TP-Link/ASUS, OpenWrt | Coste, UI simple, soporte local |
| Local comercial | Omada, UniFi, MikroTik | Precio/controlador, VLANs y WiFi centralizado |
| Empresa/campus | Cisco, Aruba, Huawei, Juniper | Soporte, escalabilidad, 802.1X, routing |
| WISP | MikroTik, Ubiquiti, Cambium | Routing, QoS, enlaces exteriores |
| Seguridad | Fortinet, pfSense/OPNsense, Palo Alto | Firewall, VPN, inspección |

No es una regla absoluta: una empresa pequeña puede usar UniFi y un hogar puede usar MikroTik. La tabla orienta, no encierra.

---

## 🧯 Errores de traducción frecuentes

- **“Tagged” no es lo mismo que “trunk” en todas las marcas.** En MikroTik, una VLAN tagged se define por puerto; el trunk es la suma de esas VLANs.
- **“Native” y “PVID” se parecen, pero no son el mismo objeto** en todos los modelos. Uno es la VLAN sin etiqueta del trunk; el otro es el VLAN por defecto del puerto.
- **La UI del controlador no siempre refleja el estado del switch.** Verifica reenvío real.
- **Un puerto troncal mal documentado puede parecer access.** Revisa modo y lista permitida.
- **Una VLAN de gestión mal protegida es una puerta trasera.** Sepárala y restringe el acceso.

---

## ⚠️ Qué no hacer

- No copies comandos entre familias (AOS-S ≠ AOS-CX, IOS ≠ IOS-XE, UniFi ≠ EdgeSwitch).
- No uses la tabla como única fuente para una versión nueva; abre la documentación oficial.
- No cambies native/PVID en producción sin ventana y rollback.
- No asumas que una VLAN aísla por sí sola.
- No dejes el puerto de management en la VLAN de usuarios.

---

## 🔗 Fuentes y estado

- Documentación oficial de Cisco, MikroTik, Aruba, Ubiquiti, TP-Link y Linux.
- **Estado:** mapa de semántica del piloto. Los comandos están contrastados con documentación; la validación multi-marca en lab queda para la fase de prácticas.

---

## 🔗 Referencias internas

- [Redes: empieza aquí](/learning-sys-admin-guides-web/networks/00-start-here/)
- [VLAN 802.1Q: concepto y marcas](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/)
- [Escenario: PVID mal configurado](/learning-sys-admin-guides-web/scenarios/networks/01-vlan-pvid-mismatch/)
