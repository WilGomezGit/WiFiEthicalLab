import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InfoCard from '../components/InfoCard';
import { Activity, Radio, Signal } from 'lucide-react';

interface AP {
  bssid: string;
  pwr: number;
  beacons: number;
  data: number;
  ch: number;
  mb: string;
  enc: string;
  essid: string;
}

const SEED: AP[] = [
  { bssid: 'AA:BB:CC:11:22:33', pwr: -42, beacons: 0, data: 0, ch: 6,  mb: '270', enc: 'WPA2 CCMP PSK', essid: 'LAB_NET_01' },
  { bssid: '00:1A:2B:3C:4D:5E', pwr: -58, beacons: 0, data: 0, ch: 1,  mb: '130', enc: 'WPA2 CCMP PSK', essid: 'IoT_Sandbox' },
  { bssid: 'DE:AD:BE:EF:00:01', pwr: -67, beacons: 0, data: 0, ch: 11, mb: '54e', enc: 'WPA3 SAE',     essid: 'PurpleTeam_AP' },
  { bssid: '74:DA:38:91:7B:AA', pwr: -71, beacons: 0, data: 0, ch: 6,  mb: '270', enc: 'WPA2 CCMP PSK', essid: 'training-lab-2g' },
  { bssid: 'F0:9F:C2:18:3C:42', pwr: -78, beacons: 0, data: 0, ch: 36, mb: '866', enc: 'WPA2 CCMP PSK', essid: 'training-lab-5g' },
  { bssid: '90:5C:44:01:02:03', pwr: -83, beacons: 0, data: 0, ch: 11, mb: '130', enc: 'OPN',          essid: 'Hotspot_Guest' },
];

const pwrBar = (pwr: number) => {
  const v = Math.max(0, Math.min(100, 100 + pwr)); // -42 → 58
  return v;
};

export default function Module4Scan() {
  const [aps, setAps] = useState<AP[]>(SEED.map((a) => ({ ...a })));
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setAps((prev) =>
        prev.map((a) => ({
          ...a,
          beacons: a.beacons + Math.floor(2 + Math.random() * 8),
          data: a.data + (Math.random() > 0.5 ? Math.floor(Math.random() * 6) : 0),
          pwr: Math.min(-30, Math.max(-90, a.pwr + (Math.random() > 0.5 ? 1 : -1))),
        }))
      );
      setElapsed((e) => e + 1);
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-display text-2xl md:text-3xl tracking-wider text-white">
          Módulo 4 — <span className="text-cyber-green">Escaneo Wi-Fi</span>
        </h2>
        <p className="text-white/60 mt-1 text-sm">
          Captura en vivo simulada de <code className="text-cyber-green">airodump-ng wlan0mon</code>.
        </p>
      </header>

      <div className="panel overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2 bg-black/60 border-b border-cyber-line text-xs font-mono">
          <span className="text-cyber-green">CH 1-11,36] [ Elapsed: {elapsed}s ] [ {new Date().toISOString().slice(0,16).replace('T',' ')} ]</span>
          <span className="flex items-center gap-2 text-white/60">
            <Activity className="h-3.5 w-3.5 text-cyber-green animate-pulse" />
            capturando
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px] font-mono">
            <thead className="text-cyber-blue/90 bg-black/30">
              <tr>
                <th className="text-left px-3 py-2">BSSID</th>
                <th className="text-right px-2 py-2">PWR</th>
                <th className="text-right px-2 py-2">Beacons</th>
                <th className="text-right px-2 py-2">#Data</th>
                <th className="text-right px-2 py-2">CH</th>
                <th className="text-right px-2 py-2">MB</th>
                <th className="text-left px-3 py-2">ENC</th>
                <th className="text-left px-3 py-2">ESSID</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {aps.map((a) => (
                  <motion.tr
                    key={a.bssid}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="border-t border-cyber-line/60 hover:bg-cyber-blue/[0.04]"
                  >
                    <td className="px-3 py-2 text-white">{a.bssid}</td>
                    <td className="px-2 py-2 text-right">
                      <div className="inline-flex items-center gap-2">
                        <div className="w-16 h-1.5 bg-cyber-line rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-cyber-danger via-cyber-warn to-cyber-green"
                            style={{ width: `${pwrBar(a.pwr)}%` }}
                          />
                        </div>
                        <span className="text-white/70 w-10 text-right">{a.pwr}</span>
                      </div>
                    </td>
                    <td className="px-2 py-2 text-right text-white/70">{a.beacons}</td>
                    <td className="px-2 py-2 text-right text-cyber-green">{a.data}</td>
                    <td className="px-2 py-2 text-right text-cyber-blue">{a.ch}</td>
                    <td className="px-2 py-2 text-right text-white/60">{a.mb}</td>
                    <td className="px-3 py-2 text-white/80">
                      <span className={a.enc.startsWith('WPA3') ? 'text-cyber-green' : a.enc === 'OPN' ? 'text-cyber-danger' : 'text-cyber-warn'}>
                        {a.enc}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-white">{a.essid}</td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <InfoCard icon={<Radio className="h-5 w-5" />} title="BSSID" accent="blue">
          La dirección MAC del Access Point. Es la identidad <em>de hardware</em> única de la red,
          a diferencia del ESSID (el nombre legible).
        </InfoCard>
        <InfoCard icon={<Signal className="h-5 w-5" />} title="Canal y potencia" accent="green">
          <code className="text-cyber-green">CH</code> indica el canal 802.11 en el que emite el AP.
          <code className="text-cyber-green"> PWR</code> es la potencia recibida (más cercana a 0 ⇒
          mejor señal). Esencial para fijar la captura.
        </InfoCard>
        <InfoCard icon={<Activity className="h-5 w-5" />} title="Cifrado" accent="warn">
          <span className="text-cyber-green">WPA3</span> es el más seguro;
          <span className="text-cyber-warn"> WPA2</span> es lo estándar;
          <span className="text-cyber-danger"> OPN</span> indica una red abierta — evítalas en
          entornos productivos.
        </InfoCard>
      </div>
    </div>
  );
}
