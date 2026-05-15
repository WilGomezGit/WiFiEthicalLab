import { useEffect, useRef, useState, KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX, Terminal as TerminalIcon, Sparkles } from 'lucide-react';

type Entry =
  | { kind: 'cmd'; text: string }
  | { kind: 'out'; text: string }
  | { kind: 'ok'; text: string }
  | { kind: 'err'; text: string };

const HELP = `Comandos disponibles (simulados):
  help                  Muestra esta ayuda
  clear                 Limpia la pantalla
  whoami                Muestra el usuario actual
  iwconfig              Lista interfaces inalámbricas
  ifconfig              Lista interfaces de red
  airmon-ng             Estado de modo monitor
  airmon-ng start wlan0 Activa modo monitor en wlan0
  airmon-ng stop wlan0mon  Desactiva modo monitor
  airodump-ng wlan0mon  Escaneo Wi-Fi simulado
  aireplay-ng --help    Ayuda de aireplay-ng (informativa)
  ls                    Lista archivos
  cat ethics.txt        Muestra el código ético
  date                  Fecha y hora`;

const ETHICS = `# Código ético del auditor Wi-Fi
1. Solo audita redes propias o con consentimiento ESCRITO.
2. Documenta el alcance antes de empezar (Rules of Engagement).
3. No exfiltres ni almacenes datos de usuarios.
4. Reporta hallazgos al cliente, no los publiques sin permiso.
5. Si encuentras algo fuera de alcance, detente y comunica.`;

function out(text: string): Entry { return { kind: 'out', text }; }
function ok(text: string): Entry { return { kind: 'ok', text }; }
function err(text: string): Entry { return { kind: 'err', text }; }

