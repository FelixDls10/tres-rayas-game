# Tres Rayas — Taíno vs Caribe 🇩🇴

**Autor:** Felix De los Santos

---

## Descripción del Juego

Juego interactivo de **3 en Raya** con temática dominicana. Dos jugadores alternan turnos: **Taíno (X)** vs **Caribe (O)**. Incluye modo claro/oscuro, iconos vectoriales con lucide-react y persistencia automática con `localStorage`.

---

## Qué Aprendí

1. **useState con estado objeto** — Actualizar múltiples valores de forma atómica con un solo setState
2. **useEffect para side effects** — localStorage, attributos en el DOM (`data-theme`)
3. **CSS Custom Properties** — Variables que permiten theming completo sin JavaScript de estilos
4. **Custom Hooks** — Separar lógica de negocio de la capa de presentación
5. **lucide-react** — Librería de iconos SVG escalables para React
6. **prefers-color-scheme** — API del navegador para detectar tema del sistema
7. **CSS Grid** — Layout 3x3 sin cálculos manuales de posición

---

## Qué Fue Más Difícil

### 1. Sincronizar el tema sin parpadeo

**Problema:** Al cargar la página, React inicializa con el tema por defecto y luego aplica el guardado, causando un "flash" visual.

**Solución:** Usar función inicializadora en `useState` para leer localStorage síncronamente ANTES del primer render. Además, `useEffect` aplica `data-theme` en `<html>` inmediatamente después.

### 2. CSS Variables y dark mode coherente

**Problema:** Definir tokens que funcionen bien en ambos modos sin conflictos.

**Solución:** Paleta de tokens semánticos (`--bg-card`, `--text-primary`) en lugar de tokens de color directos. Así el componente nunca sabe si está en light o dark, solo consume el token correcto.

### 3. Estado atómico del juego

**Problema:** Con dos `useState` separados (board, isXNext), era posible que el `useEffect` de localStorage guardara un estado intermedio si los setters no se ejecutaban juntos.

**Solución:** Estado unificado en un objeto, con un solo `setState`. Solo hay un re-render y el `useEffect` siempre ve el estado completo.

### 4. Iconos lucide en casillas ganadoras

**Problema:** Los iconos X y Circle heredan el `color` del padre. Al aplicar `--win-text` en la casilla ganadora, el icono también cambiaba.

**Solución:** En `.square--winning`, `color: var(--win-text) !important` para override correcto. El icono hereda el color del texto del botón.
