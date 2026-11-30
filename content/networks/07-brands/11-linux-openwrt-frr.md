---
title: "🧩 Linux, OpenWrt y FRRouting — perfil de administración"
level: "Avanzado"
section: "networks"
meta:
  - label: "Contexto"
    value: "Laboratorio, servidores, borde, routing y virtualización"
  - label: "Gestión"
    value: "CLI, systemd-networkd/NetworkManager, UCI, vtysh"
  - label: "Versiones"
    value: "Distribución/kernel, OpenWrt, FRR; verificar"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/01-fundamentals/03-ip-y-servicios"
        label: "IP y servicios"
---

# 🧩 Linux, OpenWrt y FRRouting — perfil de administración

---

## 🎯 Dónde la encuentras

Linux está en servidores, routers de laboratorio, firewalls, contenedores y nubes. OpenWrt lleva Linux a routers SOHO. FRRouting (FRR) implementa protocolos de routing con CLI estilo Cisco sobre Linux.

Es la base más **real y barata** para practicar: puedes levantar varias VMs/containers y romper todo sin depender de una marca.

---

## 🧠 Modelo mental

Hay tres capas que suelen confundirse:

1. **Kernel**: interfaces, bridges, VLANs, rutas, netfilter.
2. **Gestor de configuración**: NetworkManager, systemd-networkd, netplan, UCI (OpenWrt), archivos propios.
3. **Servicios**: dnsmasq, hostapd, FRR, nftables.

Una interfaz puede existir en el kernel pero no persistir al reinicio si el gestor no la conoce. Siempre preguntá: **¿quién escribe la configuración?**

En OpenWrt, UCI es la fuente de verdad:

```text
/etc/config/network
/etc/config/firewall
/etc/config/wireless
/etc/config/dhcp
```

En FRR, `vtysh` administra los protocolos; la configuración vive en `/etc/frr/`.

---

## 🧩 Particularidades que rompen

| Tema | Detalle |
|---|---|
| **Persistencia** | `ip` no guarda; NetworkManager/netplan/UCI sí |
| **Bridge VLAN** | `vlan_filtering 1` + `bridge vlan`; no alcanza con crear la VLAN |
| **Forwarding** | `net.ipv4.ip_forward=1`; sin esto no hay routing |
| **nftables** | Tablas/cadenas/hooks; el orden importa |
| **Docker** | Inyecta reglas iptables/nftables; puede pisar tu firewall |
| **OpenWrt DSA** | `swconfig` vs DSA según versión/equipo |
| **FRR** | Daemons y `vtysh`; no es Cisco IOS |
| **systemd-networkd** | Archivos `.network`/`.netdev`; prioridad |
| **NetworkManager** | Perfiles; una interfaz puede quedar `unmanaged` |

---

## 🛠️ Primer contacto

### Linux

```text
ip link show
ip addr show
ip route show
bridge link show
bridge vlan show
nft list ruleset
sysctl net.ipv4.ip_forward
```

VLAN y bridge:

```text
ip link add link eth0 name eth0.10 type vlan id 10
ip link set eth0.10 up
ip addr add 10.10.10.1/24 dev eth0.10
```

Bridge con VLAN filtering:

```text
ip link add br0 type bridge vlan_filtering 1
ip link set eth1 master br0
bridge vlan add dev eth1 vid 10 pvid untagged
bridge vlan add dev br0 vid 10 self
```

### FRR

```text
vtysh
show ip route
show running-config
configure terminal
router ospf
 network 10.10.10.0/24 area 0
end
write memory
```

### OpenWrt

```text
uci show network
uci show firewall
uci show wireless
uci commit
/etc/init.d/network restart
```

---

## ✅ Verificación

- `ip addr`/`ip route` muestran interfaces y rutas.
- `bridge vlan show` tiene tagged/untagged/PVID.
- `sysctl net.ipv4.ip_forward` = 1.
- `nft list ruleset` no bloquea lo esperado.
- `vtysh -c 'show ip route'` muestra protocolos.
- OpenWrt: `uci show` y `/etc/init.d/... status`.
- Persistencia: reiniciar y comprobar que sigue.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| VLAN no pasa | Bridge VLAN filtering | `bridge vlan show` |
| No hay routing | `ip_forward`/ruta | sysctl/route |
| Config no persiste | Solo `ip`/`bridge` | gestor de config |
| Docker rompe firewall | Reglas inyectadas | `nft list ruleset` |
| OpenWrt no switch | DSA/swconfig | versión/equipo |
| FRR no anuncia | Daemon/interfaz | `show ip ospf neighbor` |

---

## 🧪 Práctica real

- **VMs/containers Linux**: fidelidad A.
- **FRR**: protocolos reales; no es Cisco IOS.
- **OpenWrt**: VM o router compatible; fidelidad A.
- **Fidelidad**: A.

---

## 🎓 Cuándo elegir Linux/OpenWrt/FRR

**A favor:** costo, control, laboratorio, routing, automatización, aprendizaje profundo.

**En contra:** soporte a cargo, fragmentación, seguridad si mal configurado, menos “plug and play”.

---

## 🔗 Fuentes

- Linux `iproute2`: <https://man7.org/linux/man-pages/>
- nftables: <https://wiki.nftables.org/>
- FRRouting: <https://docs.frrouting.org/>
- OpenWrt: <https://openwrt.org/docs/start>
