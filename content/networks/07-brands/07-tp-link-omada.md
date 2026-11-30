---
title: "🧩 TP-Link Omada y JetStream — perfil de administración"
level: "Intermedio"
section: "networks"
meta:
  - label: "Contexto"
    value: "PYME, comercio, escuela chica, casa grande"
  - label: "Gestión"
    value: "Omada Controller, web standalone, app"
  - label: "Versiones"
    value: "Omada 5.x; JetStream según modelo"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/07-brands/00-como-elegir-marca"
        label: "Cómo elegir marca"
---

# 🧩 TP-Link Omada y JetStream — perfil de administración

---

## 🎯 Dónde la encuentras

TP-Link es muy común en comercios, escuelas chicas, casas grandes y proyectos de bajo presupuesto. Hay que separar:

- **Omada**: controlador (software, cloud o hardware) para switches JetStream, APs EAP y routers ER.
- **JetStream standalone**: switch con UI web propia, sin controlador.
- **Línea consumer** (Archer/Deco): router/mesh de casa; no es Omada.

Omada se parece a UniFi en el flujo: adoptar dispositivos y configurar desde el controlador. No es un campus enterprise.

---

## 🧠 Modelo mental

En Omada:

1. El controlador descubre y **adopta** switches/APs/routers.
2. La configuración vive en el controlador; los dispositivos la reciben.
3. Redes/VLAN, perfiles de puerto, SSID y reglas se aplican desde la UI.
4. El controlador puede ser local o cloud; si es cloud, dependés de Internet.

En standalone:

- el switch tiene UI web y guarda su config;
- no hay plantillas centralizadas ni adopción;
- las funciones y VLAN dependen del modelo.

---

## 🧩 Particularidades que rompen

| Tema | Omada | Standalone/consumer |
|---|---|---|
| **Config** | Controlador | Equipo |
| **VLAN** | Red + perfil de puerto | Según modelo |
| **Trunk** | Perfil con redes permitidas | Limitado |
| **WiFi** | SSID + red + portal | Básico |
| **Adopción** | Management VLAN/firewall | No aplica |
| **Cloud** | Opcional | App/cloud variable |
| **Backup** | Backup del controlador | Export del equipo |

Errores típicos: crear la VLAN pero no asignarla al perfil del puerto, dejar el controlador en otra VLAN sin acceso, o mezclar Omada con Deco/Archer.

---

## 🛠️ Primer contacto

### Omada Controller

- Revisar **Devices** (adopción/firmware).
- Crear **Networks/VLANs**.
- Crear **Port Profiles** y asignarlos.
- Configurar **SSIDs** y políticas de invitados.
- Revisar firewall/ACL del router ER si existe.
- Exportar backup del controlador.

### Standalone

- Entrar a la UI del switch.
- Revisar VLAN, PVID, trunk y management.
- Guardar/exportar configuración.
- Verificar firmware y modelo.

---

## ✅ Verificación

- Todos los dispositivos están adoptados y con firmware compatible.
- La VLAN existe y el puerto tiene el perfil correcto.
- El cliente WiFi obtiene IP de la red esperada.
- El router ER enruta/NAT correctamente.
- El backup del controlador se puede restaurar.
- La management VLAN no quedó aislada.

---

## 🧯 Errores típicos

| Síntoma | Causa | Verificación |
|---|---|---|
| AP no adopta | Management VLAN/firewall | Devices/logs |
| WiFi sin IP | SSID en red equivocada | SSID/Network |
| VLAN no pasa | Perfil de puerto | Port Profile |
| Sin acceso al controlador | VLAN de gestión | IP/ruta |
| Funciones ausentes | Modelo/standalone | UI/modelo |
| Backup faltante | No se exportó | Controller backup |

---

## 🧪 Práctica real

- **Omada Controller** en Docker/VM: UI real, sin switches/APs.
- **JetStream/EAP**: hardware; verificar modelo y firmware.
- **Fidelidad**: B para controlador; D para hardware.

---

## 🎓 Cuándo elegir TP-Link

**A favor:** precio, disponibilidad, UI simple, Omada para SMB.

**En contra:** funciones enterprise limitadas, diferencias entre modelos, dependencia del controlador y firmware.

---

## 🔗 Fuentes

- TP-Link Support: <https://www.tp-link.com/support/>
- Omada: <https://www.tp-link.com/en/omada-sdn/>
- Verifica si el equipo es Omada, JetStream standalone o consumer.
