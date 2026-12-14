# Capítulo 8, Comunicación de emergencia

## El problema que nadie anticipa

Cuando la catástrofe golpea, la comunicación es la primera víctima. Las antenas de telefonía caen, las redes se saturan, las líneas fijas se cortan, internet desaparece. Y sin embargo, es precisamente el momento en que la comunicación se vuelve vital: saber quién está a salvo, qué hacer, adónde ir, quién necesita ayuda.

Un club que no ha estructurado sus comunicaciones antes de la crisis se encuentra a oscuras en el momento en que debería estar actuando. Los miembros que no reciben instrucciones se quedan en casa. Los equipos de campo que no retransmiten información generan duplicaciones. Los socios que no están informados no pueden ayudar.

Este capítulo expone la arquitectura completa de comunicación de un club rotario en modo catástrofe. Todo lo descrito aquí se prepara en tiempos de paz.

---

## Los tres flujos de comunicación

La comunicación de un club en una crisis fluye en tres direcciones. Cada una tiene sus propios destinatarios, su propio ritmo y sus propios canales.

### Flujo ascendente: del club al distrito y a RI

El club retransmite información hacia arriba en su jerarquía Rotary. Es el flujo que activa la ayuda externa, la Subvención de Respuesta ante Catástrofes (DRG), la movilización de los clubes vecinos, la activación de los RAGs.

| Elemento | Detalle |
|---|---|
| **Destinatarios** | Gobernador del distrito, DRO, DRFC, DNA-RAG |
| **Contenido** | Situación sobre el terreno, necesidades identificadas, recursos disponibles, solicitudes de ayuda |
| **Formato** | SITREP estructurado (véase capítulo 24) |
| **Frecuencia** | Cada 6 horas en fase aguda (H+0 a H+72), luego diaria, luego semanal (cadencia armonizada con cap. 00) |
| **Canal principal** | Correo electrónico + grupo de WhatsApp del distrito |
| **Canal de respaldo** | Llamada telefónica directa al DRO |

**Regla fundamental:** El distrito no puede ayudar con lo que no conoce. Un club silencioso es un club olvidado. Aunque no disponga de todos los datos, envíe un primer mensaje en un plazo de 6 horas: «Estamos afectados, esto es lo que sabemos, esto es lo que todavía no sabemos».

### Flujo descendente: del club a sus miembros

El club transmite instrucciones a sus miembros. Es el flujo que moviliza a los voluntarios y organiza la acción.

| Elemento | Detalle |
|---|---|
| **Destinatarios** | Todos los miembros del club |
| **Contenido** | Alerta inicial, instrucciones de acción, puntos de encuentro, rotaciones |
| **Formato** | Mensajes cortos y directos, call-down list |
| **Frecuencia** | Continua en fase aguda, luego 2x/día |
| **Canal principal** | Árbol de llamadas telefónicas (call-down list) + WhatsApp |
| **Canal de respaldo** | SMS de grupo, mensajero físico |

**Regla fundamental:** La información descendente debe ser inequívoca. Un mensaje, una fuente autorizada (el Coordinador de Catástrofes o su suplente). Los miembros no deben recibir instrucciones contradictorias de dos personas diferentes.

### Flujo lateral: del club a los socios

El club se comunica con las organizaciones locales, el ayuntamiento, la Cruz Roja, los bomberos, las ONG, los medios. Es el flujo que evita las duplicaciones y construye la coordinación.

| Elemento | Detalle |
|---|---|
| **Destinatarios** | Autoridades locales, ONG socias, medios, donantes |
| **Contenido** | Capacidades del club, acciones en curso, necesidades de coordinación |
| **Formato** | Según el interlocutor: verbal (reunión de coordinación), escrito (correo electrónico/mensaje), formal (comunicado de prensa) |
| **Frecuencia** | Diaria con los socios operativos, semanal con los medios y los donantes |
| **Canal principal** | Reunión de coordinación + correo electrónico |
| **Canal de respaldo** | Llamada telefónica directa |

**Regla fundamental:** Designe un único agente de enlace para cada socio principal. El ayuntamiento tiene un contacto Rotary identificado. La Cruz Roja también. Los bomberos también. Sin comunicación difusa: un contacto, un interlocutor.

---

<!-- pagebreak -->

## Los tres niveles de información

Toda la información que circula en un club en crisis se reparte en tres niveles. Mezclar estos niveles ahoga al terreno en informes estratégicos y priva a la dirección de datos operativos.

