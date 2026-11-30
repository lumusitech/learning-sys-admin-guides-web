---
title: "🧩 Fortinet FortiOS — perfil de administración"
level: "Avanzado"
section: "networks"
meta:
  - label: "Contexto"
    value: "Empresa, sucursal, seguridad perimetral y SD-WAN"
  - label: "Gestión"
    value: "Web UI, CLI FortiOS, FortiManager"
  - label: "Versiones"
    value: "FortiOS 7.x; verificar modelo y licencia"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/07-brands/09-pfsense-opnsense"
        label: "pfSense/OPNsense"
---

# 🧩 Fortinet FortiOS — perfil de administración

---

## 🎯 Dónde la encuentras

FortiGate es habitual en el borde de empresas y sucursales: firewall, NAT, VPN, IPS, antivirus, filtrado web y SD-WAN en un solo equipo. También puede administrar FortiSwitch y FortiAP, pero eso no lo convierte en un switch de campus genérico.

FortiOS se usa por **Web UI** o **CLI**; la CLI es útil para diagnóstico y automatización.

---

## 🧠 Modelo mental

El flujo de un paquete se decide por:

1. **interfaz/zona** de entrada;
2. **ruta** hacia el destino;
3. **política de firewall** (de arriba hacia abajo, primera coincidencia);
4. **NAT** (SNAT/DNAT/VIP);
5. **perfiles de seguridad** (UTM/IPS/AV/Web);
6. sesión stateful.

La **política implícita final es deny**. Si no hay una regla que permita el tráfico, no pasa. El orden de las políticas es parte de la seguridad, no un detalle de UI.

---

## 🧩 Particularidades que rompen

| Tema | Detalle |
|---|---|
| **Políticas** | Orden top-down; una regla amplia arriba tapa las específicas |
| **Zonas** | Interfaces en zonas; la política puede ser zone→zone |
| **NAT** | SNAT en política; DNAT/VIP para publicar servicios |
| **Routing** | Sin ruta no hay salida, aunque la política permita |
| **VIP/Port forward** | Requiere objeto VIP + política |
| **Admin access** | `allowaccess` por interfaz; cuidado con bloquear SSH/HTTPS |
| **Licencias** | FortiCare/UTM; sin licencia se pierden firmas/servicios |
| **HA** | Dos equipos, prioridades y sincronización; no es plug-and-play |
| **Firmware** | Respetar la ruta de upgrade y backup |

---

## 🛠️ Primer contacto

```text
get system status
get system interface physical
show system interface
show router static
show firewall policy
show firewall vip
diagnose sys session list
diagnose ip route list
```

Configuración conceptual:

```text
config system interface
    edit "port1"
        set mode static
        set ip 200.1.1.2 255.255.255.0
        set allowaccess ping https ssh
    next
end

config router static
    edit 1
        set gateway 200.1.1.1
        set device "port1"
    next
end

config firewall policy
    edit 10
        set name "LAN-to-WAN"
        set srcintf "port2"
        set dstintf "port1"
        set srcaddr "LAN"
        set dstaddr "all"
        set action accept
        set schedule "always"
        set service "ALL"
        set nat enable
    next
end
```

No copies políticas sin revisar objetos, zonas y orden.

---

## ✅ Verificación

- `get system status` muestra versión/licencia.
- `show router static` y `diagnose ip route list` tienen default.
- `show firewall policy` refleja el orden esperado.
- `diagnose sys session list` muestra sesiones y NAT.
- Un cliente navega y el log de la política muestra hits.
- Backup de configuración descargado y probado.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| Sin Internet | Falta ruta/política/NAT | route + policy + session |
| Servicio no publica | VIP/política/DNAT | VIP + policy |
| Te bloqueaste | `allowaccess`/admin | consola/HA |
| UTM rompe tráfico | Perfil demasiado agresivo | logs/UTM |
| HA dividida | Prioridades/sync | `get system ha status` |
| Licencia vencida | FortiCare/UTM | status |

---

## 🧪 Práctica real

- **FortiGate VM**: evaluación/licencia; ideal para políticas, NAT y VPN.
- **Hardware**: usado con licencia transferible.
- **Fidelidad**: A/C con VM; D sin licencia.

---

## 🎓 Cuándo elegir Fortinet

**A favor:** seguridad integrada, SD-WAN, sucursales, ecosistema, buena UI/CLI.

**En contra:** licencias, complejidad de políticas, orden de reglas, costo de soporte.

---

## 🔗 Fuentes

- Fortinet Docs: <https://docs.fortinet.com/>
- FortiGate VM: <https://www.fortinet.com/support/product-downloads>
- Verifica modelo, versión FortiOS y licencia.
