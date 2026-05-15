import { motion } from 'framer-motion';
import InfoCard from '../components/InfoCard';
import LegalBanner from '../components/LegalBanner';
import { Shield, AlertTriangle, Wifi, Zap } from 'lucide-react';
import { useState } from 'react';

export default function Module6Lab() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-display text-2xl md:text-3xl tracking-wider text-white">
          Módulo 6 — <span className="text-cyber-green">Laboratorio controlado</span>
        </h2>
        <p className="text-white/60 mt-1 text-sm">
          Conceptos detrás de las pruebas de desautenticación. Solo simulación visual y teoría.
        </p>
      </header>

      <LegalBanner />

      <div className="grid md:grid-cols-2 gap-4">
        <InfoCard icon={<Wifi className="h-5 w-5" />} title="Frames de administración" accent="blue">
          El estándar 802.11 define tres tipos de tramas: <strong>management</strong>,
          <strong> control</strong> y <strong>data</strong>. Los frames de administración
          (beacons, probes, auth, deauth) <em>no van cifrados</em> en WPA2 — esa es la raíz del
          problema que parchó WPA3 con Protected Management Frames (PMF).
        </InfoCard>
        <InfoCard icon={<AlertTriangle className="h-5 w-5" />} title="¿Qué es una desautenticación?" accent="warn">
          Un frame de tipo <code className="text-cyber-warn">deauth</code> envía un mensaje al
          cliente indicándole que el AP ha terminado la sesión. Como el cliente confía en el
          frame sin verificarlo, se desconecta — y vuelve a asociarse a los pocos segundos.
        </InfoCard>
        <InfoCard icon={<Shield className="h-5 w-5" />} title="¿Para qué se estudia?" accent="green">
          En una auditoría autorizada se usa para forzar un nuevo handshake WPA y capturarlo,
          de modo que el cliente final pueda verificar la fortaleza de su contraseña. También
          permite probar si el AP tiene PMF activado, que es la mitigación real.
        </InfoCard>
        <InfoCard icon={<Zap className="h-5 w-5" />} title="Mitigaciones recomendadas" accent="green">
          Activar <strong>PMF (802.11w)</strong>, migrar a WPA3 cuando sea posible, monitorizar
          tramas deauth anómalas con un IDS inalámbrico (p. ej. Kismet) y usar contraseñas
          largas y aleatorias.
        </InfoCard>
      </div>

      <div className="panel p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display tracking-wider text-cyber-blue">Simulación visual</h3>
          <button className="blue-btn" onClick={() => { setPlaying(false); setTimeout(() => setPlaying(true), 50); }}>
            ▶ Reproducir
          </button>
        </div>
        <div className="relative h-56 md:h-64 rounded-lg border border-cyber-line bg-black/40 overflow-hidden grid-bg">
          {/* AP */}
          <div className="absolute left-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
            <div className="h-14 w-14 rounded-lg border border-cyber-blue text-cyber-blue grid place-items-center shadow-glow-blue">
              <Wifi className="h-7 w-7" />
            </div>
            <span className="text-[10px] font-mono text-cyber-blue">AP · LAB_NET_01</span>
          </div>
          {/* Client */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
            <div className="h-14 w-14 rounded-lg border border-cyber-green text-cyber-green grid place-items-center shadow-glow-green">
              <Wifi className="h-7 w-7" />
            </div>
            <span className="text-[10px] font-mono text-cyber-green">CLIENT · iPhone</span>
          </div>
          {/* Attacker */}
          <div className="absolute left-1/2 -translate-x-1/2 bottom-4 flex flex-col items-center gap-1">
            <div className="h-12 w-12 rounded-lg border border-cyber-warn text-cyber-warn grid place-items-center">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <span className="text-[10px] font-mono text-cyber-warn">AUDITOR (lab)</span>
          </div>

          {playing && (
            <>
              <motion.div
                className="absolute top-1/2 h-0.5 w-[calc(100%-7rem)] left-20 bg-cyber-warn/70 origin-left"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6 }}
              />
              <motion.div
                className="absolute left-1/2 -translate-x-1/2 top-[55%] text-[10px] font-mono text-cyber-warn"
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: -8 }}
                transition={{ delay: 0.4 }}
              >
                deauth frame →
              </motion.div>
              <motion.div
                className="absolute right-6 top-[58%] text-[10px] font-mono text-cyber-danger"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.0 }}
              >
                CLIENT disconnected · reauth attempt…
              </motion.div>
              <motion.div
                className="absolute right-6 top-[68%] text-[10px] font-mono text-cyber-green"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8 }}
              >
                ✓ 4-way handshake captured (WPA2)
              </motion.div>
            </>
          )}
        </div>
        <p className="text-xs text-white/50 mt-3">
          Esta animación es puramente ilustrativa: no se envía ningún paquete real desde el
          navegador. El objetivo es comprender el flujo, no reproducirlo contra redes ajenas.
        </p>
      </div>
    </div>
  );
}