### Nivel 1, Operativo (terreno)

| Característica | Detalle |
|---|---|
| **Quién** | Equipos de campo, voluntarios, evaluadores, jefes de equipo |
| **Frecuencia** | Continua, tiempo real |
| **Formato** | Mensajes cortos: NOMBRE, UBICACIÓN, SITUACIÓN, NECESIDADES, ACCIÓN |
| **Canal** | Grupo de WhatsApp de campo, walkie-talkie |
| **Ejemplo** | «MARTIN, Escuela Sur: 45 familias, agua insuficiente, necesidad de 500L antes de las 18 h» |

### Nivel 2, Táctico (coordinación)

| Característica | Detalle |
|---|---|
| **Quién** | Coordinador de Catástrofes, jefes de equipo, responsables de logística/finanzas/comunicaciones |
| **Frecuencia** | 2-3 veces al día |
| **Formato** | Mini-SITREP: resumen de los informes de campo, decisiones tomadas, instrucciones |
| **Canal** | WhatsApp de la célula de crisis, correo electrónico |
| **Ejemplo** | «Actualización de las 14 h: 3 PODs activos, 280 familias atendidas, existencias de agua críticas, reabastecimiento pedido para las 16 h, equipo de noche confirmado 6 personas» |

### Nivel 3, Estratégico (dirección y exterior)

| Característica | Detalle |
|---|---|
| **Quién** | Presidente del club, distrito (DG, DRO), RI, donantes, medios |
| **Frecuencia** | Una vez al día o menos |
| **Formato** | SITREP formal, comunicado de prensa, informe a donantes |
| **Canal** | Correo electrónico, sitio web, redes sociales |
| **Ejemplo** | SITREP completo con cifras consolidadas, necesidades financieras, plan de acción para las próximas 48h |

**Regla de oro:** La información sube en bruto, baja sintetizada. El terreno envía los hechos tal como son. La coordinación filtra, contrasta, sintetiza. La dirección comunica el panorama general.

---

## Arquitectura de emergencia de WhatsApp

WhatsApp es la herramienta de comunicación de emergencia de facto en la mayoría de los países. Funciona en redes degradadas (basta un SMS de datos), permite texto, voz, foto, geolocalización. Pero mal estructurado, se convierte en un infierno de notificaciones inútiles.

### Los 5 grupos a crear ANTES de la catástrofe

Cree estos grupos ahora. No mañana. No «cuando tengamos tiempo». Ahora. Un grupo de WhatsApp vacío y listo para usar no cuesta nada. Un grupo que haya que crear durante la crisis cuesta horas.

| # | Nombre del grupo | Convención de nombres | Miembros | Administradores |
|---|---|---|---|---|
| 1 | **Célula de crisis** | `[CLUB]-CRISIS-[AÑO]` | Presidente, Coordinador, comité DRC (5-7 personas máx.) | Coordinador + Presidente |
| 2 | **Campo** | `[CLUB]-CAMPO-[EVENTO]` | Voluntarios desplegados, jefes de equipo | Jefe de equipo + Coordinador |
| 3 | **Logística** | `[CLUB]-LOGISTICA-[EVENTO]` | Responsables de almacén, transporte, aprovisionamiento | Responsable de logística |
| 4 | **Comunicaciones externas** | `[CLUB]-COMEXT-[EVENTO]` | Responsable de comunicación, presidente, enlace con medios | Responsable de comunicación |
| 5 | **Todos los miembros** | `[CLUB]-INFO-CATASTROFE` | Todos los miembros del club | Coordinador + Presidente |

**Ejemplos concretos:**
- `ROTARY-LYON-SUR-CRISIS-2026`
- `ROTARY-LYON-SUR-CAMPO-INUNDACION-DIC2026`
- `ROTARY-LYON-SUR-INFO-CATASTROFE`

### Reglas de administración a fijar en cada grupo

Al crear el grupo, fije el siguiente mensaje (adapte el nombre):

```
REGLAS — [NOMBRE DEL GRUPO]

1. RESERVADO PARA COMUNICACIONES OPERATIVAS
2. FORMATO: NOMBRE — UBICACIÓN: mensaje
   Ej: «DUPONT — Sector norte: distribución completa, 120 familias atendidas»
3. PROHIBIDO:
   - Rumores no verificados
   - Mensajes personales / fuera de tema
   - Fotos de víctimas identificables
   - Reenvío de mensajes no autorizado
4. EMERGENCIA VITAL: LLAMAR directamente (no mensaje de texto)
5. ADMINISTRADORES: [Nombre 1], [Nombre 2]
```

