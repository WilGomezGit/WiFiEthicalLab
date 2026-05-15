import Terminal, { TermLine } from '../components/Terminal';
import InfoCard from '../components/InfoCard';
import { Network } from 'lucide-react';

const lines: TermLine[] = [
  { kind: 'cmd', text: 'iwconfig' },
  { kind: 'out', text: 'lo        no wireless extensions.' },
  { kind: 'out', text: 'eth0      no wireless extensions.' },
  { kind: 'out', text: 'wlan0     IEEE 802.11  ESSID:off/any' },
  { kind: 'out', text: '          Mode:Managed  Access Point: Not-Associated   Tx-Power=20 dBm' },
  { kind: 'out', text: '          Retry short limit:7   RTS thr:off   Fragment thr:off' },
  { kind: 'out', text: '          Power Management:on' },
  { kind: 'ok',  text: '\n# Interfaz inalámbrica detectada: wlan0 (Mode: Managed)' },
];

export default function Module2Interfaces() {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-display text-2xl md:text-3xl tracking-wider text-white">
          Módulo 2 — <span className="text-cyber-green">Interfaces de red</span>
        </h2>
        <p className="text-white/60 mt-1 text-sm">
          Identifica qué interfaces inalámbricas tiene tu equipo.
        </p>
      </header>

      <Terminal lines={lines} />

      <div className="grid md:grid-cols-2 gap-4">
        <InfoCard icon={<Network className="h-5 w-5" />} title="¿Qué hace iwconfig?" accent="green">
          Muestra todas las interfaces y resalta las que tienen extensiones inalámbricas. Aquí,
          <code className="text-cyber-green"> wlan0</code> es la tarjeta Wi-Fi en modo
          <span className="text-cyber-blue"> Managed</span> (cliente), conectándose como cualquier
          dispositivo normal.
        </InfoCard>
        <InfoCard icon={<Network className="h-5 w-5" />} title="Modo Managed vs. Monitor" accent="blue">
          En <span className="text-cyber-blue">Managed</span> la tarjeta solo recibe tráfico
          dirigido a ella. En <span className="text-cyber-green">Monitor</span>, captura todos los
          paquetes 802.11 del aire — necesario para auditar redes.
        </InfoCard>
      </div>
    </div>
  );
}
