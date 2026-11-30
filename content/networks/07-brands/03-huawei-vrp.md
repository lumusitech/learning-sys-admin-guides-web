---
title: "🧩 Huawei VRP — perfil de administración"
level: "Intermedio"
section: "networks"
meta:
  - label: "Contexto"
    value: "Empresa, campus, ISP y proyectos de costo controlado"
  - label: "Gestión"
    value: "CLI VRP, eKit web, CloudCampus"
  - label: "Versiones"
    value: "VRP 5/8 según familia; verificar modelo"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/07-brands/00-como-elegir-marca"
        label: "Cómo elegir marca"
---

# 🧩 Huawei VRP — perfil de administración

---

## 🎯 Dónde la encuentras

Huawei aparece en empresas, campus, proveedores y proyectos donde el costo y la disponibilidad pesan. Hay que separar:

- **VRP enterprise**: switches S5700/S6700, routers AR, campus; CLI completa.
- **eKit**: línea SMB con web/app; no es la CLI de campus.
- **CloudCampus**: gestión cloud/controlador; cambia el flujo.
- **Datacom**: certificaciones y labs oficiales.

No asumas que un comando de VRP enterprise existe en eKit.

---

## 🧠 Modelo mental

VRP usa **vistas**:

```text
<Huawei>          vista de usuario
[Huawei]          vista de sistema (system-view)
[Huawei-GigabitEthernet0/0/1]   vista de interfaz
[Huawei-vlan10]   vista de VLAN
```

Los cambios se hacen en la vista correspondiente y se guardan con `save`. `display` es el equivalente a `show`; `undo` borra una configuración.

En switching:

- VLAN global con `vlan 10`;
- puerto access con `port link-type access` + `port default vlan 10`;
- trunk con `port link-type trunk` + `port trunk allow-pass vlan ...`;
- PVID/native con `port trunk pvid vlan ...`;
- SVI con `interface Vlanif10` e `ip address`;
- L3 según plataforma: verificar si requiere habilitar routing.

---

## 🧩 Particularidades que rompen

| Tema | Detalle |
|---|---|
| **Vistas** | `system-view`; `quit` vuelve atrás; `return` va a usuario |
| **Guardado** | `save`; sin guardar, se pierde al reiniciar |
| **VLAN access** | `port default vlan`; no es `switchport access vlan` |
| **Trunk** | `port trunk allow-pass vlan`; la lista es explícita |
| **PVID** | `port trunk pvid vlan`; debe coincidir |
| **Routing** | `Vlanif` con IP; verificar `ip routing`/plataforma |
| **Stack** | iStack/CSS según familia; no confundir |
| **Licencias** | Algunas funciones/APs dependen de licencia/controlador |
| **eKit** | Web/app; no CLI enterprise |

---

## 🛠️ Primer contacto

```text
display version
display vlan
display port vlan
display ip routing-table
display stp
display eth-trunk
display current-configuration
```

```text
system-view
sysname CORE-01
vlan 10
 name USUARIOS
quit
interface GigabitEthernet0/0/1
 port link-type access
 port default vlan 10
quit
interface GigabitEthernet0/0/24
 port link-type trunk
 port trunk allow-pass vlan 10 20 30
 port trunk pvid vlan 99
quit
interface Vlanif10
 ip address 10.10.10.1 255.255.255.0
quit
save
```

En eKit, el flujo es web/app: redes/VLAN, puertos, SSID, DHCP y actualización. No copies comandos VRP a eKit.

---

## ✅ Verificación

- `display vlan` y `display port vlan` muestran VLAN/PVID.
- `display ip routing-table` muestra redes conectadas/default.
- `display stp` sin bloqueos inesperados.
- `display eth-trunk` con miembros activos.
- Un host de la VLAN obtiene DHCP y alcanza el gateway.
- `display saved-configuration` coincide con lo que quieres conservar.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| La VLAN no pasa | `allow-pass` incompleto | `display port vlan` |
| PVID incorrecto | `port trunk pvid` | `display port vlan` |
| No hay routing | Vlanif/IP/routing | `display ip routing-table` |
| Config desaparece | No `save` | `display saved-configuration` |
| Comando no existe | Es eKit/otra familia | `display version` |
| Stack raro | iStack/CSS mal | `display stack`/`display css` |

---

## 🧪 Práctica real

- **eNSP**: gratuito, Windows, imágenes antiguas; útil para VRP básico.
- **Huawei Cloud Lab/Datacom**: labs oficiales; requieren cuenta.
- **Hardware**: S5700/AR usado con licencia/firmware.
- **Fidelidad**: C/D; no hay emulación local simple y actual.

---

## 🎓 Cuándo elegir Huawei

**A favor:** precio, densidad, campus/ISP, formación Datacom, eKit para SMB.

**En contra:** documentación/disponibilidad regional, diferencias eKit/enterprise, dependencia de controlador y licencias.

---

## 🔗 Fuentes

- Huawei Enterprise Support: <https://support.huawei.com/enterprise/>
- Huawei Datacom: <https://e.huawei.com/en/talent/>
- Verifica la familia (S/AR/CE/eKit) y la versión VRP antes de aplicar comandos.