### Grupo 5: canal de información, no de discusión

El grupo «Todos los miembros» es crítico y mal gestionado por la mayoría de los clubes. **No** es un foro de discusión. Es un canal de difusión. Configúrelo como «solo los administradores pueden publicar». Los miembros reciben la información oficial del club sin el ruido de 30 personas comentando, preguntando, compartiendo rumores.

Si los miembros quieren hacer preguntas u ofrecer ayuda, contactan directamente al Coordinador por mensaje privado.

---

## Canales de respaldo: cuando el móvil cae

Un plan de comunicación que descansa únicamente en la red móvil es un plan que fallará en las catástrofes más graves, precisamente aquellas en las que la comunicación es más vital.

### Jerarquía de degradación

| Nivel de degradación | Lo que sigue funcionando | Acción |
|---|---|---|
| **Red saturada** (llamadas bloqueadas, datos lentos) | SMS (priorizado en la red), texto de WhatsApp (poco ancho de banda) | Pasar a solo SMS. Sin fotos, sin vídeos, sin llamadas. |
| **Datos móviles cortados** (sin internet) | SMS, llamadas de voz (si las antenas funcionan) | Activar la call-down list telefónica. SMS de grupo para instrucciones cortas. |
| **Red móvil totalmente caída** | Radio (PMR446, aficionados), teléfono satelital | Pasar a los walkie-talkies para la coordinación local. Teléfono satelital para el enlace con el distrito. |
| **Sin infraestructura de comunicación** | Mensajeros físicos, notas en papel | Desplegar mensajeros entre los equipos. Usar formularios de mensaje en papel estandarizados. |

### SMS: el canal más resiliente

El SMS utiliza el canal de señalización de la red móvil, no el canal de datos. Cuando 10 000 personas intentan llamar simultáneamente y saturan la red, los SMS a menudo siguen pasando, con retraso, pero pasan.

**Preparación:**
- Cree una lista de difusión de SMS en su teléfono con todos los miembros del club
- Redacte 3 mensajes SMS preformateados y guárdelos como borradores:

```
ALERTA 1 — Activación:
«ROTARY [CIUDAD] ALERTA. Catástrofe de tipo [TIPO].
Reunión en [UBICACIÓN] a las [HORA]. Confirma por SMS 'OK'.
Si no localizable, contacta a [NOMBRE] al [NÚMERO].»

ALERTA 2 — Cancelación:
«ROTARY [CIUDAD]: SIN activación del club.
Quédate en casa. Protege a tu familia.
Espera instrucciones.»

ALERTA 3 — Actualización de situación:
«ROTARY [CIUDAD] — Actualización [HORA]:
[SITUACIÓN en 20 palabras máx.].
Próximas instrucciones a las [HORA].»
```

### WhatsApp en modo degradado

Incluso cuando la red está lenta, el texto de WhatsApp a menudo pasa. Algunas reglas:
- **Desactive la descarga automática de medios** (ajustes > almacenamiento y datos)
- **Envíe solo texto**, sin fotos, sin notas de voz, sin vídeos
- **Mensajes cortos**: 3 líneas máximo
- **WhatsApp funciona por WiFi**: si hay un punto de acceso disponible (generador + router), funciona sin red móvil

### Radio: PMR446 y radioafición

Los walkie-talkies PMR446 (sin licencia en Europa) tienen un alcance de 1 a 5 km en terreno abierto. Son el medio de coordinación local cuando todo lo demás está caído.

| Equipo | Alcance | Licencia | Coste | Uso |
|---|---|---|---|---|
| Walkie-talkie PMR446 | 1-5 km | Ninguna | 30-80 EUR por par | Coordinación local de campo |
| Radio de aficionado VHF/UHF | 10-50 km (vía repetidores) | Licencia requerida | 100-300 EUR | Comunicación local a regional |
| Radio de aficionado HF | Nacional a global | Licencia requerida | 300-1000 EUR | Cuando todo está caído |
| Teléfono satelital (Iridium, Thuraya) | Global | Ninguna | 500-1500 EUR + suscripción | Enlace distrito/RI desde zona aislada |

