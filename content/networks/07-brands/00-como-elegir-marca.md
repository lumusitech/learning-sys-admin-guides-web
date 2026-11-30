---
title: "🧭 Marcas de red — cómo elegir y estudiar cada familia"
level: "Básico"
section: "networks"
meta:
  - label: "Alcance"
    value: "Cisco, Aruba, Huawei, Juniper, MikroTik, UniFi, Omada, Fortinet, pfSense, SOHO y Linux"
  - label: "Método"
    value: "Contexto → criterios → familia → práctica"
  - label: "Ver también"
    links:
      - id: "networks/09-reference/01-brand-rosetta"
        label: "Rosetta de marcas"
      - id: "networks/02-switching/01-vlans"
        label: "VLAN 802.1Q multi-marca"
      - id: "networks/06-sites/02-proyecto-de-red-desde-cero"
        label: "Proyecto de red desde cero"
---

# 🧭 Marcas de red — cómo elegir y estudiar cada familia

---

## 🎯 Por qué existe esta página

No existe “la mejor marca”. Existe la marca que encaja con el **contexto**, el presupuesto, el soporte disponible, la capacidad del equipo y el ciclo de vida previsto.

Esta página ayuda a:

1. reconocer qué familias vas a encontrar en una casa, un comercio, una escuela, una empresa o un WISP;
2. comparar por criterios reales, no por fanatismo;
3. estudiar una marca nueva sin memorizar comandos;
4. elegir qué perfil leer antes de tocar un equipo.

---

## 🗺️ Qué marca aparece en cada contexto

La presencia cambia por país, sector y año. Esta tabla es una **orientación**, no una cuota de mercado.

| Contexto | Familias más habituales | Perfil recomendado |
|---|---|---|
| **Casa / prosumer** | TP-Link, ASUS, Netgear, D-Link, Huawei, Xiaomi, Mercusys; OpenWrt; MikroTik/UniFi en setups avanzados | [SOHO y hogar](/learning-sys-admin-guides-web/networks/07-brands/10-soho-y-hogar/) |
| **Local comercial / PYME** | TP-Link Omada, Ubiquiti UniFi, MikroTik, Aruba Instant On, Cisco Business, Zyxel, Netgear Insight | [TP-Link](/learning-sys-admin-guides-web/networks/07-brands/07-tp-link-omada/), [UniFi](/learning-sys-admin-guides-web/networks/07-brands/06-ubiquiti-unifi/), [MikroTik](/learning-sys-admin-guides-web/networks/07-brands/05-mikrotik-routeros/) |
| **Escuela / educación** | Omada, UniFi, MikroTik, Instant On, Cisco Business; Cisco/Aruba/Huawei en proyectos grandes | [Aruba](/learning-sys-admin-guides-web/networks/07-brands/02-aruba-aos/) + [caso escolar](/learning-sys-admin-guides-web/networks/06-sites/01-escuela-secundaria-bsas/) |
| **Empresa / campus** | Cisco IOS-XE, Aruba AOS-CX/S, Huawei VRP, Juniper Junos; Fortinet/Palo Alto en el borde | [Cisco](/learning-sys-admin-guides-web/networks/07-brands/01-cisco-ios-xe/), [Aruba](/learning-sys-admin-guides-web/networks/07-brands/02-aruba-aos/), [Huawei](/learning-sys-admin-guides-web/networks/07-brands/03-huawei-vrp/), [Juniper](/learning-sys-admin-guides-web/networks/07-brands/04-juniper-junos/) |
| **WISP / ISP / exterior** | MikroTik, Ubiquiti airMAX/Edge, Cambium, Mimosa, Huawei | [MikroTik](/learning-sys-admin-guides-web/networks/07-brands/05-mikrotik-routeros/), [UniFi/Edge](/learning-sys-admin-guides-web/networks/07-brands/06-ubiquiti-unifi/) |
| **Seguridad perimetral** | Fortinet, pfSense/OPNsense, Palo Alto, Cisco ASA/FTD | [Fortinet](/learning-sys-admin-guides-web/networks/07-brands/08-fortinet-fortios/), [pfSense/OPNsense](/learning-sys-admin-guides-web/networks/07-brands/09-pfsense-opnsense/) |
| **Linux / virtualización** | Linux, FRRouting, OpenWrt; contenedores y VMs | [Linux/OpenWrt/FRR](/learning-sys-admin-guides-web/networks/07-brands/11-linux-openwrt-frr/) |
| **Data center / cloud** | Cisco NX-OS, Arista EOS, Juniper, Nokia | Fase posterior |

---

## 🧠 Cómo estudiar una marca nueva

No empieces por el comando. Empieza por estas cinco preguntas:

1. **¿Qué sistema operativo y familia es?** No es lo mismo IOS que IOS-XE, AOS-S que AOS-CX, UniFi que EdgeOS.
2. **¿Dónde vive la configuración?** ¿En el equipo, en un controlador, en la nube? ¿Se guarda sola o hay que confirmarla?
3. **¿Cómo se representa una VLAN y un puerto?** ¿`access/trunk`, `untagged/tagged`, `pvid`, perfil de puerto?
4. **¿Cómo se enruta y se filtra?** ¿El switch hace L3? ¿El firewall es stateful? ¿Dónde se aplica NAT?
5. **¿Cómo se respalda y se actualiza?** ¿Exportás un archivo, un backup binario, una config de controlador?

Si respondes eso, la sintaxis se busca; el modelo mental no.

