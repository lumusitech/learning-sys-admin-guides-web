# Plantilla de guía de Redes

Copia este esqueleto para una guía de la sección `networks`. No es un catálogo de comandos: es una guía para **entender, diagnosticar y aplicar por marca**.

## Reglas

- `section: "networks"` y `level` obligatorio.
- Iconos del [set canónico](./icon-system.md); el lint exige icono en `title` y `h2`.
- Español neutro; sin voseo ni regionalismos.
- Concepto y analogía **antes** del estándar y de la marca.
- Cada comando debe explicar qué cambia o qué verifica.
- Declara versión, fuente oficial, fecha de revisión y estado de validación.
- Si no hay lab real, dilo; no simules una marca con otra.
- Tablas + `<details>` para las diferencias; evita pestañas en la v1.
- Sin capturas obligatorias: texto y tablas primero.

---

```md
---
title: "🧩 Tema — Qué problema resuelve"
level: "Intermedio" # Básico | Intermedio | Avanzado
section: "networks"
meta:
  - label: "Estándar"
    value: "IEEE/RFC aplicable"
  - label: "Marcas"
    value: "Cisco, MikroTik, Aruba, UniFi, Omada, Linux"
  - label: "Verificación"
    value: "Comandos de comprobación"
  - label: "Estado"
    value: "Verificado en documentación; lab pendiente"
  - label: "Escenario"
    links:
      - id: "scenarios/networks/01-..."
        label: "Escenario relacionado"
---

# 🧩 Tema — Qué problema resuelve

---

## 🎯 El problema

Describe el fallo o la decisión real. Un párrafo, sin comandos.

---

## 🧠 Concepto y analogía

Explica el modelo mental con una analogía. Aclara dónde la analogía deja de servir.

---

## 🧩 Estándar y flujo

- Protocolo/estándar y por qué existe.
- Campos, estados o invariantes.
- Flujo de un paquete o de una decisión.
- Qué NO garantiza el estándar.

---

## 📋 Decisiones y diagnóstico

| Pregunta | Si… | Decisión |
|---|---|---|
| … | … | … |

Tabla de síntoma → causa → verificación.

---

## 🛠️ Aplicación por marca

### Cisco IOS-XE

```text
...
```

Verificación y trampas.

### MikroTik RouterOS 7

...

### Aruba AOS-CX

...

### Ubiquiti UniFi

...

### TP-Link Omada

...

### Linux

...

---

## ✅ Verificación

Qué debe cumplirse y cómo comprobarlo con tráfico, no solo con la CLI.

---

## 🧯 Mitigación y rollback

Qué hacer si el cambio rompe la red y cómo volver atrás.

---

## ⚠️ Qué no hacer

Errores que empeoran el incidente o crean deuda.

---

## 🔗 Fuentes y versiones

- Documentación oficial.
- Versión validada.
- Fecha de revisión.
- Nivel de fidelidad del lab.

---

## 🔗 Referencias internas

- Enlaces a conceptos, escenarios, labs y Rosetta.
```