**Acción concreta:** El club debe poseer al menos 4 walkie-talkies PMR446 cargados, almacenados en los locales del club con pilas de repuesto. Si un miembro es radioaficionado con licencia, desígnelo como responsable de comunicaciones de respaldo y formalice su función.

**Consejo:** Los radioaficionados locales suelen estar organizados en una red de emergencia (ADRASEC en Francia, ARES en EE. UU.). El contacto con esta red es un activo de primer orden, un solo radioaficionado puede restablecer el enlace entre su club y el mundo exterior cuando todo lo demás está muerto.

### Internet satelital: Starlink

Un teléfono satelital (Iridium, Thuraya) restablece la voz y los SMS lentos. No restablece internet. Sin embargo, desde 2022, internet es a menudo exactamente lo que se necesita: para coordinarse por mensajería, compartir un mapa de daños, enviar fotos a un donante, recibir una transferencia, mantener una videollamada con el distrito. Ese es el papel de internet satelital de órbita terrestre baja, del que **Starlink** es hoy el actor dominante.

En las zonas de catástrofe recientes, Starlink se ha convertido en una herramienta importante de reconexión. Tras la erupción que cortó el único cable submarino de Tonga en enero de 2022, SpaceX donó cincuenta terminales al gobierno, junto con los medios satelitales movilizados por otros operadores. En **Mayotte**, tras el ciclón Chido en diciembre de 2024, el Estado francés desplegó doscientas antenas Starlink, suministradas gratuitamente durante tres meses, para reabrir puntos de acceso wifi (llamadas, SMS, internet) en los ayuntamientos y los municipios siniestrados. En **Estados Unidos**, tras el huracán Helene (septiembre de 2024), miles de terminales se enviaron a los condados afectados y se instalaron en edificios públicos, ayuntamientos y parques de bomberos; el servicio incluso activó un modo de alerta de emergencia y de SMS directamente a los teléfonos (Direct to Cell), bajo autorización reglamentaria excepcional, mientras casi tres cuartas partes de las antenas de telefonía estaban caídas. Cada vez más autoridades integran ahora este tipo de conectividad en sus planes de comunicación de emergencia.

Un terminal portátil, el **Starlink Mini**, cabe en una mochila (alrededor de 1,2 kg, el tamaño de un libro grande). Es el modelo relevante para un club: deslícelo en un vehículo, despliéguelo en unos minutos en un trozo de cielo despejado.

| Criterio | Starlink Mini | Teléfono satelital (Iridium) |
|---|---|---|
| Servicio restablecido | Internet de banda ancha (50-200 Mbps) | Voz + SMS lento únicamente |
| Coste del terminal | ~300-500 EUR | 500-1500 EUR |
| Suscripción | Desde ~50 EUR/mes, **pausable** mes a mes | Suscripción + minutos facturados |
| Alimentación | 15-40 vatios (USB-C, batería, solar, generador) | Batería interna |
| Alcance | Global (donde el servicio esté autorizado) | Global |
| Tiempo hasta el servicio | Unos minutos | Inmediato |

**Acción concreta:** Si el presupuesto del club lo permite, un terminal Starlink Mini con una batería portátil (una estación de 300 Wh da de 8 a 9 horas de autonomía) y un pequeño panel solar forma el puesto de mando digital del club en una zona de catástrofe. La suscripción «roaming» puede suspenderse fuera de los períodos de emergencia: solo paga cuando lo necesita. A falta de una compra, identifique de antemano quién, en su red (una empresa, el ayuntamiento, un club vecino), ya posee un terminal que pueda movilizarse.

**Precaución — no dependa de un único proveedor.** Starlink es un servicio comercial privado. Requiere electricidad continua, no está autorizado en todos los países, y su operador puede decidir unilateralmente restringir o cortar el servicio, como quedó documentado en el contexto del conflicto ucraniano. El servicio gratuito ofrecido a las víctimas del huracán Helene también pasó automáticamente a una suscripción de pago al cabo de treinta días, algo que los observadores juzgaron engañoso. Starlink es un acelerador tremendo, no una red de seguridad: viene **además de** la radio y los teléfonos satelitales, nunca **en lugar de** ellos. Existe una alternativa para las organizaciones humanitarias, el terminal **BGAN (Inmarsat)**, del tamaño de un portátil, mucho más lento (hasta ~500 kbps) y mucho más caro por unidad de datos, pero con tarifas dedicadas al trabajo de socorro y una reputación de robustez.

