# 📋 Inventario Completo de Placeholders - SAFT Summer Clinic Landing

**Última actualización:** Junio 2026  
**Total de placeholders:** 18 activos  
**Ubicación del código:** `client/src/pages/Home.tsx`

---

## 🎬 BLOQUE 1: HERO (Línea 74)

### HERO_IMAGE
- **Tipo:** Fotografía horizontal
- **Ubicación en página:** Lado derecho del Hero (desktop), debajo en móvil
- **Dimensiones recomendadas:** 16:9 (ej: 800x450px, 1200x675px)
- **Contexto:** Foto principal del Summer Clinic mostrando jugadores en acción o grupo
- **Especificaciones técnicas:**
  - Contenedor: `h-72 md:h-80` (288px móvil, 320px desktop)
  - Relación de aspecto: Horizontal/Landscape
  - Formato: JPG o WebP
  - Peso máximo: 500KB (optimizado)
- **Línea en código:** 74
- **Cómo reemplazar:** Cambiar etiqueta `📸 HERO_IMAGE` por URL de imagen o ruta local

---

## 🏃 BLOQUE 2: PROBLEMA (Línea 142)

### TRAINING_IMAGE_1
- **Tipo:** Fotografía horizontal
- **Ubicación en página:** Lado derecho de la sección "Septiembre no empieza en septiembre"
- **Dimensiones recomendadas:** 16:9 (ej: 800x450px, 1200x675px)
- **Contexto:** Foto de entrenamientos en acción, jugadores trabajando en el campo
- **Especificaciones técnicas:**
  - Contenedor: `h-64 md:h-80` (256px móvil, 320px desktop)
  - Relación de aspecto: Horizontal/Landscape
  - Formato: JPG o WebP
  - Peso máximo: 500KB
- **Línea en código:** 142
- **Nota:** Esta imagen debe mostrar trabajo intenso, concentración, mejora

---

## 🎯 BLOQUE 5: DIFERENCIAL (Línea 200)

### TRAINING_IMAGE_2
- **Tipo:** Fotografía horizontal
- **Ubicación en página:** Lado izquierdo de "Tu hijo o hija no será uno más"
- **Dimensiones recomendadas:** 16:9 (ej: 800x450px, 1200x675px)
- **Contexto:** Foto de grupo reducido, interacción entre jugadores y entrenador
- **Especificaciones técnicas:**
  - Contenedor: `h-72 md:h-80` (288px móvil, 320px desktop)
  - Relación de aspecto: Horizontal/Landscape
  - Formato: JPG o WebP
  - Peso máximo: 500KB
- **Línea en código:** 200
- **Nota:** Enfatizar atención individualizada, grupos pequeños

---

## 🎥 BLOQUE 6: TESTIMONIOS EN VÍDEO (Líneas 249-252)

### PARENT_VIDEO_1
- **Tipo:** Vídeo (testimonio de padre)
- **Ubicación en página:** Primera tarjeta de testimonios
- **Duración recomendada:** 30-60 segundos
- **Contexto:** Padre hablando sobre la experiencia de su hijo/a en SAFT
- **Especificaciones técnicas:**
  - Contenedor: `h-56` (224px)
  - Formato: MP4, WebM
  - Resolución: 1080p mínimo
  - Peso máximo: 10MB
  - Ratio: 9:16 (vertical) o 16:9 (horizontal)
- **Línea en código:** 249
- **Contenido esperado:** Testimonio genuino sobre confianza, mejora, experiencia positiva

### PARENT_VIDEO_2
- **Tipo:** Vídeo (testimonio de padre)
- **Ubicación en página:** Segunda tarjeta de testimonios
- **Duración recomendada:** 30-60 segundos
- **Contexto:** Otro padre compartiendo su perspectiva
- **Especificaciones técnicas:** Idénticas a PARENT_VIDEO_1
- **Línea en código:** 250
- **Contenido esperado:** Diferente perspectiva, ej: sobre atención individualizada, resultados

