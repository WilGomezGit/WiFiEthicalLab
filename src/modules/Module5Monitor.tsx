import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import InfoCard from '../components/InfoCard';
import { Laptop, Smartphone, Tv, Activity } from 'lucide-react';

interface Client {
  station: string;
  vendor: string;
  type: 'tv' | 'phone' | 'laptop';
  pwr: number;
  packets: number;
  probes: string;
}

const SEED: Client[] = [
  { station: '8C:85:90:11:22:AA', vendor: 'Samsung Smart TV', type: 'tv',     pwr: -55, packets: 0, probes: 'LAB_NET_01' },
  { station: '60:F4:45:33:44:BB', vendor: 'iPhone 14',        type: 'phone',  pwr: -48, packets: 0, probes: 'LAB_NET_01,Home_5G' },
  { station: 'F0:DE:F1:55:66:CC', vendor: 'ThinkPad X1',      type: 'laptop', pwr: -61, packets: 0, probes: 'LAB_NET_01,coffee-wifi' },
  { station: '24:62:AB:77:88:DD', vendor: 'Pixel 8',          type: 'phone',  pwr: -70, packets: 0, probes: 'training-lab-2g' },
];

const iconFor = (t: Client['type']) =>
  t === 'tv' ? <Tv className="h-4 w-4" /> : t === 'phone' ? <Smartphone className="h-4 w-4" /> : <Laptop className="h-4 w-4" />;

export default function Module5Monitor() {
  const [clients, setClients] = useState<Client[]>(SEED);

  useEffect(() => {
    const id = setInterval(() => {
      setClients((prev) =>
        prev.map((c) => ({
          ...c,
          packets: c.packets + Math.floor(Math.random() * 12),
          pwr: Math.min(-30, Math.max(-90, c.pwr + (Math.random() > 0.5 ? 1 : -1))),
        }))
      );
    }, 800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-display text-2xl md:text-3xl tracking-wider text-white">
          Módulo 5 — <span className="text-cyber-green">Monitoreo de red</span>
        </h2>
        <p className="text-white/60 mt-1 text-sm">
          Dispositivos asociados al AP objetivo y su actividad simulada.
        </p>
      </header>

      <div className="panel overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-black/60 border-b border-cyber-line text-xs font-mono">
          <span className="text-cyber-green">BSSID fijado: AA:BB:CC:11:22:33 (LAB_NET_01)</span>
          <span className="flex items-center gap-2 text-white/60">
            <Activity className="h-3.5 w-3.5 text-cyber-green animate-pulse" />
            stations
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px] font-mono">
            <thead className="text-cyber-blue/90 bg-black/30">
              <tr>
                <th className="text-left px-3 py-2">STATION</th>
                <th className="text-left px-3 py-2">Dispositivo</th>
                <th className="text-right px-2 py-2">PWR</th>
                <th className="text-right px-2 py-2">Packets</th>
                <th className="text-left px-3 py-2">Probes</th>
              </tr>
            </thead>
            <tbody>
              {clients.map((c) => (
                <motion.tr
                  key={c.station}
                  layout
                  className="border-t border-cyber-line/60 hover:bg-cyber-green/[0.04]"
                >
                  <td className="px-3 py-2 text-white">{c.station}</td>
                  <td className="px-3 py-2">
                    <span className="inline-flex items-center gap-2 text-cyber-blue">
                      {iconFor(c.type)} <span className="text-white/85">{c.vendor}</span>
                    </span>
                  </td>
                  <td className="px-2 py-2 text-right text-white/70">{c.pwr}</td>
                  <td className="px-2 py-2 text-right text-cyber-green">{c.packets}</td>
                  <td className="px-3 py-2 text-white/70">{c.probes}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <InfoCard icon={<Activity className="h-5 w-5" />} title="¿Qué son los probes?" accent="blue">
          Son los nombres de redes que el dispositivo ha estado buscando activamente. Pueden
          revelar a qué redes se conecta habitualmente — un dato sensible en auditorías.
        </InfoCard>
        <InfoCard icon={<Smartphone className="h-5 w-5" />} title="Comando real" accent="green">
          En un laboratorio se fija canal y BSSID con:
          <pre className="mt-2 p-2 bg-black/60 rounded border border-cyber-line text-cyber-green text-[11px]">
{`airodump-ng -c 6 --bssid AA:BB:CC:11:22:33 -w captura wlan0mon`}
          </pre>
        </InfoCard>
      </div>
    </div>
  );
}
