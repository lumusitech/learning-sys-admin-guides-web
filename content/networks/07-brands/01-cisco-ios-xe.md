---
title: "🧩 Cisco IOS-XE — perfil de administración"
level: "Intermedio"
section: "networks"
meta:
  - label: "Contexto"
    value: "Empresa, campus, proveedores; switches Catalyst"
  - label: "Gestión"
    value: "CLI IOS-XE; DNA Center/Meraki en otras líneas"
  - label: "Versiones"
    value: "IOS-XE 17.x; verificar modelo y licencia"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/02-switching/01-vlans"
        label: "VLAN 802.1Q"
---

# 🧩 Cisco IOS-XE — perfil de administración

---

## 🎯 Dónde la encuentras

Cisco es la referencia histórica de la CLI de red y aparece en empresas, campus, proveedores y proyectos grandes. En este perfil hablamos de **IOS-XE** (Catalyst 9000 y routers ISR/ASR), no de Meraki —que se administra en la nube— ni de NX-OS —que tiene otra CLI—.

Familias que no son lo mismo:

- **IOS clásico**: switches y routers antiguos; comandos parecidos, pero sin las particularidades de IOS-XE.
- **IOS-XE**: Catalyst 9200/9300/9500, routers ISR 1000/4000; es el foco.
- **NX-OS**: data center; otra arquitectura y comandos.
- **Meraki**: consola cloud; no hay CLI de IOS.

---

## 🧠 Modelo mental

Cisco IOS-XE separa:

- **running-config**: configuración activa en memoria;
- **startup-config**: la que se carga al reiniciar;
- **NVRAM/flash**: donde vive la startup y las imágenes.

La CLI tiene modos jerárquicos:

```text
>                 usuario
#                 privilegiado (enable)
(config)#         configuración global
(config-if)#      interfaz
(config-vlan)#    VLAN
```

Los cambios se aplican al escribir la orden; **no se guardan solos**. Si no ejecutas `copy running-config startup-config` (o `write memory`), se pierden al reiniciar.

En switches L3:

- las VLAN se crean a nivel global;
- un puerto es `access` (una VLAN) o `trunk` (varias VLAN);
- la interfaz lógica `interface vlan 10` es la SVI para gestionar/enrutar esa VLAN;
- para enrutar entre VLAN hay que habilitar `ip routing` y tener SVIs o puertos routed.

---

## 🧩 Particularidades que rompen

| Tema | Detalle |
|---|---|
| **VLAN** | Se crea globalmente; una SVI no levanta si la VLAN no existe |
| **Trunk** | `switchport trunk allowed vlan` es una lista explícita; olvidarla deja VLANs fuera |
| **Native VLAN** | Debe coincidir en ambos extremos; si no, hay bucles/errores silenciosos |
| **L3** | `ip routing` está apagado por defecto en muchos switches; la SVI no enruta sin él |
| **STP** | PVST+ por VLAN o Rapid-PVST; PortFast/BPDU Guard en accesos |
| **LACP** | `channel-group ... mode active`; el otro lado debe negociar |
| **PoE** | Presupuesto por switch; `show power inline` |
| **Stack** | Los miembros comparten config; versiones y prioridades importan |
| **Licencias** | DNA Essentials/Advantage, Network Advantage; no confundir con soporte |
| **Guardado** | `running-config` no es persistente; el error más común |

---

## 🛠️ Primer contacto

### Ver el estado

```text
show version
show ip interface brief
show vlan brief
show interfaces status
show interfaces trunk
show mac address-table
show spanning-tree
show etherchannel summary
show power inline
show running-config interface GigabitEthernet1/0/1
```

### VLAN y acceso

```text
configure terminal
vlan 10
 name USUARIOS
exit
interface GigabitEthernet1/0/1
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
 spanning-tree bpduguard enable
exit
```

### Trunk

```text
interface GigabitEthernet1/0/24
 switchport mode trunk
 switchport trunk allowed vlan 10,20,30
 switchport trunk native vlan 99
exit
```

### SVI y routing

```text
ip routing
interface Vlan10
 ip address 10.10.10.1 255.255.255.0
 no shutdown
exit
```

### Guardar y respaldar

```text
copy running-config startup-config
copy running-config flash:backup-2026-11-29.cfg
show archive
```

Para upgrades, seguí la guía del modelo: romper la pila, orden de miembros, licencias y rollback.

---

## ✅ Verificación

- `show vlan brief` lista la VLAN y sus puertos.
- `show interfaces trunk` muestra la VLAN permitida y la native.
- `show ip route` muestra las redes conectadas y la default.
- `show spanning-tree` no muestra bloqueos inesperados.
- `ping`/`traceroute` desde la SVI o un host de la VLAN.
- El puerto del host tiene el speed/duplex esperado y no acumula errores.

---

## 🧯 Errores típicos

| Síntoma | Causa probable | Verificación |
|---|---|---|
| La VLAN no pasa por el trunk | Falta en `allowed vlan` | `show interfaces trunk` |
| La SVI está down | VLAN no creada o sin puerto activo | `show vlan brief` |
| No hay routing entre VLAN | `ip routing` apagado | `show ip route` |
| Loop o broadcast storm | STP mal, native VLAN distinta | `show spanning-tree`, logs |
| LACP no levanta | Modo incompatible o puertos mal | `show etherchannel summary` |
| Cambios desaparecen | No se guardó la config | `show start` vs `show run` |
| AP no enciende | Presupuesto PoE agotado | `show power inline` |

---

## 🧪 Práctica real

- **CML/DevNet**: IOS-XE virtual con licencia; ideal para laboratorio.
- **GNS3/EVE-NG**: IOSv requiere imagen licenciada; no redistribuir.
- **Hardware**: Catalyst usado con licencia transferible y firmware disponible.
- **Fidelidad**: A/B si tienes CML; D si solo leés configuración.

No uses un switch sin soporte para practicar producción: firmware viejo y vulnerabilidades son parte del riesgo.

---

## 🎓 Cuándo elegir Cisco

**A favor:** estándar de industria, documentación, ecosistema, formación, soporte y repuestos; ideal para campus y empresas con equipo formado.

**En contra:** costo, licencias, complejidad y dependencia de partners. Para una casa o un local chico suele ser sobredimensionado.

---

## 🔗 Fuentes

- Cisco IOS-XE Configuration Guides: <https://www.cisco.com/c/en/us/support/ios-xe.html>
- Cisco Catalyst 9000: <https://www.cisco.com/c/en/us/products/switches/catalyst-9000-series-switches/index.html>
- Documentación de tu modelo y versión exacta; la CLI cambia entre plataformas.
