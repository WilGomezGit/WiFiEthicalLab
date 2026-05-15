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
