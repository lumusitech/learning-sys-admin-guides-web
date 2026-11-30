---
title: "🧩 VLAN 802.1Q: concepto, diagnóstico y configuración por marca"
level: "Intermedio"
section: "networks"
meta:
  - label: "Estándar"
    value: "IEEE 802.1Q"
  - label: "Marcas"
    value: "Cisco IOS-XE, MikroTik RouterOS 7, Aruba AOS-CX, UniFi, Omada, Linux"
  - label: "Verificación"
    value: "`show vlan`, `bridge vlan`, `bridge vlan show`, controlador"
  - label: "Estado"
    value: "Piloto técnico: documento verificado contra documentación oficial; lab multi-marca pendiente"
  - label: "Escenario"
    links:
      - id: "scenarios/networks/01-vlan-pvid-mismatch"
        label: "PVID mal configurado"
---

# 🧩 VLAN 802.1Q: concepto, diagnóstico y configuración por marca

---

## 🎯 El problema

Un switch transporta tramas entre puertos. Si todos los puertos están en el mismo dominio de broadcast, cualquier broadcast llega a todos: ARP, DHCP, mDNS, descubrimiento y tormentas. Una **VLAN** separa ese dominio en varios, manteniendo el mismo cableado y los mismos switches.

La pregunta correcta no es “¿qué comando crea la VLAN 20?”, sino:

> ¿Qué puertos deben compartir broadcasts, qué puertos deben transportar varias VLANs y qué VLAN debe recibir una trama cuando llega sin etiqueta?

---

## 🧠 Concepto y analogía

Imagina un edificio de oficinas:

- cada **planta** es una VLAN: la gente de una planta no necesita escuchar todas las conversaciones de las demás;
- cada **puerta de oficina** es un puerto de acceso: solo se entra a una planta;
- el **hueco del ascensor** es un trunk: transporta gente de varias plantas, pero cada persona lleva su destino;
- la **planta por defecto** es la VLAN nativa o PVID: si alguien entra sin decir a qué planta va, se le asigna esa.

La analogía se rompe en dos puntos importantes:

1. Una VLAN **no es una frontera de seguridad** por sí sola. Sin firewall, ACL o separación de routing, una VLAN puede alcanzar otra.
2. Una trama etiquetada no “sabe” a qué planta va por magia: el switch decide según el **VID**, el **PVID del puerto** y la **lista de VLANs permitidas**.

### Acceso, trunk e híbrido

| Tipo de puerto | Qué recibe | Qué envía | Uso típico |
|---|---|---|---|
| **Access** | Tramas sin etiqueta | Tramas sin etiqueta en la VLAN de acceso | PC, AP en modo bridge, impresora, cámara |
| **Trunk** | Etiquetadas y, si se define, una nativa sin etiqueta | Etiquetadas; la nativa sale sin etiqueta | Switch-switch, router-on-a-stick, hipervisor |
| **Híbrido** | Mezcla según configuración | Mezcla según configuración | Algunos switches SMB; hay que leer la semántica de la marca |

---

## 🧩 Estándar y flujo de la trama

802.1Q inserta una etiqueta de 4 bytes después de la MAC de origen:

| Campo | Bits | Qué hace |
|---|---:|---|
| TPID | 16 | `0x8100` identifica una trama 802.1Q |
| PCP | 3 | Prioridad de clase de servicio (QoS) |
| DEI | 1 | Indicador de elegibilidad para descarte |
| VID | 12 | Identificador de VLAN (0–4095; 1–4094 utilizables) |

Reglas de reenvío:

1. **Ingreso a un access port:** la trama llega sin etiqueta; se le asigna el PVID y se reenvía solo dentro de esa VLAN.
2. **Ingreso a un trunk:** si llega etiquetada, se usa el VID; si llega sin etiqueta, se usa el PVID/native VLAN.
3. **Egreso por access:** se quita la etiqueta.
4. **Egreso por trunk:** se etiqueta, salvo la native VLAN si el puerto está configurado para no etiquetarla.
5. **VLAN no permitida:** la trama se descarta.

Invariantes que debes poder comprobar:

- ambos extremos del enlace coinciden en **native VLAN/PVID**;
- la VLAN está permitida en el trunk en ambos sentidos;
- el puerto de acceso tiene el PVID correcto;
- el dispositivo final no está enviando etiquetas que el puerto no espera;
- el controlador y el switch tienen la misma definición de VLAN y perfil de puerto.

---

## 📋 Decisiones antes de configurar

| Pregunta | Si la respuesta es… | Decisión |
|---|---|---|
| ¿El dispositivo final entiende 802.1Q? | No | Puerto access con PVID de su VLAN |
| ¿Es un switch, router o hipervisor? | Sí | Trunk con lista de VLANs permitidas |
| ¿Hay una VLAN de gestión? | Sí | PVID/native dedicada, restringida y documentada |
| ¿Se necesita voz y datos en el mismo puerto? | Sí | Voz taggeada + datos untagged (o voz vía LLDP-MED) |
| ¿Hay APs con SSID por VLAN? | Sí | Trunk al AP o modo bridge según el modelo |
| ¿El enlace cruza un proveedor? | Sí | Definir contrato de VLAN, MTU y etiquetado por escrito |

No configures una VLAN solo porque “el ejemplo trae la 20”. El número debe salir de un plan de direccionamiento y de un mapa de puertos.

---

## 🛠️ Aplicación por marca

:::callout{state=warning label="Versiones y sintaxis"}
Los ejemplos son de **Cisco IOS-XE 17.x**, **RouterOS 7.x**, **AOS-CX 10.x**, **UniFi Network 9.x**, **Omada 5.x** y **Linux 6.x**. Una familia distinta puede cambiar la sintaxis o la UI. Verifica la versión antes de copiar.
:::

### Cisco IOS-XE (Catalyst)

Crear la VLAN y asignar un access port:

```text
vlan 20
 name USUARIOS
interface GigabitEthernet1/0/10
 switchport mode access
 switchport access vlan 20
```

Trunk con VLANs permitidas y native VLAN:

```text
interface GigabitEthernet1/0/48
 switchport trunk encapsulation dot1q
 switchport mode trunk
 switchport trunk allowed vlan 10,20,99
 switchport trunk native vlan 99
```

Verificación:

```text
show vlan brief
show interfaces GigabitEthernet1/0/48 trunk
show interfaces status
```

Trampas:

- `switchport trunk encapsulation dot1q` no existe en plataformas que solo hacen 802.1Q; el comando puede variar.
- DTP puede negociar un trunk inesperado. En enlaces fijos, considera `switchport nonegotiate`.
- La native VLAN mal configurada no siempre tira el enlace: puede filtrar tráfico entre VLANs equivocadas.

### MikroTik RouterOS 7

RouterOS separa **bridge ports**, **bridge VLANs** y **VLAN interfaces**. El filtrado de VLAN debe estar activo:

```text
/interface bridge
set [find name=bridge1] vlan-filtering=yes

/interface bridge vlan
add bridge=bridge1 vlan-ids=20 tagged=ether1 untagged=ether2

/interface bridge port
set [find interface=ether2] pvid=20
```

Para que el router tenga una interfaz L3 en la VLAN:

```text
/interface vlan
add name=vlan20 vlan-id=20 interface=bridge1
/ip address
add address=192.0.2.1/24 interface=vlan20
```

Verificación:

```text
/interface bridge vlan print
/interface bridge port print
/interface vlan print
```

Trampas:

- `vlan-filtering=yes` sin una VLAN de management bien definida puede cortar el acceso al router.
- El PVID del puerto y la entrada `untagged` de `/interface bridge vlan` deben contar la misma historia.
- Un trunk debe aparecer como `tagged` en la VLAN; un access, como `untagged` y con su PVID.

### Aruba AOS-CX

```text
vlan 20
 name USUARIOS
interface 1/1/10
 no shutdown
 vlan access 20
```

Trunk:

```text
interface 1/1/48
 no shutdown
 vlan trunk native 99
 vlan trunk allowed 10,20,99
```

Verificación:

