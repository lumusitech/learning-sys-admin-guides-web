# Plantilla de perfil de marca

Un perfil no es un manual de usuario ni una lista de comandos. Es una ficha para saber **cómo piensa y cómo se administra** una familia de equipos, y qué cambia respecto al estándar.

## Reglas

- Un perfil por **familia de administración**, no por modelo comercial.
- Declara versiones concretas y fecha de revisión.
- Separa CLI, controlador, web y API.
- Incluye persistencia, backup, actualización y errores típicos.
- Declara qué se puede practicar de verdad y qué no.
- Enlaza a la guía de concepto y a la Rosetta; no dupliques todo el temario.

---

```md
---
title: "🔐 Marca/familia — Modelo mental y administración"
section: "networks"
meta:
  - label: "Familia"
    value: "Cisco IOS-XE / Catalyst"
  - label: "Versiones"
    value: "17.x"
  - label: "Gestión"
    value: "CLI, SNMP, API/controlador"
  - label: "Estado"
    value: "Documentación oficial; práctica pendiente"
---

# 🔐 Marca/familia — Modelo mental y administración

---

## 🎯 Cuándo aparece

Contextos donde se usa: empresa, campus, comercio, casa, WISP, data center.

---

## 🧠 Modelo mental

- Cómo se representa la configuración.
- Qué es global, qué es por puerto y qué es por VLAN.
- Persistencia: running-config/startup-config, `/export`, controlador, etc.
- Qué se pierde al reiniciar o actualizar.

---

## 📋 Familias y versiones

| Familia | Versión validada | Notas |
|---|---|---|
| … | … | … |

---

## 🛠️ Tareas esenciales

### VLAN y trunk

Comandos/UI, verificación y trampas.

### L3 / routing

...

### Firewall / NAT

...

### LACP / STP

...

### Backup / upgrade

...

### Factory reset

...

---

## 🔄 Diferencias que rompen la red

| Diferencia | Impacto | Cómo verificarla |
|---|---|---|
| … | … | … |

---

## 🧪 Práctica real

- Nivel de fidelidad: A/B/C/D/E.
- Qué se puede emular y qué no.
- Licencias, tamaño y requisitos.

---

## ⚠️ Errores típicos

...

---

## 🔗 Fuentes y estado

- Documentación oficial.
- Fecha de revisión.
- Limitaciones conocidas.
```
