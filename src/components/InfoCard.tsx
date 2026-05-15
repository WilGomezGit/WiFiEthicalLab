import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export default function InfoCard({
  icon, title, children, accent = 'green',
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  accent?: 'green' | 'blue' | 'warn';
}) {
  const accents: Record<string, string> = {
    green: 'border-cyber-green/40 hover:border-cyber-green hover:shadow-glow-green',
    blue: 'border-cyber-blue/40 hover:border-cyber-blue hover:shadow-glow-blue',
    warn: 'border-cyber-warn/40 hover:border-cyber-warn',
  };
  const iconBg: Record<string, string> = {
    green: 'bg-cyber-green/10 text-cyber-green border-cyber-green/30',
    blue: 'bg-cyber-blue/10 text-cyber-blue border-cyber-blue/30',
    warn: 'bg-cyber-warn/10 text-cyber-warn border-cyber-warn/30',
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`panel p-5 transition-all ${accents[accent]}`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-md border ${iconBg[accent]}`}>{icon}</div>
        <div className="flex-1">
          <h4 className="font-display tracking-wider text-white mb-2">{title}</h4>
          <div className="text-sm text-white/75 leading-relaxed">{children}</div>
        </div>
      </div>
    </motion.div>
  );
}
