---
title: "🗺️ Proyecto de red desde cero: método, entregables y aceptación"
level: "Intermedio"
section: "networks"
meta:
  - label: "Alcance"
    value: "Escuela, PyME, local comercial o sede chica"
  - label: "Método"
    value: "Relevar → definir → diseñar → comprar → instalar → configurar → probar → entregar"
  - label: "Entregables"
    value: "Plano, port map, plan IP/VLAN, BOM, pruebas, runbook"
  - label: "Ver también"
    links:
      - id: "networks/06-sites/01-escuela-secundaria-bsas"
        label: "Caso: escuela secundaria de Pcia. de Buenos Aires"
      - id: "networks/09-reference/02-cableado-y-medios"
        label: "Cableado y medios"
      - id: "networks/00-start-here"
        label: "Redes: empieza aquí"
---

# 🗺️ Proyecto de red desde cero: método, entregables y aceptación

---

## 🎯 Para qué sirve este método

Para iniciar una red desde cero sin empezar por el catálogo del fabricante. Sirve para una escuela, una PyME, un local comercial o una sede chica con varias aulas, oficinas o puntos de venta.

La secuencia es siempre la misma:

> **entender → definir → diseñar → comprar → instalar → configurar → probar → entregar**

Saltear una etapa no ahorra tiempo: lo traslada al final, cuando ya está todo comprado y es más caro corregir.

---

## 🧠 Principios de diseño

1. **La marca se elige después de los requisitos**, no antes.
2. **Un solo router/firewall, un solo DHCP, un solo NAT.** Todo lo demás es switching y acceso.
3. **El cableado es infraestructura**, no un accesorio. Si está mal, todo lo demás falla.
4. **La VLAN no es seguridad**; el firewall y las ACL son los que separan.
5. **Lo que no está documentado no existe**: plano, etiquetas, port map, credenciales y backups.
6. **Diseña para el mantenimiento**, no solo para la foto de la instalación.
7. **Presupuesto con repuestos y UPS**, no solo con el equipo que “se ve”.
8. **La red debe funcionar sin internet** para los servicios locales; internet es un servicio, no la red.

---

## 📋 Fase 0 — Patrocinio, alcance y roles

Antes de tocar un cable:

| Pregunta | Entregable |
|---|---|
| ¿Quién aprueba el proyecto y el presupuesto? | Nombre, rol, criterio de aceptación |
| ¿Qué incluye y qué no? | Alcance escrito: ambientes, usuarios, servicios |
| ¿Quién administra después? | Referente TIC o soporte externo |
| ¿Quién instala y quién certifica? | Responsabilidades y fechas |
| ¿Qué restricciones hay? | Horario escolar, obra, electricidad, ISP |

Roles mínimos:

- **Patrocinador:** dirección, dueño o gerencia.
- **Responsable técnico:** diseña y valida.
- **Instalador:** cablea, rackea y etiqueta.
- **ISP:** entrega WAN, bridge, IP y soporte de último kilómetro.
- **Electricista:** tablero, puesta a tierra y UPS.

Si no hay un responsable técnico, el proyecto termina en “funciona hoy, nadie sabe por qué”.

---

## 🔍 Fase 1 — Relevamiento

El relevamiento produce datos, no opiniones.

| Área | Qué registrar |
|---|---|
| Ambientes | Planta, uso, cantidad de personas, horarios |
| Puestos | PC, notebooks, teléfonos, impresoras, cámaras |
| Tomas | Cantidad, categoría, estado, certificación |
| Distancias | Recorrido real del cable y ubicación del rack |
| Canalizaciones | Caños, bandejas, cielorraso, patios, huecos |
| Energía | Tablero, circuitos, tomas, UPS, puesta a tierra |
| Wi-Fi | Muros, interferencia, APs existentes, cobertura |
| WAN | ISP, tecnología, IP pública/CGNAT, bridge, velocidad |
| Seguridad | Accesos, rack, personas ajenas, horarios |
| Operación | Quién administra, herramientas, soporte |

Herramientas útiles: plano del edificio, cinta métrica, tester de cable, detector de paredes, notebook con Wi-Fi, cámara del teléfono para documentar.

**Salida:** plano marcado, tabla de ambientes y fotos del estado actual.

---

## 🎯 Fase 2 — Requisitos

Separa requisitos funcionales de no funcionales.

### Funcionales

- ¿Quién necesita internet y con qué dispositivo?
- ¿Qué servicios locales hay? Archivos, impresoras, laboratorio, cámaras, telefonía.
- ¿Qué aplicaciones educativas o administrativas se usan?
- ¿Se necesita Wi-Fi para alumnos, docentes, invitados o los tres?
- ¿Se necesita VPN, acceso remoto o sede-sede?

### No funcionales

