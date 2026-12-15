# Design System - Bracodev Portfolio

## Colores

### Paleta Principal

| Variable CSS | Color | Uso |
|--------------|-------|-----|
| `--bg-primary` | `#09090b` | Fondo principal (dark zinc/black) |
| `--bg-card` | `#18181b` | Tarjetas y superficies |
| `--bg-glass` | `rgba(24, 24, 27, 0.7)` | Efecto glassmorphism |
| `--border` | `#27272a` | Bordes principales |
| `--border-subtle` | `#1f1f23` | Bordes sutiles |
| `--text-primary` | `#fafafa` | Texto principal (white) |
| `--text-secondary` | `#a1a1aa` | Texto secundario (gray-400) |
| `--text-muted` | `#71717a` | Texto muted (gray-500) |

### Colores de Acento

| Variable CSS | Color | Uso |
|--------------|-------|-----|
| `--accent` | `#22d3ee` | Cian brillante - Color principal de acento |
| `--accent-dim` | `rgba(34, 211, 238, 0.1)` | Cian translúcido |
| `--accent-purple` | `#a855f7` | Púrpura - Gradientes |

### Gradientes

```css
/* Degradado principal */
--gradient-1: linear-gradient(135deg, #22d3ee 0%, #a855f7 100%);

/* Fondo del hero */
background-image: linear-gradient(
    180deg,
    #112124 0%,
    #0e171a 35%,
    #0b0f12 70%,
    #09090b 100%
);
```

---

## Tipografía

### Familias de Fuentes

| Variable | Value | Uso |
|----------|-------|-----|
| `--font-sans` | `'Inter', -apple-system, BlinkMacSystemFont, sans-serif` | Texto principal |
| `--font-mono` | `'JetBrains Mono', 'Fira Code', monospace` | Código, etiquetas, números |

### Escalera Tipográfica

- **Hero Title**: `clamp(2rem, 4vw, 3rem)` - 700 weight
- **Section Title**: `clamp(1.75rem, 4vw, 2.5rem)` - 700 weight
- **Hero Roles**: `clamp(1.125rem, 2vw, 1.375rem)` - 600 weight
- **Body**: `1rem` - 400 weight, line-height 1.6-1.7
- **Small/Labels**: `0.75rem` - 500 weight, uppercase, letter-spacing 0.1em

---

## Espaciado (Spacing)

| Variable | Value |
|----------|-------|
| `--space-xs` | 0.5rem (8px) |
| `--space-sm` | 1rem (16px) |
| `--space-md` | 1.5rem (24px) |
| `--space-lg` | 2rem (32px) |
| `--space-xl` | 3rem (48px) |
| `--space-2xl` | 4rem (64px) |
| `--space-3xl` | 6rem (96px) |

### Ancho Máximo

```css
--container-max: 1200px
```

---

## Radios (Border Radius)

| Variable | Value |
|----------|-------|
| `--radius-sm` | 0.375rem (6px) |
| `--radius-md` | 0.5rem (8px) |
| `--radius-lg` | 0.75rem (12px) |
| `--radius-xl` | 1rem (16px) |

---

## Transiciones

| Variable | Value | Uso |
|----------|-------|-----|
| `--transition-fast` | 150ms ease | Hover rápidos |
| `--transition-base` | 250ms ease | Transiciones estándar |
| `--transition-slow` | 400ms ease | Transiciones lentas |

---

## Efectos Visuales

### Glassmorphism (Navbar)

```css
background-color: rgba(9, 9, 11, 0.8);
backdrop-filter: blur(12px);
-webkit-backdrop-filter: blur(12px);
```

### Sombras de Hover

```css
/* Botón primario */
box-shadow: 0 10px 30px -10px rgba(34, 211, 238, 0.4);

/* Tarjetas proyecto */
box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px var(--accent);

/* Build cards */
box-shadow: 0 0 30px rgba(34, 211, 238, 0.2);
```

### Partículas Flotantes (Hero)

