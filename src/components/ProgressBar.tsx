import { motion } from 'framer-motion';

export default function ProgressBar({ value, total }: { value: number; total: number }) {
  const pct = Math.round((value / total) * 100);
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-1.5 text-[11px] uppercase tracking-widest">
        <span className="text-white/60">Progreso del curso</span>
        <span className="text-cyber-green">{value}/{total} · {pct}%</span>
      </div>
      <div className="h-2 rounded-full bg-cyber-line/60 overflow-hidden border border-cyber-line">
        <motion.div
          className="h-full bg-gradient-to-r from-cyber-blue via-cyber-green to-cyber-neon shadow-glow-green"
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
}