| Requisito | Pregunta | Impacto |
|---|---|---|
| Capacidad | ¿Cuántos usuarios simultáneos? | APs, uplinks, firewall |
| Disponibilidad | ¿Qué pasa si falla internet? | Segundo WAN, UPS, LAN local |
| Seguridad | ¿Qué no debe verse? | VLAN, firewall, 802.1X |
| Crecimiento | ¿Cuántos ambientes más en 3 años? | Puertos, cableado, rack |
| Soporte | ¿Quién responde y en qué horario? | Marca, garantía, repuestos |
| Presupuesto | ¿CAPEX y OPEX? | Nivel de equipamiento |
| Legal/privacidad | ¿Datos de menores? ¿Registro? | Política de acceso y retención |

**Salida:** lista priorizada con criterios medibles: “Wi-Fi en 12 espacios”, “invitados aislados”, “UPS 20 minutos”, “red local sin internet”.

---

## 🧩 Fase 3 — Diseño lógico

### Topología

- **Estrella jerárquica:** borde → core → acceso. No cadena de switches.
- **Core** en el rack principal; **acceso** por planta o zona.
- **Backbone** de cobre si < 90 m; fibra si hay distancia, edificios separados o riesgo eléctrico.

### Direccionamiento

- Un bloque privado por sitio; evita `192.168.0.0/24` y `192.168.1.0/24` si hay VPN.
- Una subred por VLAN; gateway en el firewall.
- DHCP centralizado; reservas para infraestructura.
- Documenta el plan IP antes de configurar.

### VLANs

Mínimo para una escuela o PyME:

| VLAN | Uso | Regla principal |
|---:|---|---|
| 10 | Management | Solo administración |
| 20 | Dirección | Datos administrativos |
| 30 | Docentes/empleados | Internet + recursos internos |
| 40 | Alumnos/usuarios | Internet, sin administración |
| 50 | Invitados | Solo internet, aislados |
| 60 | Impresoras/IOT | Destinos específicos |
| 999 | Nativa sin uso | Evita VLAN 1 |

Ajusta la cantidad: más VLANs no es más seguro si nadie las mantiene.

### Seguridad

- Firewall stateful en el borde.
- Reglas explícitas por VLAN; denegar por defecto entre segmentos.
- Management solo desde VLAN de administración o VPN.
- Aislamiento de invitados y de clientes Wi-Fi.
- Cambio de credenciales por defecto y firmware actualizado.
- DNS filtrado si se necesita bloqueo de contenido.

### Wi-Fi

- SSIDs separados: docentes, alumnos, invitados.
- WPA2/WPA3; 802.1X si hay RADIUS y personal capacitado.
- VLAN por SSID.
- Site survey: no un AP por aula por reflejo; mide cobertura y canales.
- 5 GHz para capacidad; 2.4 GHz para legado.

**Salida:** diagrama lógico, plan IP/VLAN y matriz de reglas.

---

## 🔌 Fase 4 — Diseño físico

| Elemento | Decisión |
|---|---|
| Rack | 12–18U, cerrado, ventilado, con acceso restringido |
| Switches | Puertos suficientes + 20% de reserva; PoE para APs |
| APs | Techo/pasillo; PoE; ubicación según cobertura |
| Cableado | Cat6 cobre; exterior UV; fibra en backbone largo |
| Tomas | 2 por aula/oficina; 4 en biblioteca/lab; 1 por AP |
| Energía | Circuito dedicado, UPS, puesta a tierra |
| Etiquetas | Ambiente-punto; patch panel y cable |
| Seguridad | Rack con llave; cables fuera del alcance |

### Reglas de cableado

- 90 m de cable permanente; 100 m de canal.
- Cobre 100% (nada de CCA) y Cat6 para instalaciones nuevas.
- Keystone + patch panel; no crimpar cable sólido.
- Exterior: UV, gel-filled o armored; fibra si hay tormentas o distancia.
- Separar de eléctrico; cruzar a 90°; sellar pasos.
- Certificar y documentar cada enlace.

**Salida:** plano de recorridos, ubicación de rack/APs, lista de tomas y presupuesto de materiales.

---

## 📦 Fase 5 — BOM, compras y presupuesto

El **BOM** (Bill of Materials) debe incluir:

- firewall/router;
- core y switches de acceso;
- APs y soportes;
- patch panels, keystones, patch cords;
- cable por caja (305 m) y canalizaciones;
- rack, regletas, UPS;
- protecciones y puesta a tierra;
- etiquetas, herramientas, certificación;
- repuestos (fuente, patch cord, AP);
- licencias, garantía y soporte;
- mano de obra e imprevistos.

### Cómo comparar

| Criterio | Pregunta |
|---|---|
| CAPEX | ¿Cuánto cuesta entrar? |
| OPEX | ¿Suscripción, licencia, soporte, energía? |
| Repuestos | ¿Hay stock local? |
| Garantía | ¿Cuánto cubre y cómo se ejerce? |
| Administración | ¿CLI, web, controlador, cloud? |
| Curva de aprendizaje | ¿Quién lo va a operar? |
| Crecimiento | ¿Permite sumar VLANs, APs, puertos? |
| Seguridad | ¿Firmware, 802.1X, actualizaciones? |

No compres por “es la marca que usa la empresa grande”: compra por requisitos, soporte y presupuesto.

**Salida:** BOM aprobado, proveedores, plazos y repuestos.

