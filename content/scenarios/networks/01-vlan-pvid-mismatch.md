---
title: "🧩 Escenario: VLAN que funciona en un puerto y no en otro"
level: "Intermedio"
section: "scenarios"
meta:
  - label: "Dominio"
    value: "networks"
  - label: "Herramientas"
    value: "`show vlan`, `show interfaces trunk`, `bridge vlan show`"
  - label: "Concepto"
    value: "802.1Q, PVID, native VLAN"
  - label: "Ver guía"
    links:
      - id: "networks/02-switching/01-vlans"
        label: "VLAN 802.1Q multi-marca"
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
---

# 🧩 Escenario: VLAN que funciona en un puerto y no en otro

---

## 🎯 Problema

La VLAN 20 existe y el gateway responde, pero un usuario conectado a un puerto nuevo no obtiene DHCP. En otro puerto de la misma VLAN sí funciona. El switch no muestra errores y el enlace está `up`.

El síntoma típico es un **PVID/native VLAN mal configurado** en el puerto nuevo, o una VLAN que no está permitida en el trunk intermedio. La trama llega, pero cae en el dominio equivocado o se descarta.

---

## ⚡ Quick command (SRE)

En un switch Cisco:

```text
show vlan brief
show interfaces status
show interfaces GigabitEthernet1/0/10 switchport
show interfaces GigabitEthernet1/0/48 trunk
```

En MikroTik:

```text
/interface bridge port print
/interface bridge vlan print
```

En Linux:

```bash
bridge vlan show
bridge link show
```

---

## ✅ Salida esperada

- La VLAN 20 aparece en la tabla de VLANs, pero el puerto problemático no está asignado a ella o tiene otro PVID.
- En un Cisco, `show interfaces ... switchport` puede mostrar:
  ```text
  Administrative Mode: dynamic auto
  Access Mode VLAN: 1 (default)
  ```
  en lugar de `static access` y `20`.
- En un trunk, `show interfaces ... trunk` muestra la VLAN 20 en `Vlans allowed and active` en un extremo y no en el otro.
- En Linux/MikroTik, el puerto aparece con `pvid=1` o sin la entrada `untagged` de la VLAN 20.

---

## 🧠 Diagnóstico

Una trama sin etiqueta que entra a un puerto access recibe el **PVID**. Si el PVID es 1 y el gateway está en la 20, la trama nunca llega al gateway correcto. Si el puerto es trunk y la VLAN 20 no está permitida, la trama se descarta.

Orden de diagnóstico:

1. **¿La VLAN existe en el switch?**
2. **¿El puerto es access o trunk?**
3. **¿Cuál es el PVID/native del puerto?**
4. **¿La VLAN está permitida en todos los trunks del camino?**
5. **¿El dispositivo final etiqueta?**
6. **¿El gateway de la VLAN responde?**

No empieces por el servidor DHCP. Primero confirma que la trama pertenece a la VLAN correcta.

---

## 🛠️ Procedimiento (runbook)

### 1. Confirmar el puerto y la VLAN

Cisco:

```text
show interfaces status
show vlan id 20
show interfaces GigabitEthernet1/0/10 switchport
```

MikroTik:

```text
/interface bridge port print detail where interface=ether10
/interface bridge vlan print where vlan-ids=20
```

Linux:

```bash
bridge vlan show dev eth1
```

### 2. Comparar con un puerto que funciona

Cisco:

```text
show interfaces GigabitEthernet1/0/11 switchport
show interfaces GigabitEthernet1/0/11 trunk
```

MikroTik:

```text
/interface bridge port print detail where interface=ether11
```

Linux:

```bash
bridge vlan show dev eth2
```

La diferencia suele estar en el PVID, el modo del puerto o la lista de VLANs permitidas.

### 3. Corregir el puerto

Cisco:

```text
interface GigabitEthernet1/0/10
 switchport mode access
 switchport access vlan 20
```

MikroTik:

```text
/interface bridge port
set [find interface=ether10] pvid=20
/interface bridge vlan
add bridge=bridge1 vlan-ids=20 untagged=ether10
```

Linux:

```bash
sudo bridge vlan add dev eth1 vid 20 pvid untagged
```

Si el problema está en el trunk:

Cisco:

```text
interface GigabitEthernet1/0/48
 switchport trunk allowed vlan add 20
```

MikroTik:

```text
/interface bridge vlan
add bridge=bridge1 vlan-ids=20 tagged=ether48
```

### 4. Verificar el reenvío

No basta con que el comando acepte la configuración:

```bash
# Desde el cliente de la VLAN 20
ip address
ip route
ping <gateway-de-la-vlan>
```

Y en el switch:

```text
show interfaces GigabitEthernet1/0/10 switchport
show interfaces GigabitEthernet1/0/48 trunk
```

### 5. Revisar el camino completo

Si hay varios switches:

- confirma la VLAN en cada switch;
- confirma la lista permitida en cada trunk;
- confirma que la native VLAN/PVID coincide en ambos extremos;
- revisa si hay un equipo intermedio (AP, router, firewall) que no etiqueta.

---

## 🧯 Mitigación

- Corrige el PVID/native en el puerto o trunk afectado.
- Si el cambio es en producción, programa una ventana: puede cortar el acceso.
- Si no puedes cambiar el switch, mueve temporalmente el cliente a un puerto de la VLAN correcta y documenta la deuda.
- Si el trunk no permite la VLAN, agrega la VLAN en ambos extremos y verifica STP antes de habilitar el puerto.
- Si el problema es del controlador, re-adopta el switch solo después de revisar la configuración local.

---

## ✅ Verificación

- El cliente obtiene una IP de la subred de la VLAN 20.
- `show vlan`/`bridge vlan show` confirma el PVID y la VLAN.
- El gateway responde y el ARP del cliente aparece en la VLAN correcta.
- El trunk muestra la VLAN 20 permitida en ambos extremos.
- El cambio persiste tras un reinicio o re-adopción.

---

## 🎓 Prevención

- Documenta un mapa de puertos: puerto → VLAN → PVID → dispositivo.
- Usa plantillas de configuración por tipo de puerto (access usuario, trunk uplink, AP, voz).
- Verifica native/PVID en ambos extremos de cada trunk.
- Monitorea cambios de VLAN y perfiles de puerto.
- No uses VLAN 1 como comodín.
- Prueba DHCP/ARP después de cada cambio, no solo la sintaxis.

---

## ⚠️ Qué no hacer

- **No cambies la native VLAN** en un trunk sin revisar el otro extremo.
- **No asumas que “el puerto está up” significa que la VLAN está bien.**
- **No culpes al DHCP** antes de verificar el PVID.
- **No agregues todas las VLANs al trunk** para “que funcione”.
- **No mezcles sintaxis de AOS-S y AOS-CX** ni de IOS e IOS-XE.
- **No dejes el puerto de management en la VLAN de usuarios.**

---

## 🔗 Referencias internas

- [VLAN 802.1Q: concepto, diagnóstico y configuración por marca](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/)
- [Rosetta de marcas](/learning-sys-admin-guides-web/networks/09-reference/01-brand-rosetta/)
- [Redes: empieza aquí](/learning-sys-admin-guides-web/networks/00-start-here/)
- [Segmentación de red](/learning-sys-admin-guides-web/guides/network_segmentation/)
