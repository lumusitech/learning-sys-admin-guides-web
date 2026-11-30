---
title: "🧩 Aruba AOS-CX, AOS-S e Instant On — perfil de administración"
level: "Intermedio"
section: "networks"
meta:
  - label: "Contexto"
    value: "Campus, educación, empresa y SMB"
  - label: "Gestión"
    value: "CLI AOS-CX, CLI AOS-S, web/cloud Instant On"
  - label: "Versiones"
    value: "AOS-CX 10.x, AOS-S 16.x; verificar modelo"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/07-brands/00-como-elegir-marca"
        label: "Cómo elegir marca"
---

# 🧩 Aruba AOS-CX, AOS-S e Instant On — perfil de administración

---

## 🎯 Dónde la encuentras

Aruba/HPE aparece en campus, educación, salud y empresas. Bajo la misma marca hay **tres mundos** que no comparten CLI:

- **AOS-CX**: switches modernos (6000, 6100, 6200, 6300, 6400, 8320, 8400); CLI nueva y API REST.
- **AOS-S**: línea ProCurve/2930/3810; CLI histórica tipo HP.
- **Instant On**: SMB; se administra por app/web/cloud, sin CLI de campus.
- **Aruba Central**: gestión cloud para CX/S/AP; no es lo mismo que la CLI local.

Si te dicen “es Aruba”, la primera pregunta es: **¿CX, S o Instant On?**

---

## 🧠 Modelo mental

### AOS-CX

- Configuración por contexto con `configure terminal`.
- VLANs globales; puertos con `vlan access` / `vlan trunk`.
- SVIs con `interface vlan`; `ip routing` para L3.
- VSF (stacking) y VSX (redundancia) son conceptos distintos.
- La configuración se guarda con `write memory` o `copy running-config startup-config` según versión; verifica el modelo.
- API REST y Central son ciudadanos de primera clase.

### AOS-S

- Sintaxis de VLAN distinta: `vlan 10`, `untagged`, `tagged`.
- `write memory` para persistir.
- Menos API/modernidad; no asumas que un comando de CX funciona.

### Instant On

- Pensado para SMB: sitio, redes, APs, switches y portal.
- VLANs y reglas limitadas por modelo; no es un campus.
- Depende de app/cloud para gran parte de la gestión.

---

## 🧩 Particularidades que rompen

| Tema | AOS-CX | AOS-S | Instant On |
|---|---|---|---|
| VLAN acceso | `vlan access 10` | `untagged 1-10` | Red/SSID, según modelo |
| Trunk | `vlan trunk allowed 10,20` | `tagged 24` | Limitado |
| Native/PVID | `vlan trunk native 1` | `untagged` en trunk | Limitado |
| L3 | SVI + `ip routing` | SVI/routing según modelo | No es campus |
| Persistencia | `write memory`/guardado | `write memory` | Guardado en controlador |
| Stacking | VSF/VSX | Stacking clásico | No aplica |

Errores frecuentes: mezclar comandos CX y S, olvidar la native VLAN, crear la SVI sin VLAN, o esperar 802.1X/VSX en Instant On.

---

## 🛠️ Primer contacto

### AOS-CX

```text
show version
show vlan
show interface 1/1/1
show interface trunk
show ip route
show spanning-tree
show lacp aggregates
```

```text
configure terminal
vlan 10
 name USUARIOS
exit
interface 1/1/1
 vlan access 10
exit
interface 1/1/24
 vlan trunk allowed 10,20
 vlan trunk native 99
exit
interface vlan 10
 ip address 10.10.10.1/24
exit
ip routing
write memory
```

### AOS-S

```text
show vlan
show interfaces brief
show spanning-tree
```

```text
configure terminal
vlan 10
 name USUARIOS
 untagged 1-10
 tagged 24
exit
write memory
```

### Instant On

- Crear sitio y red.
- Asignar SSID a la red.
- Configurar puertos/APs desde la app.
- Verificar clientes, PoE y actualización de firmware.

---

## ✅ Verificación

- `show vlan`/UI muestra la VLAN y los puertos correctos.
- `show interface trunk`/UI muestra allowed y native.
- `show ip route` confirma L3.
- `show spanning-tree` sin bloqueos inesperados.
- Los clientes obtienen DHCP y navegan.
- El firmware de todos los miembros es compatible.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| Comando no existe | Es AOS-S, no CX | `show version` |
| VLAN no pasa | Trunk allowed/native | `show interface trunk` |
| No hay L3 | `ip routing` o SVI | `show ip route` |
| Stack inestable | Versión/VSF/VSX | `show vsf`/`show vsx` |
| Instant On no tiene VLAN | Modelo/límite | UI/documentación |
| Config no persiste | No se guardó | `show running-config` vs startup |

---

## 🧪 Práctica real

- **AOS-CX**: simulador/OVA o hardware; verificar disponibilidad y licencia.
- **AOS-S**: hardware o labs oficiales.
- **Instant On**: cuenta/cloud y equipo; no hay emulación completa.
- **Fidelidad**: B/C/D según acceso.

---

## 🎓 Cuándo elegir Aruba

**A favor:** campus, educación, Wi-Fi integrado, Central, buena relación precio/rendimiento en CX.

**En contra:** tres sintaxis, dependencia de Central/cloud en algunos flujos y necesidad de verificar compatibilidad de firmware.

---

## 🔗 Fuentes

- Aruba AOS-CX: <https://www.arubanetworks.com/techdocs/AOS-CX/>
- Aruba AOS-S: <https://www.arubanetworks.com/techdocs/AOS-S/>
- Aruba Instant On: <https://www.arubainstanton.com/>
- Verifica la versión exacta del switch antes de copiar comandos.
