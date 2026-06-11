# 📐 Especificaciones de Pixelaje - SAFT Summer Clinic Landing

**Versión:** Final  
**Fecha:** 11 de Junio 2026  
**Objetivo:** Dimensiones exactas para fotos y vídeos sin descuadrar arquitectura responsive

---

## 🎯 Resumen Ejecutivo

La landing está construida con:
- **Container máximo:** 1280px (desktop) + 2rem padding (4rem total)
- **Ancho útil desktop:** 1240px
- **Ancho útil tablet (640px+):** 608px - 3rem = ~605px
- **Ancho útil móvil:** 100% - 2rem = ~358px (iPhone 12/13)

**Regla de oro:** Todas las imágenes deben ser **cuadradas o panorámicas** (nunca verticales). Los vídeos deben ser **16:9** (estándar web).

---

## 📊 Breakpoints Tailwind (Proyecto)

```
Mobile:     < 640px   (default)
Tablet:     640px     (@media min-width: 640px)
Desktop:    1024px    (@media min-width: 1024px)
```

---

## 🖼️ FOTOS - Especificaciones Completas

### 1. **GROUP_PHOTO_MAIN** (Bloque 2: Foto Panorámica)
**Ubicación:** Bloque de autoridad grupal  
**Contenedor CSS:** `h-96 md:h-[500px]` (384px móvil, 500px desktop)  
**Aspecto:** Panorámica (16:9 recomendado)

| Dispositivo | Altura | Ancho Útil | Resolución Recomendada | Peso Máximo |
|-------------|--------|-----------|----------------------|-------------|
| Móvil (375px) | 384px | 343px | 343×193px (16:9) | 150KB |
| Tablet (640px) | 384px | 576px | 576×324px (16:9) | 200KB |
| Desktop (1280px) | 500px | 1240px | 1240×698px (16:9) | 400KB |
| **Recomendado** | - | - | **1920×1080px (16:9)** | **500KB** |

**Notas:**
- Foto grupal de jugadores/as entrenando
- Transmite comunidad, confianza, magnitud
- Debe verse nítida en móvil (mínimo 576px ancho)
- Formato: JPG (compresión) o WebP (moderno)

---

### 2. **MARC_PLAYING_PROFESSIONAL** (Bloque 3: Marc Futbolista)
**Ubicación:** Izquierda en grid 2 columnas (lg:grid-cols-2)  
**Contenedor CSS:** `h-72 md:h-80` (288px móvil, 320px desktop)  
**Aspecto:** Cuadrado o ligeramente vertical (3:4)

| Dispositivo | Altura | Ancho Útil | Resolución Recomendada | Peso Máximo |
|-------------|--------|-----------|----------------------|-------------|
| Móvil (375px) | 288px | 343px | 343×457px (3:4) | 100KB |
| Tablet (640px) | 288px | 280px | 280×373px (3:4) | 120KB |
| Desktop (1280px) | 320px | 560px | 560×747px (3:4) | 200KB |
| **Recomendado** | - | - | **800×1067px (3:4)** | **250KB** |

**Notas:**
- Marc como futbolista profesional (foto de carrera)
- Retrato de calidad, profesional
- Debe verse bien en móvil (mínimo 280px ancho)
- Formato: JPG o WebP

---

### 3. **MARC_COACHING_PLAYERS** (Bloque 3: Marc Entrenador)
**Ubicación:** Debajo de MARC_PLAYING_PROFESSIONAL  
**Contenedor CSS:** `h-64` (256px fijo)  
**Aspecto:** Cuadrado o panorámica (1:1 o 16:9)

| Dispositivo | Altura | Ancho Útil | Resolución Recomendada | Peso Máximo |
|-------------|--------|-----------|----------------------|-------------|
| Móvil (375px) | 256px | 343px | 343×256px (4:3) | 100KB |
| Tablet (640px) | 256px | 280px | 280×256px (4:3) | 120KB |
| Desktop (1280px) | 256px | 560px | 560×256px (16:9) | 200KB |
| **Recomendado** | - | - | **800×600px (4:3)** o **960×540px (16:9)** | **250KB** |

**Notas:**
- Marc entrenando con jugadores
- Acción, movimiento, liderazgo
- Puede ser panorámica (más natural en acción)
- Formato: JPG o WebP

---

### 4. **TRAINING_IMAGE_1, 2, 3, 4** (Bloque 4: Qué Trabajamos)
**Ubicación:** Grid 2 columnas (lg:grid-cols-2)  
**Contenedor CSS:** `h-56` (224px fijo)  
**Aspecto:** Cuadrado (1:1) o panorámica (16:9)

| Dispositivo | Altura | Ancho Útil | Resolución Recomendada | Peso Máximo |
|-------------|--------|-----------|----------------------|-------------|
| Móvil (375px) | 224px | 343px | 343×224px (3:2) | 80KB |
| Tablet (640px) | 224px | 280px | 280×224px (5:4) | 100KB |
| Desktop (1280px) | 224px | 560px | 560×224px (5:2) | 150KB |
| **Recomendado** | - | - | **800×600px (4:3)** o **640×360px (16:9)** | **200KB** |