### PLAYER_VIDEO_1
- **Tipo:** Vídeo (testimonio de jugador)
- **Ubicación en página:** Tercera tarjeta de testimonios
- **Duración recomendada:** 30-60 segundos
- **Contexto:** Jugador/a hablando sobre su experiencia
- **Especificaciones técnicas:** Idénticas a PARENT_VIDEO_1
- **Línea en código:** 251
- **Contenido esperado:** Jugador joven explicando qué aprendió, cómo mejoró

### PLAYER_VIDEO_2
- **Tipo:** Vídeo (testimonio de jugador)
- **Ubicación en página:** Cuarta tarjeta de testimonios
- **Duración recomendada:** 30-60 segundos
- **Contexto:** Otro jugador/a compartiendo su experiencia
- **Especificaciones técnicas:** Idénticas a PARENT_VIDEO_1
- **Línea en código:** 252
- **Contenido esperado:** Diferente edad/nivel, ej: sobre confianza, técnica, mentalidad

---

## 👥 BLOQUE 7: AUTORIDAD SAFT - FOTO PANORÁMICA (Línea 284)

### GROUP_PHOTO_FULL_WIDTH
- **Tipo:** Fotografía panorámica (ancho completo)
- **Ubicación en página:** Sección "Más de 1.000 jugadores han pasado por SAFT"
- **Dimensiones recomendadas:** 21:9 o 16:9 (ej: 1400x600px, 1600x900px)
- **Contexto:** Foto grande del grupo completo de jugadores, equipo, o evento
- **Especificaciones técnicas:**
  - Contenedor: `h-96 md:h-[500px]` (384px móvil, 500px desktop)
  - Relación de aspecto: Panorámica/Landscape
  - Ancho: 100% del contenedor
  - Formato: JPG o WebP
  - Peso máximo: 800KB
- **Línea en código:** 284
- **Nota:** Esta es la imagen más grande de la landing. Debe ser impactante y mostrar escala

---

## 👨‍🏫 BLOQUE 8: MARC UCEDA (Líneas 306, 314)

### MARC_PORTRAIT
- **Tipo:** Fotografía profesional (retrato)
- **Ubicación en página:** Arriba en la sección de Marc Uceda
- **Dimensiones recomendadas:** 4:5 o 1:1 (ej: 400x500px, 500x500px)
- **Contexto:** Foto profesional de Marc Uceda (cabeza y hombros o retrato completo)
- **Especificaciones técnicas:**
  - Contenedor: `h-72 md:h-80` (288px móvil, 320px desktop)
  - Relación de aspecto: Vertical o cuadrada
  - Formato: JPG o WebP
  - Peso máximo: 300KB
  - Fondo: Preferiblemente neutro o con contexto profesional
- **Línea en código:** 306
- **Nota:** Foto profesional, de calidad, que inspire confianza

### MARC_COACHING
- **Tipo:** Fotografía (Marc entrenando)
- **Ubicación en página:** Debajo de MARC_PORTRAIT
- **Dimensiones recomendadas:** 16:9 (ej: 800x450px, 1200x675px)
- **Contexto:** Foto de Marc Uceda entrenando, dirigiendo, en acción
- **Especificaciones técnicas:**
  - Contenedor: `h-64` (256px)
  - Relación de aspecto: Horizontal/Landscape
  - Formato: JPG o WebP
  - Peso máximo: 400KB
- **Línea en código:** 314
- **Nota:** Mostrar a Marc en contexto de entrenamiento, liderazgo, trabajo con jugadores

---

## 🌟 BLOQUE 9: HISTORIAS REALES (Líneas 359, 364, 367, 370)

