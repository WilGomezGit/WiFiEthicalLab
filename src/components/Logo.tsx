import { Wifi } from 'lucide-react';

export default function Logo({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const dim = size === 'lg' ? 'h-12 w-12' : size === 'sm' ? 'h-7 w-7' : 'h-9 w-9';
  const text = size === 'lg' ? 'text-3xl' : size === 'sm' ? 'text-base' : 'text-xl';
  return (
    <div className="flex items-center gap-3 select-none">
      <div className={`${dim} grid place-items-center rounded-lg border border-cyber-green/60 bg-cyber-green/10 shadow-glow-green`}>
        <Wifi className="text-cyber-green h-[60%] w-[60%]" />
      </div>
      <div className="leading-none">
        <div className={`${text} font-display font-bold tracking-widest`}>
          <span className="text-white">WiFi</span>
          <span className="text-cyber-green">·</span>
          <span className="text-cyber-blue">ETHICAL</span>
          <span className="text-cyber-green">·</span>
          <span className="text-white">LAB</span>
        </div>
        <div className="text-[10px] uppercase tracking-[0.35em] text-white/40 mt-1">
          security training platform
        </div>
      </div>
    </div>
  );
}
