# WiFi Ethical Lab

Plataforma web educativa para aprender los fundamentos de la **auditoría Wi-Fi** y el
**hacking ético** usando las herramientas de Kali Linux —
`iwconfig`, `airmon-ng`, `airodump-ng`, `aireplay-ng` — en un entorno **100% simulado**.

> ⚠️ Esta aplicación NO ejecuta tráfico ni paquetes reales. Está pensada para
> **laboratorios autorizados** y aprendizaje. Usar las técnicas mostradas contra
> redes ajenas sin permiso es ilegal.

## Características

- 7 módulos guiados (introducción, interfaces, modo monitor, escaneo, monitoreo, laboratorio, terminal).
- Terminal interactiva con respuestas simuladas (`iwconfig`, `airmon-ng`, `airodump-ng`, etc.).
- Tablas estilo `airodump-ng` con BSSID, canal, potencia y ESSID actualizándose en vivo.
- Sistema de progreso + logros guardado en `localStorage`.
- Diseño futurista oscuro tipo dashboard hacker (verde neón + azul eléctrico).
- Animaciones suaves, fondo matrix, efectos glow, totalmente responsive.

## Stack

- React 18 + TypeScript
- Vite 5
- TailwindCSS 3
- Framer Motion
- Lucide Icons

## Uso local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción a /dist
npm run preview  # servir /dist
```

## Estructura

```
src/
  App.tsx                  # Layout, ruteo home/tutorial, progreso, logros
  components/              # Logo, Terminal, MatrixBackground, ProgressBar, InfoCard, LegalBanner
  modules/                 # Module1..7 (contenido de cada paso del curso)
  index.css                # Tailwind + utilidades cyber
```

## Ética

La plataforma reitera en banners y módulos el principio fundamental: **solo audita
redes propias o con consentimiento explícito y por escrito**. El módulo 6 trata
las pruebas de desautenticación únicamente desde una perspectiva conceptual y
defensiva (PMF / 802.11w, WPA3, IDS inalámbrico).