**Notas:**
- 4 imágenes: técnica, decisiones, confianza, septiembre
- Pueden ser fotos de entrenamiento o conceptuales
- Deben verse bien en grid 2x2 móvil
- Formato: JPG o WebP

---

### 5. **PLAYER_CASE_1 & PLAYER_CASE_2** (Bloque 9: Historias Reales)
**Ubicación:** Casos reales de jugadores  
**Contenedor CSS:** `h-48` (192px fijo)  
**Aspecto:** Cuadrado (1:1) o retrato (3:4)

| Dispositivo | Altura | Ancho Útil | Resolución Recomendada | Peso Máximo |
|-------------|--------|-----------|----------------------|-------------|
| Móvil (375px) | 192px | 343px | 343×192px (16:9) | 70KB |
| Tablet (640px) | 192px | 185px | 185×192px (1:1) | 80KB |
| Desktop (1280px) | 192px | 370px | 370×192px (16:9) | 120KB |
| **Recomendado** | - | - | **600×600px (1:1)** o **800×450px (16:9)** | **150KB** |

**Notas:**
- Fotos de jugadores reales (o placeholders profesionales)
- Pueden ser retratos o acciones de juego
- Deben verse claras en móvil (mínimo 185px ancho)
- Formato: JPG o WebP

---

## 🎥 VÍDEOS - Especificaciones Completas

### 1. **PARENT_VIDEO_1** (Bloque 9: Testimonio Padre)
**Ubicación:** Testimonios intercalados  
**Contenedor CSS:** `h-48` (192px móvil, escalable)  
**Aspecto:** 16:9 (estándar web)  
**Duración:** 30-60 segundos

| Dispositivo | Altura | Ancho Útil | Resolución Recomendada | Bitrate | Peso Máximo |
|-------------|--------|-----------|----------------------|---------|-------------|
| Móvil (375px) | 192px | 343px | 343×193px (16:9) | 500kbps | 3-4MB |
| Tablet (640px) | 192px | 576px | 576×324px (16:9) | 1Mbps | 5-7MB |
| Desktop (1280px) | 192px | 1240px | 1240×698px (16:9) | 2Mbps | 8-10MB |
| **Recomendado** | - | - | **1280×720px (16:9)** | **1.5Mbps** | **10MB** |

**Notas:**
- Testimonio padre/madre sobre experiencia
- Debe cargar rápido en móvil (máx 4MB)
- Formato: MP4 (H.264) o WebM (VP9)
- Codec de audio: AAC 128kbps
- Incluir subtítulos (SRT) para accesibilidad

---

### 2. **PLAYER_VIDEO_1** (Bloque 9: Testimonio Jugador)
**Ubicación:** Testimonios intercalados  
**Contenedor CSS:** `h-48` (192px móvil, escalable)  
**Aspecto:** 16:9 (estándar web)  
**Duración:** 30-60 segundos

| Dispositivo | Altura | Ancho Útil | Resolución Recomendada | Bitrate | Peso Máximo |
|-------------|--------|-----------|----------------------|---------|-------------|
| Móvil (375px) | 192px | 343px | 343×193px (16:9) | 500kbps | 3-4MB |
| Tablet (640px) | 192px | 576px | 576×324px (16:9) | 1Mbps | 5-7MB |
| Desktop (1280px) | 192px | 1240px | 1240×698px (16:9) | 2Mbps | 8-10MB |
| **Recomendado** | - | - | **1280×720px (16:9)** | **1.5Mbps** | **10MB** |

**Notas:**
- Testimonio jugador/a sobre progreso
- Mismo tratamiento que PARENT_VIDEO_1
- Formato: MP4 (H.264) o WebM (VP9)
- Codec de audio: AAC 128kbps
- Incluir subtítulos (SRT) para accesibilidad

---

## 📱 Responsive Behavior - Cómo Se Escala

### Móvil (< 640px)
```
GROUP_PHOTO_MAIN:         343px × 193px (16:9)
MARC_PLAYING:             343px × 457px (3:4)
MARC_COACHING:            343px × 256px (4:3)
TRAINING_IMAGE_1-4:       343px × 224px (3:2) - grid 1 columna
PLAYER_CASE_1/2:          343px × 192px (16:9)
PARENT_VIDEO_1:           343px × 193px (16:9)
PLAYER_VIDEO_1:           343px × 193px (16:9)
```

### Tablet (640px - 1023px)
```
GROUP_PHOTO_MAIN:         576px × 324px (16:9)
MARC_PLAYING:             280px × 373px (3:4)
MARC_COACHING:            280px × 256px (4:3)
TRAINING_IMAGE_1-4:       280px × 224px (5:4) - grid 2 columnas
PLAYER_CASE_1/2:          185px × 192px (1:1)
PARENT_VIDEO_1:           576px × 324px (16:9)
PLAYER_VIDEO_1:           576px × 324px (16:9)
```