### Mensajeros físicos: el último recurso

Cuando nada electrónico funciona, todavía quedan las piernas. El sistema de mensajeros físicos utiliza formularios de papel estandarizados:

**FORMULARIO DE MENSAJE DE EMERGENCIA, Club Rotario de [CIUDAD]**

| Campo | A rellenar |
|---|---|
| Mensaje n.º | _________ |
| Fecha | ___ / ___ / ______ |
| Hora de envío | ___ h ___ |
| De | ____________________________________________ |
| A | ____________________________________________ |
| Vía mensajero | ____________________________________________ |
| Prioridad | ☐ URGENTE ☐ NORMAL |
| Mensaje | ____________________________________________ |
| | ____________________________________________ |
| | ____________________________________________ |
| Respuesta solicitada | ☐ SÍ ☐ NO |
| Hora de recepción | ___ h ___ |
| Recibido por | ____________________________________________ |
| Firma | ____________________________________________ |

Imprima 50 copias de este formulario y almacénelas en el kit de comunicación del club.

---

## Redes sociales: prepárese en tiempos de paz

Las redes sociales son un canal estratégico, no operativo. Sirven para informar al público general, a los donantes, a los medios y a la comunidad rotaria ampliada. No sirven para coordinar el terreno.

### Cuentas a preconfigurar

| Plataforma | Uso en catástrofe | Configuración requerida |
|---|---|---|
| **Facebook** (página del club) | Anuncios públicos, llamamientos a donaciones, fotos de acciones | 2 administradores mínimo, información de contacto al día, portada de espera lista |
| **Instagram** | Fotos de campo (con consentimiento), visibilidad | 2 administradores, banco de imágenes Rotary listo |
| **X / Twitter** | Mensajes cortos en tiempo real, retransmisión de información oficial | 2 administradores, hashtags predefinidos |
| **LinkedIn** | Llamamientos a competencias profesionales y donaciones | Página del club con administradores identificados |

### La regla del mínimo de 2 administradores

Cada cuenta de redes sociales del club debe tener **al menos 2 administradores** con credenciales completas (correo electrónico y contraseña). Razones:
- Si un administrador resulta afectado por la catástrofe, el otro puede publicar
- Si un administrador es ilocalizable, el otro puede actuar
- En caso de pirateo, el segundo administrador puede recuperar la cuenta

Almacene las credenciales en un documento compartido seguro (gestor de contraseñas del club) Y en papel en casa del Coordinador.

### Mensajes preredactados

Prepare tres plantillas listas para publicar:

**Plantilla 1, Alerta inicial:**
> Nuestra comunidad ha sido afectada por [TIPO DE CATÁSTROFE]. El Club Rotario de [CIUDAD] está activando su respuesta de emergencia. Nuestros miembros están a salvo y se movilizan para ayudar a las personas afectadas. Más información a continuación. #RotaryResponde #[Ciudad]

**Plantilla 2, Llamada a la acción:**
> El Club Rotario de [CIUDAD] está distribuyendo [QUÉ] en [DÓNDE]. Necesitamos [NECESIDAD ESPECÍFICA]. Para ayudar: [ENLACE O CONTACTO]. Cada contribución cuenta. #RotaryResponde

**Plantilla 3, Informe de actualización:**
> Día [X] de nuestra respuesta a [CATÁSTROFE]. Balance: [CIFRAS CLAVE, familias ayudadas, comidas servidas, kits distribuidos]. Gracias a nuestros socios [NOMBRES] y a todos los donantes. La respuesta continúa. #RotaryResponde

### Lo que NUNCA hay que publicar

| Prohibido | Razón |
|---|---|
| Fotos de víctimas identificables sin consentimiento | Dignidad humana, responsabilidad legal |
| Cifras no verificadas | Credibilidad del club, posible pánico |
| Críticas a las autoridades u otras organizaciones | Coordinación comprometida, reputación |
| Llamamientos directos a donaciones en efectivo en redes sociales | Riesgo de fraude, sin trazabilidad |
| Ubicación precisa de existencias o puntos de distribución aún no abiertos | Riesgo de saqueo, seguridad |

---

## Protocolo de verificación de la información

En una catástrofe, los rumores se propagan más rápido que el agua. Un rotario que retransmite información falsa causa más daño que un rotario que no dice nada. Establezca la regla de las 3 fuentes.

### Matriz de verificación