---

## ⚖️ Criterios de elección

| Criterio | Pregunta útil |
|---|---|
| **Funciones** | ¿Necesitas VLAN, L3, PoE, 802.1X, VPN, HA o solo WiFi? |
| **Ecosistema** | ¿Switch, AP, controlador y firewall hablan entre sí? |
| **Soporte** | ¿Hay soporte local, repuestos y firmware? |
| **Licencias** | ¿La licencia es perpetua, suscripción o por puerto? |
| **TCO** | ¿Cuánto cuesta a 5 años, con soporte y actualizaciones? |
| **Curva de aprendizaje** | ¿El equipo lo va a administrar alguien con formación? |
| **Disponibilidad** | ¿Se consigue en el país, usado o nuevo? |
| **Dependencia cloud** | ¿Funciona sin Internet? ¿El controlador es local? |
| **Seguridad** | ¿Recibe parches? ¿Tiene MFA, RBAC y auditoría? |
| **Lock-in** | ¿Migrar a otra marca es caro o imposible? |

---

## 🧩 Perfiles disponibles

| Perfil | Familia | Fuerte en | Cuidado con |
|---|---|---|---|
| [Cisco IOS-XE](/learning-sys-admin-guides-web/networks/07-brands/01-cisco-ios-xe/) | Catalyst / IOS-XE | Enterprise, estándar CLI, documentación | Licencias, complejidad, costo |
| [Aruba AOS-CX/S](/learning-sys-admin-guides-web/networks/07-brands/02-aruba-aos/) | AOS-CX, AOS-S, Instant On | Campus, educación, Wi-Fi | Tres sintaxis distintas bajo la misma marca |
| [Huawei VRP](/learning-sys-admin-guides-web/networks/07-brands/03-huawei-vrp/) | VRP / eKit | Precio, campus, ISP | Documentación y disponibilidad regional |
| [Juniper Junos](/learning-sys-admin-guides-web/networks/07-brands/04-juniper-junos/) | Junos / EX / SRX | Routing, commit confirmado, campus | Modelo de configuración jerárquico |
| [MikroTik RouterOS 7](/learning-sys-admin-guides-web/networks/07-brands/05-mikrotik-routeros/) | RouterOS | Precio, WISP, routing, CHR | Firewall y bridge VLAN mal configurados |
| [Ubiquiti UniFi/Edge](/learning-sys-admin-guides-web/networks/07-brands/06-ubiquiti-unifi/) | UniFi, EdgeOS | SMB, WiFi, controlador | Dependencia del controlador y firmware |
| [TP-Link Omada/JetStream](/learning-sys-admin-guides-web/networks/07-brands/07-tp-link-omada/) | Omada, JetStream | SMB económico, WiFi | Modo standalone vs controlador |
| [Fortinet FortiOS](/learning-sys-admin-guides-web/networks/07-brands/08-fortinet-fortios/) | FortiGate | Firewall, VPN, UTM | Orden de políticas, licencias |
| [pfSense/OPNsense](/learning-sys-admin-guides-web/networks/07-brands/09-pfsense-opnsense/) | FreeBSD + Web UI | Firewall, VPN, laboratorio | Hardware, reglas flotantes, NAT |
| [SOHO y hogar](/learning-sys-admin-guides-web/networks/07-brands/10-soho-y-hogar/) | ASUS, Netgear, D-Link, Zyxel, Xiaomi, Mercusys | Casa, local chico | Falta de VLAN/CLI, firmware EOL |
| [Linux/OpenWrt/FRR](/learning-sys-admin-guides-web/networks/07-brands/11-linux-openwrt-frr/) | Linux, OpenWrt, FRR | Laboratorio real, routing, bajo costo | Fragmentación de configuraciones |

---

## 🧪 Práctica realista

- **Casa/local:** empezá con el router que tengas; si permite OpenWrt, mejor.
- **PYME:** MikroTik CHR, pfSense/OPNsense o controlador UniFi/Omada en Docker.
- **Enterprise:** Cisco DevNet/CML, Juniper vLabs, Aruba/HPE labs, Huawei eNSP/Datacom o hardware.
- **Seguridad:** FortiGate VM trial, pfSense/OPNsense en VM, Linux con nftables.
- **Data center:** Arista cEOS, containerlab o laboratorios oficiales; fase posterior.

Nunca se presenta una marca simulada como real. El nivel de fidelidad se declara en cada lab.

---

## ⚠️ Qué no hacer

- **No elijas por precio inicial** sin mirar soporte, firmware y repuestos.
- **No mezcles familias** de la misma marca y asumas que la CLI es igual.
- **No compres usado enterprise** sin licencias transferibles, firmware y soporte.
- **No dependas de una nube** para administrar una red que debe funcionar sin Internet.
- **No compares solo comandos**: compará semántica, persistencia, diagnóstico y rollback.

---

## 🔗 Referencias internas

- [Rosetta de marcas](/learning-sys-admin-guides-web/networks/09-reference/01-brand-rosetta/) — misma tarea en distintas familias.
- [VLAN 802.1Q](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/) — primer caso multi-marca.
- [Proyecto de red desde cero](/learning-sys-admin-guides-web/networks/06-sites/02-proyecto-de-red-desde-cero/) — cómo elegir e implementar.
- [Fundamentos](/learning-sys-admin-guides-web/networks/01-fundamentals/01-que-es-una-red/) — vocabulario y modelo.