### Desktop (≥ 1024px)
```
GROUP_PHOTO_MAIN:         1240px × 698px (16:9)
MARC_PLAYING:             560px × 747px (3:4)
MARC_COACHING:            560px × 256px (16:9)
TRAINING_IMAGE_1-4:       560px × 224px (5:2) - grid 2 columnas
PLAYER_CASE_1/2:          370px × 192px (16:9)
PARENT_VIDEO_1:           1240px × 698px (16:9)
PLAYER_VIDEO_1:           1240px × 698px (16:9)
```

---

## ✅ Checklist de Optimización

### Fotos
- [ ] Todas las imágenes **máximo 500KB** (excepto GROUP_PHOTO_MAIN que puede ser 500KB)
- [ ] Formato **JPG** (fotografía) o **WebP** (moderno)
- [ ] Resolución mínima **1280px** en dimensión mayor
- [ ] Compresión: **80-85% calidad JPG** (balance calidad/peso)
- [ ] Sin texto superpuesto (deja espacio para overlay si es necesario)
- [ ] Aspecto correcto (no estiradas, no comprimidas)

### Vídeos
- [ ] Formato **MP4 H.264** (máxima compatibilidad) o **WebM VP9** (moderno)
- [ ] Resolución **1280×720px (720p)** mínimo
- [ ] Bitrate **1.5Mbps** (balance calidad/velocidad)
- [ ] Peso máximo **10MB** por vídeo
- [ ] Audio **AAC 128kbps estéreo**
- [ ] Duración **30-60 segundos** (óptimo para conversión)
- [ ] Incluir **subtítulos SRT** (accesibilidad + SEO)
- [ ] Thumbnail personalizado (primera frame o frame destacado)

---

## 🚀 Implementación - Próximos Pasos

1. **Preparar assets:**
   - Exportar fotos en resoluciones recomendadas
   - Codificar vídeos en MP4 1280×720px
   - Comprimir con herramientas: TinyPNG (fotos), Handbrake (vídeos)

2. **Subir a S3 (Manus):**
   ```bash
   manus-upload-file --webdev GROUP_PHOTO_MAIN.jpg MARC_PLAYING_PROFESSIONAL.jpg ...
   ```

3. **Reemplazar placeholders en Home.tsx:**
   - Cambiar slots por URLs devueltas por `manus-upload-file`
   - Validar en responsive (móvil + desktop)

4. **Validar en vivo:**
   - Abrir landing en móvil (iPhone 12/13)
   - Abrir landing en desktop (1920×1080)
   - Verificar que no hay espacios en blanco, no hay overflow, no hay distorsión

---

## 📊 Resumen Visual

```
┌─────────────────────────────────────────────────────────┐
│                    DESKTOP (1280px)                     │
│  ┌───────────────────────────────────────────────────┐  │
│  │         GROUP_PHOTO_MAIN (1240×698)               │  │
│  │                                                   │  │
│  └───────────────────────────────────────────────────┘  │
│                                                         │
│  ┌──────────────────┐  ┌──────────────────────────┐    │
│  │  MARC_PLAYING    │  │   MARC_COACHING         │    │
│  │  (560×747)       │  │   (560×256)             │    │
│  └──────────────────┘  └──────────────────────────┘    │
│                                                         │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐  │
│  │TRAINING_1│ │TRAINING_2│ │TRAINING_3│ │TRAINING_4│  │
│  │(560×224) │ │(560×224) │ │(560×224) │ │(560×224) │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘  │
│                                                         │
│  ┌──────────┐  ┌──────────────────┐  ┌──────────┐     │
│  │CASE_1    │  │PARENT_VIDEO_1    │  │CASE_2    │     │
│  │(370×192) │  │(1240×698)        │  │(370×192) │     │
│  └──────────┘  └──────────────────┘  └──────────┘     │
│                                                         │
└─────────────────────────────────────────────────────────┘

┌──────────────────────────────┐
│      MÓVIL (375px)           │
│  ┌──────────────────────────┐│
│  │GROUP_PHOTO_MAIN          ││
│  │(343×193)                 ││
│  └──────────────────────────┘│
│  ┌──────────────────────────┐│
│  │MARC_PLAYING (343×457)    ││
│  └──────────────────────────┘│
│  ┌──────────────────────────┐│
│  │MARC_COACHING (343×256)   ││
│  └──────────────────────────┘│
│  ┌──────────────────────────┐│
│  │TRAINING_1 (343×224)      ││
│  └──────────────────────────┘│
│  ┌──────────────────────────┐│
│  │TRAINING_2 (343×224)      ││
│  └──────────────────────────┘│
│  ... (continúa)              │
└──────────────────────────────┘
```

---

## 📞 Soporte

Si algún asset no se ve correctamente:
1. Verifica que la resolución sea **mínimo 1280px** en dimensión mayor
2. Verifica que el **aspecto sea correcto** (no estirado)
3. Verifica que el **peso sea < 500KB** (fotos) o < 10MB (vídeos)
4. Prueba en **navegador incógnito** (sin caché)
5. Abre **DevTools** (F12) → **Network** → verifica que descarga correctamente

---

**Documento generado:** 11 de Junio 2026  
**Versión:** 1.0 Final  
**Estado:** Listo para implementación
