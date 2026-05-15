import { BookOpen, Cpu, Scale, ShieldCheck } from 'lucide-react';
import InfoCard from '../components/InfoCard';
import LegalBanner from '../components/LegalBanner';

export default function Module1Intro() {
  return (
    <div className="space-y-6">
      <header>
        <h2 className="font-display text-2xl md:text-3xl tracking-wider text-white">
          Módulo 1 — <span className="text-cyber-green">Introducción</span>
        </h2>
        <p className="text-white/60 mt-1 text-sm">
          Fundamentos del hacking ético y bases sobre Kali Linux.
        </p>
      </header>

      <LegalBanner />

      <div className="grid md:grid-cols-2 gap-4">
        <InfoCard icon={<Cpu className="h-5 w-5" />} title="¿Qué es Kali Linux?" accent="green">
          Kali Linux es una distribución basada en Debian, especializada en pruebas de seguridad
          ofensiva (pentesting), análisis forense e investigación. Incluye cientos de herramientas
          preinstaladas como <code className="text-cyber-green">aircrack-ng</code>,
          <code className="text-cyber-green"> nmap</code> o
          <code className="text-cyber-green"> wireshark</code>.
        </InfoCard>

        <InfoCard icon={<ShieldCheck className="h-5 w-5" />} title="Hacking ético" accent="blue">
          Disciplina que aplica las mismas técnicas que un atacante, pero con permiso explícito,
          alcance documentado y objetivo defensivo: encontrar y reportar vulnerabilidades para
          ayudar a corregirlas antes de que sean explotadas.
        </InfoCard>

        <InfoCard icon={<Scale className="h-5 w-5" />} title="Pentesting vs. actividad ilegal" accent="warn">
          La diferencia es <span className="text-white">la autorización</span>. Sin un contrato,
          consentimiento explícito o un entorno propio, ejecutar las técnicas que verás aquí
          constituye un delito en la mayoría de jurisdicciones.
        </InfoCard>

        <InfoCard icon={<BookOpen className="h-5 w-5" />} title="Qué aprenderás" accent="green">
          A identificar interfaces inalámbricas, poner una tarjeta en modo monitor, escanear redes
          cercanas, leer una captura de <code className="text-cyber-green">airodump-ng</code>, e
          interpretar los conceptos detrás de las pruebas de desautenticación — todo en un entorno
          simulado y seguro.
        </InfoCard>
      </div>
    </div>
  );
}