### PLAYER_IMAGE_1, PLAYER_IMAGE_2, PLAYER_IMAGE_3
- **Tipo:** Fotografía de jugador (retrato o acción)
- **Ubicación en página:** Tarjetas de "Historias reales de jugadores" (3 tarjetas)
- **Dimensiones recomendadas:** 4:5 o 1:1 (ej: 400x500px, 500x500px)
- **Contexto:** Foto de cada jugador/a cuya historia se cuenta
- **Especificaciones técnicas:**
  - Contenedor: `h-48` (192px)
  - Relación de aspecto: Vertical o cuadrada
  - Formato: JPG o WebP
  - Peso máximo: 250KB cada una
- **Línea en código:** 359 (iteración con {idx})
- **Nota:** Fotos claras, profesionales, que muestren al jugador de forma positiva

### PLAYER_NAME_1, PLAYER_NAME_2, PLAYER_NAME_3
- **Tipo:** Texto (nombre del jugador)
- **Ubicación en página:** Debajo de cada foto en tarjetas de historias
- **Contenido esperado:** Nombre completo o nombre + apellido
- **Especificaciones técnicas:**
  - Formato: Texto plano
  - Máximo: 30 caracteres
  - Ejemplo: "Juan García" o "María López"
- **Línea en código:** 364 (iteración)
- **Nota:** Nombres reales de jugadores que han participado

### PLAYER_CLUB_1, PLAYER_CLUB_2, PLAYER_CLUB_3
- **Tipo:** Texto (club/equipo del jugador)
- **Ubicación en página:** Debajo del nombre en tarjetas de historias
- **Contenido esperado:** Nombre del club o equipo
- **Especificaciones técnicas:**
  - Formato: Texto plano
  - Máximo: 40 caracteres
  - Ejemplo: "UE Cornellà" o "FC Barcelona Juvenil"
- **Línea en código:** 367 (iteración)
- **Nota:** Club actual o club donde juega/jugaba

### PLAYER_STORY_1, PLAYER_STORY_2, PLAYER_STORY_3
- **Tipo:** Texto (historia breve del jugador)
- **Ubicación en página:** Debajo del club en tarjetas de historias
- **Contenido esperado:** Breve descripción de su progreso/resultado
- **Especificaciones técnicas:**
  - Formato: Texto plano
  - Máximo: 150 caracteres
  - Ejemplo: "Recuperó confianza y mejoró su rendimiento en los últimos meses"
- **Línea en código:** 370 (iteración)
- **Nota:** Historias reales, verificables, enfocadas en beneficios (confianza, técnica, mentalidad)

---

## 🎓 BLOQUE 10: QUÉ TRABAJAMOS (Líneas 390, 391)

### TRAINING_IMAGE_3
- **Tipo:** Fotografía horizontal
- **Ubicación en página:** Lado izquierdo de "Confianza"
- **Dimensiones recomendadas:** 16:9 (ej: 800x450px, 1200x675px)
- **Contexto:** Foto que represente trabajo de confianza (jugador celebrando, seguro, etc.)
- **Especificaciones técnicas:**
  - Contenedor: `h-56` (224px)
  - Relación de aspecto: Horizontal/Landscape
  - Formato: JPG o WebP
  - Peso máximo: 400KB
- **Línea en código:** 390
- **Nota:** Debe mostrar confianza, seguridad, positividad

### TRAINING_IMAGE_4
- **Tipo:** Fotografía horizontal
- **Ubicación en página:** Lado derecho de "Toma de decisiones"
- **Dimensiones recomendadas:** 16:9 (ej: 800x450px, 1200x675px)
- **Contexto:** Foto que represente toma de decisiones (jugador pensando, analizando, eligiendo)
- **Especificaciones técnicas:**
  - Contenedor: `h-56` (224px)
  - Relación de aspecto: Horizontal/Landscape
  - Formato: JPG o WebP
  - Peso máximo: 400KB
- **Línea en código:** 391
- **Nota:** Debe mostrar inteligencia táctica, concentración, decisión

---

## 📊 RESUMEN POR TIPO