```text
show vlan
show interface 1/1/48 trunk
show interface brief
```

En **AOS-S** la lógica es distinta: se usan `untagged`/`tagged` por puerto dentro de la VLAN. No mezcles la sintaxis de AOS-S con AOS-CX; son familias separadas.

### Ubiquiti UniFi

En UniFi, la VLAN se define en el controlador y se aplica a los puertos mediante **perfiles de switch**:

1. **Settings → Networks → Create New Network**: define la VLAN ID y el subnet.
2. **Switch → Ports → Port Profile**: selecciona la red nativa y las redes taggeadas.
3. En un trunk, la red nativa del perfil debe coincidir con la native VLAN del otro extremo.

Verificación:

- el puerto muestra el perfil aplicado en el controlador;
- el cliente recibe DHCP de la VLAN correcta;
- `show vlan` en el switch (si tienes acceso CLI) coincide con el controlador.

Trampas:

- El controlador puede estar “bien” y el switch desactualizado; revisa la adopción y la versión.
- Un puerto de AP en modo trunk necesita la VLAN de gestión y las VLANs de SSID.
- No confundas “red” del controlador con “VLAN” del switch: el perfil es la traducción.

### TP-Link Omada

En Omada, la VLAN se crea como **LAN/WAN network** y se asigna a los puertos con **switch port profiles**:

1. **Settings → Wired Networks → LAN → Create New LAN**: define VLAN ID y subnet.
2. **Devices → Switch → Ports**: aplica el perfil con la red nativa y las taggeadas.
3. En JetStream con CLI, la lógica es `vlan`, `switchport general allowed vlan ... untagged/tagged` y `switchport pvid`.

Verificación:

- el perfil del puerto coincide con la VLAN;
- el cliente obtiene IP de la subred correcta;
- el controlador no muestra el switch como “pending adopt”.

Trampas:

- Omada y JetStream comparten marca, pero no siempre la misma CLI/UI.
- Un cambio de perfil puede requerir re-adopción o reinicio del puerto.
- La VLAN de management debe quedar fuera de la lista de VLANs de usuario.

### Linux: `bridge` + `vlan`

Interfaz VLAN sobre una NIC:

```bash
sudo ip link add link eth0 name eth0.20 type vlan id 20
sudo ip link set eth0.20 up
```

Bridge con puerto access (PVID) y trunk:

```bash
sudo ip link add br0 type bridge
sudo ip link set br0 up

# Puerto access: entra sin etiqueta a la VLAN 20
sudo ip link set eth1 master br0
sudo bridge vlan add dev eth1 vid 20 pvid untagged

# Puerto trunk: transporta 10 y 20 etiquetadas
sudo ip link set eth2 master br0
sudo bridge vlan add dev eth2 vid 10 tagged
sudo bridge vlan add dev eth2 vid 20 tagged
```

Verificación:

```bash
bridge vlan show
bridge link show
ip -d link show br0
```

Trampas:

- El bridge no filtra VLANs por defecto si no configuras `vlan_filtering 1` en el bridge.
- El PVID y la entrada `untagged` deben ser coherentes.
- Una interfaz VLAN (`eth0.20`) y un bridge con `vlan_filtering` son modelos distintos; no los mezcles sin saber cuál usas.

---

## ✅ Verificación multi-marca

| Qué comprobar | Cisco | MikroTik | AOS-CX | Linux |
|---|---|---|---|---|
| VLAN existe | `show vlan brief` | `/interface bridge vlan print` | `show vlan` | `bridge vlan show` |
| Puerto access | `show interfaces status` | `/interface bridge port print` | `show interface brief` | `bridge vlan show` |
| Trunk y permitidas | `show interfaces trunk` | `/interface bridge vlan print` | `show interface trunk` | `bridge vlan show` |
| PVID/native | `show interfaces trunk` | `pvid` del puerto | `vlan trunk native` | `pvid` en `bridge vlan` |
| Prueba real | DHCP/ARP en la VLAN | DHCP/ARP en la VLAN | DHCP/ARP en la VLAN | `ping`/DHCP en la VLAN |