- 12 partículas con diferentes posiciones, tamaños y duraciones
- Movimiento vertical de abajo hacia arriba
- Opacidad 0.3 con color `--accent` (#22d3ee)
- Duración entre 15-29 segundos

### Orbes Glow (Hero)

| Elemento | Tamaño | Color | Posición |
|----------|--------|-------|----------|
| `.hero-orb-1` | 500x500px | `rgba(34, 211, 238, 0.06)` | top: 0, left: -10% |
| `.hero-orb-2` | 400x400px | `rgba(168, 85, 247, 0.04)` | top: 30%, right: -5% |
| `.hero-orb-3` | 300x300px | `rgba(34, 211, 238, 0.03)` | bottom: 10%, left: 30% |

Todos tienen `filter: blur(100px)` y animación de flotación.

---

## Animaciones

### Keyframes Disponibles

| Nombre | Descripción |
|--------|-------------|
| `fadeIn` | Opacidad 0 → 1 |
| `fadeInUp` | Opacidad 0 → 1 + translateY(30px → 0) |
| `fadeInDown` | Opacidad 0 → 1 + translateY(-20px → 0) |
| `slideInLeft` | Opacidad 0 → 1 + translateX(-40px → 0) |
| `slideInRight` | Opacidad 0 → 1 + translateX(40px → 0) |
| `scaleIn` | Opacidad 0 → 1 + scale(0.9 → 1) |
| `float` | translateY oscilante (0 → -10px → 0) |
| `shimmer` | Background position para skeleton loading |
| `pulse` | Opacidad 1 → 0.5 → 1 |
| `rotateIn` | Rotación -10deg + scale 0.9 → 1 |
| `blurIn` | Blur 10px → 0 + opacidad |
| `glow` | Box-shadow pulsante con accent |
| `gradientShift` | Background position animation |
| `particleFloat` | Partículas flotando verticalmente |
| `orbFloat1/2/3` | Movimiento de orbes |

---

## Componentes

### Botones

#### `.btn-primary`
```css
background-color: var(--color-primary);  /* #22d3ee */
color: var(--color-bg);                   /* #09090b */
border-radius: var(--radius-md);          /* 8px */

hover:
  background-color: #06b6d4;
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(34, 211, 238, 0.25);
```

#### `.btn-outline`
```css
background-color: transparent;
color: var(--color-text);
border: 1px solid var(--color-border);

hover:
  border-color: var(--color-primary);
  color: var(--color-primary);
```

#### `.view-more-btn`
```css
background: rgba(34, 211, 238, 0.1);
border: 1px solid #22d3ee;
border-radius: 12px;
color: #22d3ee;
```

### Tarjetas (Portfolio)

```css
background: rgba(24, 24, 27, 0.7);  /* --bg-glass */
backdrop-filter: blur(20px);
border: 1px solid var(--border-subtle);
border-radius: 20px;
transition: all 0.35s cubic-bezier(0.4, 0, 0.2, 1);

hover:
  transform: translateY(-6px);
  border-color: var(--accent);
  box-shadow: 0 24px 48px -12px rgba(0, 0, 0, 0.4), 0 0 0 1px var(--accent);
```

### Skill Cards

```css
background-color: var(--color-bg);
border: 1px solid var(--color-border);
border-radius: var(--radius-lg);
padding: var(--space-lg);

hover:
  border-color: var(--color-primary);
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(34, 211, 238, 0.15);
```

### Tech Badges

```css
background: var(--bg-card);
border: 1px solid var(--border);
border-radius: 10px;
padding: 0.625rem 1.125rem;
font-size: 0.9375rem;
color: var(--text-secondary);

hover:
  border-color: var(--accent);
  color: var(--accent);
```

---

## Navbar

```css
position: fixed;
top: 0;
left: 0;
right: 0;
z-index: 1000;
background-color: rgba(9, 9, 11, 0.8);
backdrop-filter: blur(12px);
border-bottom: 1px solid transparent;
height: 72px;

scrolled:
  border-bottom-color: var(--color-border);
```

### Links

```css
.nav-links a::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--accent);
  transition: width 0.3s ease;
}

.nav-links a:hover::after,
.nav-links a.active::after {
  width: 100%;
}
```

---

## Footer

```css
padding: 3rem 1rem;
border-top: 1px solid var(--border);
background: var(--bg-primary);
```

With gradient divider:
```css
position: absolute;
top: 0;
left: 50%;
transform: translateX(-50%);
width: 200px;
height: 1px;
background: linear-gradient(90deg, transparent, var(--accent), var(--accent-purple), transparent);
```

---

## Responsive Breakpoints

| Breakpoint | Ancho | Cambios |
|------------|-------|---------|
| Mobile | < 600px | 1 columna en grids |
| Tablet | < 768px | Navbar móvil, 1 columna proyectos |
| Desktop | < 900px | 2 columnas contact |
| Wide | < 968px | 2 columnas skills, centered hero |

---

## Accesibilidad

### Focus States

```css
*:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}
```

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
  
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## Resumen Visual

```
┌─────────────────────────────────────────────┐
│  Fondo: #09090b (casi negro)                │
│  Texto: #fafafa (blanco)                    │
│  Acento: #22d3ee (cian brillante)           │
│  Secundario: #a1a1aa (gris)                 │
│  Púrpura: #a855f7 (para gradientes)         │
│                                             │
│  Estilo: Dark theme + glassmorphism         │
│  Efectos: Partículas, orbes glow, smooth    │
│  Transiciones: 150-400ms ease               │
└─────────────────────────────────────────────┘
```

## Ficheros Relacionados

- `src/styles/global.css` - Estilos principales
- `src/styles/portfolio.css` - Estilos específicos del portfolio
- `src/styles/custom.css` - Estilos de error y personalizados
- `src/styles/form.css` - Estilos de formularios