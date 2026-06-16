import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronDown } from 'lucide-react';

interface BotónCTAStickyProps {
  formularioId: string;
}

export default function BotónCTASticky({ formularioId }: BotónCTAStickyProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleScroll = () => {
    // Mostrar el botón sticky solo si no estamos en el hero
    const formulario = document.getElementById(formularioId);
    if (formulario) {
      const rect = formulario.getBoundingClientRect();
      // Si el formulario está visible en pantalla, ocultar el botón sticky
      setIsVisible(rect.top > window.innerHeight);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [formularioId]);

  const handleClick = () => {
    const formulario = document.getElementById(formularioId);
    if (formulario) {
      formulario.scrollIntoView({ behavior: 'smooth', block: 'start' });
      // Focus en el primer input
      const firstInput = formulario.querySelector('input');
      if (firstInput) {
        setTimeout(() => firstInput.focus(), 500);
      }
    }
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-primary text-primary-foreground p-4 shadow-2xl z-40 animate-in fade-in slide-in-from-bottom-4 duration-300 border-t-4 border-accent">
      <div className="container flex items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm md:text-base font-bold" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, color: '#F28C00' }}>
            ⏰ Plazas limitadas para Julio 2026
          </p>
        </div>
        <Button
          onClick={handleClick}
          className="bg-accent hover:bg-accent/90 text-black font-black text-base md:text-lg px-6 md:px-8 py-3 md:py-4 rounded-lg hover:scale-110 active:scale-95 transition-all duration-150 whitespace-nowrap flex items-center gap-2 shadow-lg hover:shadow-xl hover:shadow-accent/50 animate-pulse"
          style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 900 }}
        >
          🚀 QUIERO EVALUAR A MI HIJO
          <ChevronDown className="w-5 h-5" />
        </Button>
      </div>
    </div>
  );
}