---

## 🛠️ Fase 6 — Obra e instalación

1. Coordinar con dirección, mantenimiento e ISP.
2. Instalar canalizaciones y pasar cable.
3. Terminar keystones y patch panel.
4. Etiquetar ambos extremos.
5. Certificar enlaces.
6. Montar rack, switches, UPS y APs.
7. Verificar energía, tierra y PoE.
8. Limpiar y documentar fotos.

### Seguridad

- No trabajar con alumnos en el edificio.
- Usar escalera y arnés si corresponde.
- No perforar tableros eléctricos sin electricista.
- Respetar altura de cielorraso y salidas de emergencia.
- No dejar cables colgando en pasillos.

**Salida:** infraestructura física terminada y certificada.

---

## ⚙️ Fase 7 — Configuración

Orden recomendado:

1. Actualizar firmware **antes** de configurar.
2. Cambiar credenciales por defecto.
3. Definir hostname, management y NTP.
4. Configurar WAN (bridge/DHCP/PPPoE según ISP).
5. Configurar VLANs y trunks.
6. Configurar DHCP, DNS y reservas.
7. Configurar firewall y reglas entre VLANs.
8. Configurar Wi-Fi y VLAN por SSID.
9. Configurar backups automáticos.
10. Probar y ajustar.

### Backups

- Exporta configuración después de cada cambio.
- Guarda una copia fuera del equipo.
- Documenta versión de firmware y fecha.
- Prueba restaurar en un equipo de repuesto si es posible.

**Salida:** configuración funcional, backups y credenciales seguras.

---

## ✅ Fase 8 — Pruebas y aceptación

| Prueba | Criterio |
|---|---|
| Cobre | Todos los enlaces certificados; sin fallas de wiremap |
| VLAN | Cada puerto entrega la VLAN correcta |
| DHCP | IP/gateway/DNS correctos por VLAN |
| Firewall | Alumnos no alcanzan administración; invitados solo internet |
| Wi-Fi | Cobertura en aulas/pasillos; roaming sin cortes |
| Capacidad | Prueba de velocidad y concurrencia razonable |
| UPS | Corte simulado; equipos críticos siguen |
| Backbone | Sin saturación ni errores; fibra si aplica |
| Documentación | Plano, port map y runbook actualizados |

La aceptación se firma con evidencia: capturas, informes de tester, fotos y pruebas repetibles.

---

## 📋 Fase 9 — Entrega y operación

Entregables mínimos:

- plano de la red y ubicación de equipos;
- inventario con marca, modelo, serie y firmware;
- port map (puerto ↔ ambiente ↔ VLAN);
- plan IP/VLAN;
- credenciales en gestor seguro;
- backups de configuración;
- procedimiento de alta/baja de usuarios;
- runbook de incidentes;
- contactos de ISP, proveedor y soporte;
- capacitación al referente.

### Operación

- Revisar firmware y backups cada trimestre.
- Revisar UPS y baterías.
- Revisar logs y capacidad.
- Documentar cada cambio.
- No compartir la cuenta de administración.

---

## 🧯 Riesgos típicos y mitigación

| Riesgo | Mitigación |
|---|---|
| Comprar antes de relevar | Diseño y BOM aprobados primero |
| ISP sin bridge/IP pública | Confirmar antes; documentar doble NAT/CGNAT |
| Cableado sin certificar | Tester y informe por enlace |
| Wi-Fi insuficiente | Site survey y APs suficientes |
| Sin UPS | Proteger firewall, core y switches |
| Sin documentación | Port map y backups desde el día 1 |
| Sin responsable | Designar referente y soporte |
| Obra en horario escolar | Vacaciones/fin de semana |
| Crecimiento no previsto | 20% de puertos y cable de reserva |

---

## 📋 Empezar mañana: checklist mínimo

- [ ] Plano del edificio y lista de 12 espacios.
- [ ] Medir recorridos y ubicar rack.
- [ ] Confirmar ISP, coaxil, bridge/IP y velocidad.
- [ ] Definir VLANs y plan IP.
- [ ] Elegir topología (core + acceso por planta).
- [ ] Hacer BOM con cable, tomas, APs, UPS y rack.
- [ ] Presupuestar obra y certificación.
- [ ] Acordar fecha de obra sin alumnos.
- [ ] Documentar antes de configurar.
- [ ] Probar y firmar aceptación.

---

## 🔗 Referencias internas

- [Caso: escuela secundaria de Pcia. de Buenos Aires](/learning-sys-admin-guides-web/networks/06-sites/01-escuela-secundaria-bsas/)
- [Cableado y medios](/learning-sys-admin-guides-web/networks/09-reference/02-cableado-y-medios/)
- [Redes: empieza aquí](/learning-sys-admin-guides-web/networks/00-start-here/)
- [VLAN 802.1Q](/learning-sys-admin-guides-web/networks/02-switching/01-vlans/)
- [Segmentación de red](/learning-sys-admin-guides-web/guides/network_segmentation/)
- [Diagnóstico de cables](/learning-sys-admin-guides-web/guides/cable_diagnostics/)
