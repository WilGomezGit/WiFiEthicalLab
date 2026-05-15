# WiFi Ethical Lab

Plataforma web educativa para aprender los fundamentos de la **auditoría Wi-Fi** y el
**hacking ético** usando las herramientas de Kali Linux —
`iwconfig`, `airmon-ng`, `airodump-ng`, `aireplay-ng` — en un entorno **100% simulado**.

> ⚠️ Esta aplicación NO ejecuta tráfico ni paquetes reales. Está pensada para
> **laboratorios autorizados** y aprendizaje. Usar las técnicas mostradas contra
> redes ajenas sin permiso es ilegal.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FWilGomezGit%2FWiFiEthicalLab&project-name=wifi-ethical-lab&repository-name=wifi-ethical-lab)

## Características

- 7 módulos guiados (introducción, interfaces, modo monitor, escaneo, monitoreo, laboratorio, terminal).
- Terminal interactiva con respuestas simuladas (`iwconfig`, `airmon-ng`, `airodump-ng`, etc.).
- Tablas estilo `airodump-ng` con BSSID, canal, potencia y ESSID actualizándose en vivo.
- Sistema de progreso + logros guardado en `localStorage`.
- Diseño futurista oscuro tipo dashboard hacker (verde neón + azul eléctrico).
- Animaciones suaves, fondo matrix, efectos glow, totalmente responsive.
- **PWA**: instalable en Android/iOS/Windows/Mac/Linux, funciona offline.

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

## Deploy en Vercel

**Opción 1 — un click:** pulsa el botón "Deploy with Vercel" de arriba e inicia
sesión con tu cuenta de GitHub. Vercel detectará el proyecto Vite y lo
desplegará automáticamente.

**Opción 2 — CLI:**

```bash
npm i -g vercel
vercel            # deploy preview
vercel --prod     # deploy a producción
```

La config está en [`vercel.json`](./vercel.json): framework Vite, output `dist/`,
rewrites SPA hacia `index.html` y headers de cache para assets y el service worker.

## Instalar como app (PWA)

Una vez desplegada (o servida sobre HTTPS / `localhost`):

- **Android / Chrome**: aparecerá un banner "Instalar". También: menú ⋮ →
  "Instalar aplicación".
- **iOS / Safari**: botón compartir → "Añadir a pantalla de inicio".
- **Escritorio / Chrome o Edge**: icono de instalar (⊕) en la barra de
  direcciones, o menú → "Instalar WiFi Ethical Lab".

La app queda con su icono, sin barra del navegador, y funciona **offline**
después de la primera carga (precache vía Workbox).

## Esta app NO ejecuta nada real

Los navegadores no tienen acceso a la tarjeta Wi-Fi, así que esta SPA es
puramente educativa: tablas, terminales y animaciones son simulaciones en
JavaScript. Para auditar **tu propia red** de verdad necesitas Kali Linux
(o cualquier Linux con `aircrack-ng`) y una tarjeta Wi-Fi compatible con modo
monitor (ej. Alfa AWUS036ACH, TP-Link TL-WN722N v1, Panda PAU09).

Comandos equivalentes en un laboratorio real (sobre **tu propia red**):

```bash
# Activar modo monitor
sudo airmon-ng check kill
sudo airmon-ng start wlan0

# Escaneo general
sudo airodump-ng wlan0mon

# Capturar tráfico de TU red
sudo airodump-ng -c <canal> --bssid <TU_BSSID> -w captura wlan0mon

# Desconectar un dispositivo de TU red (5 paquetes deauth)
sudo aireplay-ng -0 5 -a <TU_BSSID> -c <MAC_DEL_DISPOSITIVO> wlan0mon
```

Alternativas más limpias para "echar" a un dispositivo de tu propia red:
filtrar su MAC en el router, cambiar la contraseña, o activar **PMF / 802.11w**
o **WPA3** — que precisamente impide que el ataque deauth funcione.

## Ética

La plataforma reitera en banners y módulos el principio fundamental: **solo audita
redes propias o con consentimiento explícito y por escrito**. El módulo 6 trata
las pruebas de desautenticación únicamente desde una perspectiva conceptual y
defensiva (PMF / 802.11w, WPA3, IDS inalámbrico).
