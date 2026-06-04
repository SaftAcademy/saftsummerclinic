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
    <div className="fixed bottom-0 left-0 right-0 bg-primary text-primary-foreground p-4 shadow-2xl z-40 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <div className="container flex items-center justify-between gap-4">
        <div className="flex-1">
          <p className="text-sm md:text-base" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
            Plazas limitadas para Julio 2026
          </p>
        </div>
        <Button
          onClick={handleClick}
          className="bg-accent text-accent-foreground hover:scale-105 active:scale-95 transition-transform duration-150 whitespace-nowrap flex items-center gap-2"
          style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
        >
          QUIERO INFORMACIÓN
          <ChevronDown className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}
