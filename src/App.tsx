import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  BookOpen, Network, Radar, Search, Activity, FlaskConical, Terminal as TerminalIcon,
  ChevronLeft, ChevronRight, Trophy, Check, Menu, X, Home as HomeIcon, ShieldCheck,
} from 'lucide-react';
import MatrixBackground from './components/MatrixBackground';
import LegalBanner from './components/LegalBanner';
import Logo from './components/Logo';
import ProgressBar from './components/ProgressBar';
import InstallPrompt from './components/InstallPrompt';
import Module1Intro from './modules/Module1Intro';
import Module2Interfaces from './modules/Module2Interfaces';
import Module3MonitorMode from './modules/Module3MonitorMode';
import Module4Scan from './modules/Module4Scan';
import Module5Monitor from './modules/Module5Monitor';
import Module6Lab from './modules/Module6Lab';
import Module7Terminal from './modules/Module7Terminal';

interface Module {
  id: string;
  label: string;
  icon: React.ReactNode;
  Component: () => JSX.Element;
}

const MODULES: Module[] = [
  { id: 'm1', label: 'Introducción',       icon: <BookOpen className="h-4 w-4" />,      Component: Module1Intro },
  { id: 'm2', label: 'Interfaces de red',  icon: <Network className="h-4 w-4" />,       Component: Module2Interfaces },
  { id: 'm3', label: 'Modo monitor',       icon: <Radar className="h-4 w-4" />,         Component: Module3MonitorMode },
  { id: 'm4', label: 'Escaneo Wi-Fi',      icon: <Search className="h-4 w-4" />,        Component: Module4Scan },
  { id: 'm5', label: 'Monitoreo',          icon: <Activity className="h-4 w-4" />,      Component: Module5Monitor },
  { id: 'm6', label: 'Laboratorio',        icon: <FlaskConical className="h-4 w-4" />,  Component: Module6Lab },
  { id: 'm7', label: 'Terminal',           icon: <TerminalIcon className="h-4 w-4" />,  Component: Module7Terminal },
];

const STORAGE_KEY = 'wel.progress.v1';

interface Achievement {
  id: string;
  title: string;
  hint: string;
  unlocked: (completed: string[]) => boolean;
}

const ACHIEVEMENTS: Achievement[] = [
  { id: 'first',   title: 'Primer contacto',     hint: 'Completa el módulo 1', unlocked: (c) => c.includes('m1') },
  { id: 'monitor', title: 'Modo monitor activo', hint: 'Completa el módulo 3', unlocked: (c) => c.includes('m3') },
  { id: 'scan',    title: 'Cazador de señales',  hint: 'Completa el módulo 4', unlocked: (c) => c.includes('m4') },
  { id: 'ethics',  title: 'Hacker ético',        hint: 'Completa el módulo 6', unlocked: (c) => c.includes('m6') },
  { id: 'all',     title: 'Auditor certificado', hint: 'Completa todos los módulos', unlocked: (c) => MODULES.every((m) => c.includes(m.id)) },
];

