---
title: "🧩 Juniper Junos — perfil de administración"
level: "Avanzado"
section: "networks"
meta:
  - label: "Contexto"
    value: "Empresa, campus, routing, data center y SRX"
  - label: "Gestión"
    value: "CLI Junos, commit, APIs, Mist"
  - label: "Versiones"
    value: "Junos OS 20.x+ según plataforma"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/07-brands/00-como-elegir-marca"
        label: "Cómo elegir marca"
---

# 🧩 Juniper Junos — perfil de administración

---

## 🎯 Dónde la encuentras

Juniper es fuerte en routing, campus (EX), data center (QFX) y seguridad (SRX). Su CLI es diferente a Cisco/Huawei: no se configura “línea por línea” directamente sobre la running-config, sino en un **árbol de configuración candidato** que se valida y se confirma.

---

## 🧠 Modelo mental

Junos separa:

- **candidate config**: lo que estás editando;
- **active config**: lo que está en producción;
- **commit**: aplica el candidato;
- **rollback**: vuelve a una versión anterior.

```text
configure
set ...
commit check
commit
```

`commit confirmed 5` aplica el cambio durante 5 minutos y lo revierte si no confirmás. Es una red de seguridad excelente para cambios remotos.

La configuración es jerárquica:

```text
interfaces { ge-0/0/1 { unit 0 { family ethernet-switching { ... } } } }
vlans { USUARIOS { vlan-id 10; } }
```

`show configuration | display set` muestra la Jerarquía como comandos `set`.

---

## 🧩 Particularidades que rompen

| Tema | Detalle |
|---|---|
| **Commit** | Sin `commit`, el cambio no se aplica |
| **Commit confirmed** | Se revierte si no confirmás |
| **Interfaces** | Nombres `ge-0/0/0`, `xe-`, `et-`; no `Gi1/0/1` |
| **Switching** | `family ethernet-switching`; no es una VLAN global sola |
| **Trunk** | `interface-mode trunk` + `vlan members` |
| **Native VLAN** | `native-vlan-id` en la interfaz |
| **L3** | `irb` + `l3-interface` en la VLAN |
| **EX vs SRX** | SRX usa zonas y políticas de seguridad, no `ethernet-switching` |
| **Rollback** | `rollback 0`/`1`; `commit confirmed` para cambios remotos |

---

## 🛠️ Primer contacto

```text
show version
show configuration | display set
show vlans
show ethernet-switching table
show interfaces terse
show route
show spanning-tree bridge
show lacp interfaces
```

```text
configure
set system host-name CORE-01
set vlans USUARIOS vlan-id 10
set interfaces ge-0/0/1 unit 0 family ethernet-switching interface-mode access
set interfaces ge-0/0/1 unit 0 family ethernet-switching vlan members USUARIOS
set interfaces ge-0/0/24 unit 0 family ethernet-switching interface-mode trunk
set interfaces ge-0/0/24 unit 0 family ethernet-switching vlan members [ USUARIOS VOZ ]
set interfaces ge-0/0/24 native-vlan-id 99
commit check
commit confirmed 5
```

Para L3:

```text
set interfaces irb unit 10 family inet address 10.10.10.1/24
set vlans USUARIOS l3-interface irb.10
commit
```

---

## ✅ Verificación

- `commit check` sin errores.
- `show configuration | display set` refleja el cambio.
- `show vlans` y `show ethernet-switching table` muestran la VLAN.
- `show route` tiene la red conectada/default.
- `show spanning-tree bridge` sin bloqueos raros.
- Si usaste `commit confirmed`, confirmá con `commit` antes del timeout.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| Cambio no aplica | Falta `commit` | `show configuration | compare` |
| Se revirtió solo | `commit confirmed` sin confirmar | Historial/logs |
| VLAN no pasa | `vlan members` incompleto | `show vlans` |
| Sin L3 | Falta `irb`/`l3-interface` | `show route` |
| SRX no switch | SRX no usa `ethernet-switching` | Modelo/zonas |
| Interfaz no existe | Nombre físico distinto | `show interfaces terse` |

---

## 🧪 Práctica real

- **Juniper vLabs**: labs oficiales gratuitos con cuenta.
- **vSRX/vMX/EX EVO**: según licencia y plataforma.
- **Hardware**: EX usado con Junos soportado.
- **Fidelidad**: C/D; el commit confirmado se practica muy bien en vLabs.

---

## 🎓 Cuándo elegir Juniper

**A favor:** routing, estabilidad, commit confirmed, automatización, campus/SP.

**En contra:** curva de aprendizaje, costo, disponibilidad de soporte local y ecosistema más chico en algunos países.

---

## 🔗 Fuentes

- Juniper Documentation: <https://www.juniper.net/documentation/>
- Juniper vLabs: <https://jlabs.juniper.net/>
- Verifica la plataforma (EX/QFX/SRX) y la versión Junos.