| Fuentes concordantes | Acción |
|---|---|
| 3 fuentes independientes concordantes | Retransmitir con confianza |
| 2 fuentes concordantes, falta 1 | Retransmitir con la nota «por confirmar» |
| Una sola fuente, o fuentes contradictorias | **NO retransmitir.** Verificar sobre el terreno. |
| Ninguna fuente verificable | **BLOQUEAR.** Señalar como posible rumor. |

### Los 3 tipos de fuentes

| Tipo | Ejemplos | Fiabilidad |
|---|---|---|
| **Primaria (terreno)** | Voluntario Rotary in situ, miembro que lo vio con sus propios ojos | Alta |
| **Oficial** | Protección Civil, prefectura, ayuntamiento, bomberos | Alta |
| **Contrastada** | Otra ONG, medio fiable, testigo independiente | Media a alta |

**En la práctica:** Cuando un miembro envía un mensaje «He oído que el puente está cortado», la respuesta del Coordinador es: «¿Fuente? ¿Viste el puente? ¿Quién te lo dijo?». Mientras la información no esté verificada, no circula por los canales del club.

---

## Calendario de distribución del SITREP

El SITREP (Situation Report) es el documento formal que estructura la comunicación ascendente y estratégica. Su calendario de distribución sigue las fases de la respuesta.

| Fase | Período | Frecuencia del SITREP | Destinatarios |
|---|---|---|---|
| Alerta / primera respuesta | H+0 a H+72 | Cada 6 horas | Comité DRC, distrito (DRO, DG) |
| Respuesta activa | Día 4 a 14 | 1x/día (18 h) | Comité, distrito, donantes |
| Estabilización | Día 15 a 30 | Cada 3 días | Distrito, donantes, miembros |
| Reconstrucción | Día 31+ | 1x/semana (viernes) | Todos |
| Cierre | Fin de la misión | SITREP final único | Todos + archivado |

---

## Kit de comunicación de emergencia

Prepare una maleta física, almacenada en los locales del club, que contenga todo lo necesario para comunicarse en modo degradado. Revísela trimestralmente.

| Artículo | Cantidad | Notas |
|---|---|---|
| Walkie-talkies PMR446 | 4 mínimo | Cargados, con pilas de repuesto |
| Batería externa | 2 × 20 000 mAh | Cargada |
| Cargador solar portátil | 1 | Probado y funcional |
| Formularios de mensaje de emergencia en papel | 50 copias | Preimpresos |
| Marcadores permanentes | 4 | |
| Bloc de notas impermeable | 1 | |
| Call-down list plastificada | 2 copias | Al día |
| Directorio de contactos externos plastificado | 2 copias | Al día |
| Mapa local impreso | 1 | Independiente del GPS |
| Llave USB | 1 | Contiene: plantillas SITREP, logos Rotary, contactos, plan del club |
| Silbato | 2 | Para señalar la posición |

---

<!-- pagebreak -->

## Checklist de preparación anual, Comunicación

A completar al inicio del año rotario (julio-septiembre):

- [ ] Todos los números y correos electrónicos de la call-down list verificados y al día
- [ ] Árbol de llamadas probado con un simulacro real (cronometrado)
- [ ] 5 grupos de WhatsApp de emergencia creados / verificados (miembros al día, reglas fijadas)
- [ ] Grupo «Todos los miembros» configurado en modo solo administradores
- [ ] Walkie-talkies recargados y probados
- [ ] Batería externa y cargador solar recargados
- [ ] Formularios de mensaje en papel reabastecidos
- [ ] Plantillas de alerta SMS redactadas y guardadas como borradores
- [ ] Cuentas de redes sociales verificadas (2 administradores, credenciales al día)
- [ ] Mensajes de redes sociales preredactados actualizados
- [ ] Plantillas SITREP actualizadas en llave USB y nube
- [ ] Listas de distribución de correo electrónico probadas (envío de prueba)
- [ ] Formación de 30 minutos para los nuevos miembros sobre el protocolo de comunicación
- [ ] Contacto con radioaficionado local verificado (si procede)

> **La comunicación de emergencia no va de tecnología. Va de disciplina.** El mejor teléfono satelital del mundo es inútil si nadie sabe qué decir, a quién, en qué formato. El sistema más básico, un mensajero con un formulario de papel, funciona perfectamente si el protocolo es claro, practicado y respetado. Invierta en procedimientos antes de invertir en equipamiento.