export default function App() {
  const [route, setRoute] = useState<'home' | 'tutorial'>('home');
  const [current, setCurrent] = useState(0);
  const [completed, setCompleted] = useState<string[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setCompleted(parsed.completed ?? []);
        if (typeof parsed.current === 'number') setCurrent(parsed.current);
      }
    } catch {}
  }, []);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ completed, current })); } catch {}
  }, [completed, current]);

  const markComplete = (id: string) => setCompleted((c) => (c.includes(id) ? c : [...c, id]));

  const unlocked = useMemo(() => ACHIEVEMENTS.filter((a) => a.unlocked(completed)), [completed]);

  return (
    <div className="min-h-screen relative">
      <MatrixBackground opacity={route === 'home' ? 0.22 : 0.1} />
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none -z-10" />

      <InstallPrompt />

      <AnimatePresence mode="wait">
        {route === 'home' ? (
          <Home key="home" onStart={() => setRoute('tutorial')} completed={completed.length} total={MODULES.length} />
        ) : (
          <Tutorial
            key="tut"
            modules={MODULES}
            current={current}
            setCurrent={setCurrent}
            completed={completed}
            markComplete={markComplete}
            achievements={ACHIEVEMENTS}
            unlocked={unlocked}
            onHome={() => setRoute('home')}
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function Home({ onStart, completed, total }: { onStart: () => void; completed: number; total: number }) {
  return (
    <motion.main
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-screen flex flex-col"
    >
      <header className="flex items-center justify-between px-6 md:px-10 py-5">
        <Logo size="md" />
        <LegalBanner compact />
      </header>

      <section className="flex-1 grid place-items-center px-6 md:px-10">
        <div className="max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 chip border-cyber-green/40 text-cyber-green mb-6"
          >
            <ShieldCheck className="h-3 w-3" /> plataforma educativa · laboratorios autorizados
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="font-display text-3xl sm:text-5xl md:text-6xl tracking-widest leading-tight"
          >
            <span className="text-white">Curso interactivo de</span><br />
            <span className="text-cyber-green drop-shadow-[0_0_20px_rgba(0,255,136,0.45)]">Hacking Ético</span>{' '}
            <span className="text-white">y</span>{' '}
            <span className="text-cyber-blue drop-shadow-[0_0_20px_rgba(0,212,255,0.45)]">Auditoría Wi-Fi</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
            className="mt-6 text-white/70 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Aprende paso a paso a usar las herramientas Wi-Fi de Kali Linux —
            <span className="text-cyber-green"> iwconfig</span>,
            <span className="text-cyber-green"> airmon-ng</span>,
            <span className="text-cyber-green"> airodump-ng</span> y
            <span className="text-cyber-green"> aireplay-ng</span> — en un entorno 100% simulado,
            seguro y orientado a laboratorios autorizados.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-4"
          >
            <button className="neon-btn text-base" onClick={onStart}>
              ▶ Comenzar
            </button>
            <a className="ghost-btn" href="#features">explorar el curso</a>
          </motion.div>

          {completed > 0 && (
            <div className="mt-8 max-w-md mx-auto">
              <ProgressBar value={completed} total={total} />
              <p className="text-xs text-white/50 mt-2">Continúa desde donde lo dejaste.</p>
            </div>
          )}
        </div>
      </section>

      <section id="features" className="px-6 md:px-10 pb-16">
        <div className="max-w-5xl mx-auto grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { t: '7 módulos guiados', d: 'De cero a auditor Wi-Fi en un solo flujo.' },
            { t: 'Terminal simulada', d: 'Ejecuta comandos sin riesgo, con respuestas realistas.' },
            { t: 'Logros y progreso', d: 'Tu avance queda guardado en este navegador.' },
            { t: 'Ético por diseño', d: 'Sin ataques reales — solo aprendizaje.' },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: 0.05 * i }}
              className="panel p-4 hover:border-cyber-green/60 hover:shadow-glow-green transition-all"
            >
              <div className="text-cyber-green font-display tracking-wider text-sm">{f.t}</div>
              <div className="text-white/65 text-xs mt-1.5 leading-relaxed">{f.d}</div>
            </motion.div>
          ))}
        </div>
      </section>

      <footer className="border-t border-cyber-line/60 px-6 md:px-10 py-4 text-[11px] text-white/40 font-mono flex items-center justify-between flex-wrap gap-2">
        <span>© {new Date().getFullYear()} WiFi Ethical Lab — Plataforma educativa</span>
        <span>v1.0 · build cyber-edition</span>
      </footer>
    </motion.main>
  );
}