No valides solo con “el comando no dio error”. Valida con **tráfico**: DHCP, ARP, ping al gateway y una prueba desde un puerto de cada tipo.

---

## 🔄 Interoperabilidad: lo que rompe una red mixta

| Síntoma | Causa probable | Verificación |
|---|---|---|
| Un access port no obtiene DHCP | PVID distinto a la VLAN del gateway | `show vlan` / `bridge vlan show` |
| El trunk pasa unas VLANs y otras no | Lista permitida asimétrica | `show interfaces trunk` en ambos extremos |
| Tráfico de management aparece en VLAN de usuarios | Native VLAN/PVID mal elegida | Comparar native en ambos extremos |
| El AP no adopta o no pasa SSID | VLAN de gestión no permitida en el trunk | Perfil del puerto y `show interfaces trunk` |
| Loop o broadcast entre VLANs | Bridge sin filtrado o trunk mal configurado | `bridge vlan show`, STP, contadores |
| Cliente recibe IP de la VLAN equivocada | PVID del access port incorrecto | DHCP lease + `show vlan` |

Regla de oro: **la native VLAN/PVID debe ser la misma en ambos extremos**, salvo que tengas una razón documentada y verificada para que no lo sea.

---

## 🧯 Diagnóstico rápido

1. ¿La VLAN existe en todos los switches del camino?
2. ¿El puerto está en modo access/trunk correcto?
3. ¿El PVID/native coincide?
4. ¿La VLAN está permitida en el trunk?
5. ¿El dispositivo final etiqueta o no?
6. ¿El gateway de esa VLAN existe y responde?
7. ¿El controlador y el switch tienen la misma definición?

Si falla el DHCP, no empieces por el servidor DHCP: confirma primero que la trama llegue a la VLAN correcta.

---

## ⚠️ Qué no hacer

- **No uses la VLAN 1** para todo “porque funciona”.
- **No cambies la native VLAN** sin revisar ambos extremos.
- **No asumas que una VLAN es seguridad**; agrega firewall/ACL si necesitas aislamiento.
- **No copies comandos de otra familia** (AOS-S ≠ AOS-CX, IOS ≠ IOS-XE, UniFi ≠ EdgeSwitch).
- **No valides solo con la UI del controlador**; confirma el reenvío real.
- **No dejes VLANs de management en puertos de usuario.**

---

## 🔗 Fuentes y versiones

- Cisco: [guías de configuración de Catalyst](https://www.cisco.com/c/en/us/support/switches/catalyst-9200-series-switches/series.html) y comandos `switchport`/`show vlan`.
- MikroTik: [documentación de Bridge VLAN Filtering y VLAN interfaces](https://help.mikrotik.com/docs/).
- Aruba: [AOS-CX VLANs y trunks](https://www.arubanetworks.com/techdocs/); AOS-S como familia separada.
- Ubiquiti: [UniFi Network, redes y perfiles de switch](https://help.ui.com/hc/en-us).
- TP-Link: [Omada LAN/switch port profiles y JetStream CLI](https://www.tp-link.com/support/).
- Linux: [`ip-link(8)`](https://man7.org/linux/man-pages/man8/ip-link.8.html), [`bridge(8)`](https://man7.org/linux/man-pages/man8/bridge.8.html) y [documentación del kernel sobre VLAN](https://www.kernel.org/doc/html/latest/networking/vlan.html).

**Estado del documento:** piloto técnico. Los comandos están contrastados con documentación oficial; la práctica multi-marca en laboratorio queda pendiente para la fase de labs. Si una versión cambia la sintaxis, prevalece la documentación del fabricante.

---

## 🔗 Referencias internas

- [Redes: empieza aquí](/learning-sys-admin-guides-web/networks/00-start-here/)
- [Rosetta de marcas](/learning-sys-admin-guides-web/networks/09-reference/01-brand-rosetta/)
- [Escenario: PVID mal configurado](/learning-sys-admin-guides-web/scenarios/networks/01-vlan-pvid-mismatch/)
- [Segmentación de red](/learning-sys-admin-guides-web/guides/network_segmentation/)