export default function Module7Terminal() {
  const [history, setHistory] = useState<Entry[]>([
    ok('WiFi Ethical Lab — terminal simulada v1.0'),
    out('Escribe "help" para ver los comandos disponibles. Esta terminal NO ejecuta nada real.'),
  ]);
  const [input, setInput] = useState('');
  const [monitor, setMonitor] = useState(false);
  const [sound, setSound] = useState(false);
  const [recall, setRecall] = useState<string[]>([]);
  const [recallIdx, setRecallIdx] = useState<number | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [history]);
  useEffect(() => { inputRef.current?.focus(); }, []);

  const click = () => {
    if (!sound) return;
    try {
      const ctx = audioCtxRef.current ?? new (window.AudioContext || (window as any).webkitAudioContext)();
      audioCtxRef.current = ctx;
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.frequency.value = 880 + Math.random() * 200;
      o.type = 'square';
      g.gain.value = 0.015;
      o.connect(g); g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.03);
    } catch {}
  };

  const append = (entries: Entry[]) =>
    setHistory((h) => [...h, ...entries]);

  const run = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) { append([{ kind: 'cmd', text: '' }]); return; }
    setRecall((r) => [...r, cmd].slice(-50));
    setRecallIdx(null);
    append([{ kind: 'cmd', text: cmd }]);

    const [bin, ...args] = cmd.split(/\s+/);
    switch (bin) {
      case 'help':
        append([out(HELP)]); break;
      case 'clear':
      case 'cls':
        setHistory([]); break;
      case 'whoami':
        append([out('kali')]); break;
      case 'date':
        append([out(new Date().toString())]); break;
      case 'ls':
        append([out('captura-01.cap   captura-01.csv   ethics.txt   notes.md')]); break;
      case 'cat':
        if (args[0] === 'ethics.txt') append([out(ETHICS)]);
        else if (args[0]) append([err(`cat: ${args[0]}: No existe (simulación)`)]);
        else append([err('cat: falta operando')]);
        break;
      case 'ifconfig':
        append([out(
`lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536
        inet 127.0.0.1  netmask 255.0.0.0
eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500
        inet 10.0.2.15  netmask 255.255.255.0
${monitor
  ? `wlan0mon: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500\n        unspec 00-C0-CA-AB-CD-EF`
  : `wlan0: flags=4099<UP,BROADCAST,MULTICAST>  mtu 1500\n        ether 00:c0:ca:ab:cd:ef`}`)]);
        break;
      case 'iwconfig':
        append([out(
`lo        no wireless extensions.
eth0      no wireless extensions.
${monitor
  ? `wlan0mon  IEEE 802.11  Mode:Monitor  Frequency:2.437 GHz  Tx-Power=20 dBm`
  : `wlan0     IEEE 802.11  ESSID:off/any  Mode:Managed  Tx-Power=20 dBm`}`)]);
        break;
      case 'airmon-ng': {
        if (args[0] === 'start' && args[1]) {
          setMonitor(true);
          append([
            out(`PHY    Interface   Driver       Chipset`),
            out(`phy0   ${args[1]}      ath9k_htc    Atheros AR9271`),
            out(`        (mac80211 monitor mode vif enabled on [phy0]${args[1]}mon)`),
            ok(`[+] monitor mode enabled on ${args[1]}mon`),
          ]);
        } else if (args[0] === 'stop' && args[1]) {
          setMonitor(false);
          append([ok(`[+] monitor mode disabled on ${args[1]}`)]);
        } else if (args[0] === 'check' && args[1] === 'kill') {
          append([out('Killing NetworkManager (PID 742) and wpa_supplicant (PID 910)')]);
        } else {
          append([out(
`PHY     Interface   Driver       Chipset
phy0    wlan0       ath9k_htc    Atheros AR9271     ${monitor ? '(monitor)' : '(managed)'}`)]);
        }
        break;
      }
      case 'airodump-ng':
        if (!monitor) {
          append([err('airodump-ng: la interfaz no está en modo monitor. Usa: sudo airmon-ng start wlan0')]);
        } else {
          append([out(
` CH  6 ][ Elapsed: 12 s ][ ${new Date().toISOString().slice(0,16).replace('T',' ')}

 BSSID              PWR  Beacons   #Data  CH   ENC   ESSID
 AA:BB:CC:11:22:33  -42       86      24   6  WPA2  LAB_NET_01
 00:1A:2B:3C:4D:5E  -58       54       8   1  WPA2  IoT_Sandbox
 DE:AD:BE:EF:00:01  -67       40       0  11  WPA3  PurpleTeam_AP
 90:5C:44:01:02:03  -83       12       0  11  OPN   Hotspot_Guest`)]);
        }
        break;
      case 'aireplay-ng':
        append([out(
`aireplay-ng (informativo, no se ejecuta aquí)
  -0 N  Modo deauthentication, N paquetes
  -a    BSSID del AP
  -c    MAC del cliente
Recuerda: solo en redes propias o autorizadas.`)]);
        break;
      case 'sudo':
        run(args.join(' '));
        break;
      case 'exit':
        append([out('No te puedes ir, esto es una SPA :)')]);
        break;
      default:
        append([err(`${bin}: comando no encontrado (escribe "help")`)]);
    }
  };

  const onKey = (e: KeyboardEvent<HTMLInputElement>) => {
    click();
    if (e.key === 'Enter') {
      run(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (recall.length === 0) return;
      const idx = recallIdx === null ? recall.length - 1 : Math.max(0, recallIdx - 1);
      setRecallIdx(idx); setInput(recall[idx]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (recallIdx === null) return;
      const idx = recallIdx + 1;
      if (idx >= recall.length) { setRecallIdx(null); setInput(''); }
      else { setRecallIdx(idx); setInput(recall[idx]); }
    } else if (e.key === 'l' && e.ctrlKey) {
      e.preventDefault(); setHistory([]);
    }
  };

  const prompt = monitor ? '┌──(kali㉿lab)-[~] [MONITOR]\n└─$' : '┌──(kali㉿lab)-[~]\n└─$';

  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl md:text-3xl tracking-wider text-white">
            Terminal <span className="text-cyber-green">interactiva</span>
          </h2>
          <p className="text-white/60 text-sm mt-1 flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-cyber-green" />
            Escribe comandos. Las respuestas son simuladas — nada real se ejecuta.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`chip ${monitor ? 'border-cyber-green text-cyber-green' : 'border-cyber-line text-white/50'}`}>
            <TerminalIcon className="h-3 w-3" /> {monitor ? 'wlan0mon · MONITOR' : 'wlan0 · MANAGED'}
          </span>
          <button className="ghost-btn" onClick={() => setSound((s) => !s)} title="Sonido de teclado">
            {sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            {sound ? 'Sonido on' : 'Sonido off'}
          </button>
        </div>
      </header>

      <motion.div
        layout
        className="panel overflow-hidden"
        onClick={() => inputRef.current?.focus()}
      >
        <div className="flex items-center justify-between px-3 py-2 bg-black/60 border-b border-cyber-line">
          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-cyber-danger/80" />
            <span className="h-3 w-3 rounded-full bg-cyber-warn/80" />
            <span className="h-3 w-3 rounded-full bg-cyber-green/80" />
          </div>
          <span className="text-xs text-white/60 font-mono">kali@lab:~</span>
          <div className="w-12" />
        </div>
        <div className="relative p-4 font-mono text-[13px] leading-relaxed h-[460px] overflow-auto">
          <div className="scanline" />
          {history.map((e, i) => (
            <div key={i} className="whitespace-pre-wrap break-words">
              {e.kind === 'cmd' ? (
                <div>
                  <span className="text-cyber-blue">{prompt}</span>{' '}
                  <span className="text-white">{e.text}</span>
                </div>
              ) : e.kind === 'err' ? (
                <div className="text-cyber-danger">{e.text}</div>
              ) : e.kind === 'ok' ? (
                <div className="text-cyber-green">{e.text}</div>
              ) : (
                <div className="text-white/85">{e.text}</div>
              )}
            </div>
          ))}
          <div className="flex items-start gap-2 mt-1">
            <span className="text-cyber-blue whitespace-pre">{prompt}</span>
            <input
              ref={inputRef}
              className="flex-1 bg-transparent outline-none text-white caret-cyber-green"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              spellCheck={false}
              autoComplete="off"
              aria-label="terminal-input"
            />
          </div>
          <div ref={endRef} />
        </div>
      </motion.div>
    </div>
  );
}
