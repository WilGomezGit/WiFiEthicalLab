import { ShieldAlert } from 'lucide-react';

export default function LegalBanner({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <div className="flex items-center gap-2 text-[11px] text-cyber-warn/90 font-mono uppercase tracking-widest">
        <ShieldAlert className="h-3.5 w-3.5" />
        Solo para laboratorios autorizados — Uso educativo
      </div>
    );
  }
  return (
    <div className="panel p-4 border-cyber-warn/40 bg-cyber-warn/[0.04]">
      <div className="flex items-start gap-3">
        <div className="p-2 rounded-md bg-cyber-warn/10 border border-cyber-warn/30">
          <ShieldAlert className="h-5 w-5 text-cyber-warn" />
        </div>
        <div className="text-sm text-white/85">
          <div className="font-display tracking-wider text-cyber-warn mb-1">AVISO LEGAL Y ÉTICO</div>
          <p className="leading-relaxed">
            Esta plataforma es <span className="text-white font-semibold">100% educativa</span>. Las
            simulaciones aquí mostradas están diseñadas para enseñar conceptos de auditoría Wi-Fi en
            <span className="text-cyber-green"> entornos de laboratorio autorizados</span> (tus propias
            redes o redes para las que tengas permiso explícito por escrito). El uso de estas técnicas
            contra redes ajenas sin consentimiento es ilegal en la mayoría de jurisdicciones y
            contrario a los principios del hacking ético.
          </p>
        </div>
      </div>
    </div>
  );
}