function Tutorial({
  modules, current, setCurrent, completed, markComplete, achievements, unlocked,
  onHome, sidebarOpen, setSidebarOpen,
}: {
  modules: Module[];
  current: number; setCurrent: (n: number) => void;
  completed: string[]; markComplete: (id: string) => void;
  achievements: Achievement[]; unlocked: Achievement[];
  onHome: () => void;
  sidebarOpen: boolean; setSidebarOpen: (o: boolean) => void;
}) {
  const mod = modules[current];
  const ModuleEl = mod.Component;

  const go = (d: number) => {
    const next = Math.min(modules.length - 1, Math.max(0, current + d));
    setCurrent(next);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="min-h-screen flex"
    >
      {/* Sidebar */}
      <aside className={`fixed md:static z-30 top-0 left-0 h-full md:h-auto w-72 md:w-72 shrink-0 border-r border-cyber-line bg-cyber-bg/95 backdrop-blur-md transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="p-4 flex items-center justify-between border-b border-cyber-line">
          <Logo size="sm" />
          <button className="md:hidden ghost-btn !px-2 !py-1" onClick={() => setSidebarOpen(false)}>
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="p-4 space-y-1">
          <button className="ghost-btn w-full justify-start" onClick={onHome}>
            <HomeIcon className="h-4 w-4" /> inicio
          </button>
          <div className="text-[10px] uppercase tracking-widest text-white/40 px-2 pt-4 pb-1">Módulos</div>
          {modules.map((m, i) => {
            const isCurrent = i === current;
            const isDone = completed.includes(m.id);
            return (
              <button
                key={m.id}
                onClick={() => { setCurrent(i); setSidebarOpen(false); }}
                className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm font-mono transition
                  ${isCurrent
                    ? 'bg-cyber-green/10 border border-cyber-green/40 text-cyber-green shadow-glow-green'
                    : 'border border-transparent text-white/75 hover:border-cyber-line hover:bg-white/[0.03]'}`}
              >
                <span className="flex items-center gap-2">
                  <span className={`w-5 text-center ${isCurrent ? 'text-cyber-green' : 'text-white/40'}`}>{i + 1}</span>
                  {m.icon}
                  <span>{m.label}</span>
                </span>
                {isDone && <Check className="h-4 w-4 text-cyber-green" />}
              </button>
            );
          })}
        </div>

        <div className="p-4 border-t border-cyber-line space-y-3">
          <ProgressBar value={completed.length} total={modules.length} />
          <div>
            <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-white/40 mb-2">
              <Trophy className="h-3 w-3 text-cyber-warn" /> Logros · {unlocked.length}/{achievements.length}
            </div>
            <div className="space-y-1.5">
              {achievements.map((a) => {
                const ok = a.unlocked(completed);
                return (
                  <div
                    key={a.id}
                    className={`flex items-start gap-2 text-[11px] p-1.5 rounded-md border
                      ${ok ? 'border-cyber-warn/40 bg-cyber-warn/[0.05] text-cyber-warn' : 'border-cyber-line text-white/40'}`}
                    title={a.hint}
                  >
                    <Trophy className={`h-3 w-3 mt-0.5 ${ok ? 'text-cyber-warn' : 'text-white/30'}`} />
                    <div>
                      <div className={ok ? 'text-white' : ''}>{a.title}</div>
                      <div className="opacity-70">{a.hint}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </aside>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black/60 z-20 md:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-10 border-b border-cyber-line bg-cyber-bg/85 backdrop-blur-md px-4 md:px-8 py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button className="md:hidden ghost-btn !px-2 !py-1" onClick={() => setSidebarOpen(true)} aria-label="menu">
              <Menu className="h-4 w-4" />
            </button>
            <span className="chip border-cyber-blue/40 text-cyber-blue">
              módulo {current + 1}/{modules.length}
            </span>
            <span className="hidden sm:inline text-sm text-white/60 font-mono">{mod.label}</span>
          </div>
          <LegalBanner compact />
        </header>

        <main className="flex-1 px-4 md:px-8 py-6 md:py-10 max-w-5xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={mod.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
            >
              <ModuleEl />

              <div className="mt-10 panel p-4 flex flex-wrap items-center justify-between gap-3">
                <button
                  className="ghost-btn disabled:opacity-30"
                  disabled={current === 0}
                  onClick={() => go(-1)}
                >
                  <ChevronLeft className="h-4 w-4" /> anterior
                </button>

                <button
                  className={`neon-btn ${completed.includes(mod.id) ? 'opacity-70' : ''}`}
                  onClick={() => markComplete(mod.id)}
                >
                  <Check className="h-4 w-4" />
                  {completed.includes(mod.id) ? 'Módulo completado' : 'Marcar como completado'}
                </button>

                <button
                  className="blue-btn disabled:opacity-30"
                  disabled={current === modules.length - 1}
                  onClick={() => go(1)}
                >
                  siguiente <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </main>

        <footer className="border-t border-cyber-line/60 px-4 md:px-8 py-3 text-[11px] text-white/40 font-mono">
          <span>WiFi Ethical Lab — uso educativo · sin tráfico real ni paquetes enviados</span>
        </footer>
      </div>
    </motion.div>
  );
}
