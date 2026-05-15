import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';

export type TermLine =
  | { kind: 'cmd'; text: string }
  | { kind: 'out'; text: string }
  | { kind: 'ok'; text: string }
  | { kind: 'warn'; text: string }
  | { kind: 'err'; text: string };

interface Props {
  title?: string;
  prompt?: string;
  lines: TermLine[];
  /** Type out lines progressively */
  animate?: boolean;
  /** ms per line */
  speed?: number;
  className?: string;
}

const colorFor = (k: TermLine['kind']) => {
  switch (k) {
    case 'cmd': return 'text-cyber-green';
    case 'ok': return 'text-cyber-green';
    case 'warn': return 'text-cyber-warn';
    case 'err': return 'text-cyber-danger';
    default: return 'text-white/85';
  }
};

export default function Terminal({
  title = 'kali@lab:~',
  prompt = '┌──(kali㉿lab)-[~]\n└─$',
  lines,
  animate = true,
  speed = 380,
  className = '',
}: Props) {
  const [visible, setVisible] = useState(animate ? 0 : lines.length);
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!animate) {
      setVisible(lines.length);
      return;
    }
    setVisible(0);
    let i = 0;
    const id = window.setInterval(() => {
      i++;
      setVisible(i);
      if (i >= lines.length) window.clearInterval(id);
    }, speed);
    return () => window.clearInterval(id);
  }, [lines, animate, speed]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [visible]);

  return (
    <div className={`panel overflow-hidden ${className}`}>
      <div className="flex items-center justify-between px-3 py-2 bg-black/60 border-b border-cyber-line">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-cyber-danger/80" />
          <span className="h-3 w-3 rounded-full bg-cyber-warn/80" />
          <span className="h-3 w-3 rounded-full bg-cyber-green/80" />
        </div>
        <div className="flex items-center gap-2 text-xs text-white/60">
          <TerminalIcon className="h-3.5 w-3.5 text-cyber-green" />
          <span className="font-mono">{title}</span>
        </div>
        <div className="w-12" />
      </div>
      <div className="relative p-4 font-mono text-[13px] leading-relaxed max-h-[420px] overflow-auto">
        <div className="scanline" />
        {lines.slice(0, visible).map((ln, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
            className={`${colorFor(ln.kind)} whitespace-pre-wrap break-words`}
          >
            {ln.kind === 'cmd' ? (
              <span>
                <span className="text-cyber-blue">{prompt}</span>{' '}
                <span className="text-white">{ln.text}</span>
              </span>
            ) : (
              ln.text
            )}
          </motion.div>
        ))}
        {visible < lines.length && (
          <div className="text-cyber-green term-cursor inline-block" />
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
}