| Tipo | Cantidad | Ubicaciones |
|------|----------|-------------|
| **Fotografías Horizontales (16:9)** | 6 | HERO_IMAGE, TRAINING_IMAGE_1, 2, 3, 4 |
| **Fotografía Panorámica** | 1 | GROUP_PHOTO_FULL_WIDTH |
| **Fotografías Verticales/Retratos** | 3 | MARC_PORTRAIT, PLAYER_IMAGE_1/2/3 |
| **Vídeos (Testimonios)** | 4 | PARENT_VIDEO_1/2, PLAYER_VIDEO_1/2 |
| **Texto (Nombres)** | 3 | PLAYER_NAME_1/2/3 |
| **Texto (Clubs)** | 3 | PLAYER_CLUB_1/2/3 |
| **Texto (Historias)** | 3 | PLAYER_STORY_1/2/3 |
| **TOTAL** | **18** | - |

---

## 🔄 CÓMO REEMPLAZAR CADA PLACEHOLDER

### Para Fotografías (Imagen estática):
```jsx
// Cambiar de:
<p className="text-muted-foreground">📸 HERO_IMAGE</p>

// A:
<img src="/path/to/image.jpg" alt="Descripción" className="w-full h-full object-cover rounded-xl" />
```

### Para Vídeos:
```jsx
// Cambiar de:
<Play className="w-12 h-12 text-primary/60" />

// A:
<video controls className="w-full h-full object-cover rounded-lg">
  <source src="/path/to/video.mp4" type="video/mp4" />
</video>
```

### Para Texto:
```jsx
// Cambiar de:
<h3>PLAYER_NAME_{idx}</h3>

// A:
<h3>Juan García</h3>
```

---

## 📝 CHECKLIST DE REEMPLAZO

- [ ] HERO_IMAGE - Foto principal del Summer Clinic
- [ ] TRAINING_IMAGE_1 - Entrenamientos en acción
- [ ] TRAINING_IMAGE_2 - Grupo reducido
- [ ] TRAINING_IMAGE_3 - Confianza (celebración, seguridad)
- [ ] TRAINING_IMAGE_4 - Toma de decisiones
- [ ] GROUP_PHOTO_FULL_WIDTH - Foto panorámica del grupo
- [ ] MARC_PORTRAIT - Foto profesional de Marc
- [ ] MARC_COACHING - Marc entrenando
- [ ] PLAYER_IMAGE_1 - Foto jugador 1
- [ ] PLAYER_IMAGE_2 - Foto jugador 2
- [ ] PLAYER_IMAGE_3 - Foto jugador 3
- [ ] PLAYER_NAME_1 - Nombre jugador 1
- [ ] PLAYER_NAME_2 - Nombre jugador 2
- [ ] PLAYER_NAME_3 - Nombre jugador 3
- [ ] PLAYER_CLUB_1 - Club jugador 1
- [ ] PLAYER_CLUB_2 - Club jugador 2
- [ ] PLAYER_CLUB_3 - Club jugador 3
- [ ] PLAYER_STORY_1 - Historia jugador 1
- [ ] PLAYER_STORY_2 - Historia jugador 2
- [ ] PLAYER_STORY_3 - Historia jugador 3
- [ ] PARENT_VIDEO_1 - Testimonio padre 1
- [ ] PARENT_VIDEO_2 - Testimonio padre 2
- [ ] PLAYER_VIDEO_1 - Testimonio jugador 1
- [ ] PLAYER_VIDEO_2 - Testimonio jugador 2

---

## 💡 RECOMENDACIONES

1. **Optimización de imágenes:** Todas las imágenes deben estar optimizadas para web (máximo 500KB cada una)
2. **Consistencia visual:** Mantener un estilo fotográfico consistente (iluminación, colores, composición)
3. **Vídeos:** Asegurar que los vídeos tengan buena calidad de audio y sean verticales (9:16) para móvil
4. **Historias reales:** Usar solo jugadores que han participado realmente en SAFT
5. **Testimonios auténticos:** Los vídeos deben ser genuinos, no actuados

---

**Generado:** Junio 2026  
**Versión:** 1.0  
**Archivo:** `client/src/pages/Home.tsx`
