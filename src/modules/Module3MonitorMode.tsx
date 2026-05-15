import { useState } from 'react';
import { motion } from 'framer-motion';
import Terminal, { TermLine } from '../components/Terminal';
import InfoCard from '../components/InfoCard';
import { Radar, Loader2, Power } from 'lucide-react';

export default function Module3MonitorMode() {
  const [stage, setStage] = useState<'idle' | 'loading' | 'done'>('idle');

  const baseLines: TermLine[] = [
    { kind: 'cmd', text: 'sudo airmon-ng check kill' },
    { kind: 'out', text: 'Killing these processes:' },
    { kind: 'out', text: '   PID Name' },
    { kind: 'out', text: '   742 NetworkManager' },
    { kind: 'out', text: '   910 wpa_supplicant' },
    { kind: 'cmd', text: 'sudo airmon-ng start wlan0' },
    { kind: 'out', text: 'PHY      Interface   Driver       Chipset' },
    { kind: 'out', text: 'phy0     wlan0       ath9k_htc    Atheros AR9271' },
  ];

  const doneLines: TermLine[] = [
    ...baseLines,
    { kind: 'out', text: '\t\t(mac80211 monitor mode vif enabled for [phy0]wlan0 on [phy0]wlan0mon)' },
    { kind: 'out', text: '\t\t(mac80211 station mode vif disabled for [phy0]wlan0)' },
    { kind: 'ok',  text: '\n[+] monitor mode enabled on wlan0mon' },
  ];

  const lines = stage === 'done' ? doneLines : baseLines;

  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-display text-2xl md:text-3xl tracking-wider text-white">
          Módulo 3 — <span className="text-cyber-green">Activar modo monitor</span>
        </h2>
        <p className="text-white/60 mt-1 text-sm">
          Cambia tu tarjeta de modo Managed a Monitor para poder capturar tráfico.
        </p>
      </header>

      <div className="flex flex-wrap gap-3">
        <button
          className="neon-btn"
          disabled={stage === 'loading'}
          onClick={() => {
            setStage('loading');
            setTimeout(() => setStage('done'), 1800);
          }}
        >
          {stage === 'loading' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Power className="h-4 w-4" />}
          {stage === 'done' ? 'Reiniciar simulación' : 'Activar modo monitor'}
        </button>
        {stage === 'done' && (
          <span className="chip border-cyber-green/50 text-cyber-green">
            <Radar className="h-3 w-3" /> wlan0mon · MONITOR
          </span>
        )}
      </div>

      {stage === 'loading' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="panel p-4 flex items-center gap-3 text-cyber-blue"
        >
          <Loader2 className="h-5 w-5 animate-spin" />
          <span className="font-mono text-sm">Cargando driver mac80211… habilitando vif monitor…</span>
        </motion.div>
      )}

      <Terminal key={stage} lines={lines} animate speed={300} />

      <div className="grid md:grid-cols-2 gap-4">
        <InfoCard icon={<Radar className="h-5 w-5" />} title="¿Qué ocurre con tu Wi-Fi?" accent="blue">
          Al pasar a modo monitor, la interfaz <code className="text-cyber-green">wlan0</code>
          desaparece y aparece <code className="text-cyber-green">wlan0mon</code>. Pierdes tu
          conexión a internet por esa tarjeta — la tarjeta ahora <em>escucha</em>, no se asocia.
        </InfoCard>
        <InfoCard icon={<Radar className="h-5 w-5" />} title="check kill" accent="warn">
          <code className="text-cyber-green">airmon-ng check kill</code> mata procesos como
          NetworkManager que podrían reactivar la tarjeta y arruinar la captura. Recupéralos al
          terminar con <code className="text-cyber-green">systemctl start NetworkManager</code>.
        </InfoCard>
      </div>
    </div>
  );
}
