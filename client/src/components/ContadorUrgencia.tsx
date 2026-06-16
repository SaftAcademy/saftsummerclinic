import { useEffect, useState } from 'react';
import { X } from 'lucide-react';

interface TimeRemaining {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
  expired: boolean;
}

export default function ContadorUrgencia() {
  const [timeRemaining, setTimeRemaining] = useState<TimeRemaining>({
    dias: 0,
    horas: 0,
    minutos: 0,
    segundos: 0,
    expired: false,
  });
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const calculateTimeRemaining = () => {
      // Fecha de cierre: 30/06/2026 23:59:00
      const closingDate = new Date('2026-06-30T23:59:00').getTime();
      const now = new Date().getTime();
      const difference = closingDate - now;

      if (difference <= 0) {
        setTimeRemaining({
          dias: 0,
          horas: 0,
          minutos: 0,
          segundos: 0,
          expired: true,
        });
        return;
      }

      const dias = Math.floor(difference / (1000 * 60 * 60 * 24));
      const horas = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutos = Math.floor((difference / 1000 / 60) % 60);
      const segundos = Math.floor((difference / 1000) % 60);

      setTimeRemaining({
        dias,
        horas,
        minutos,
        segundos,
        expired: false,
      });
    };

    calculateTimeRemaining();
    const interval = setInterval(calculateTimeRemaining, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!isVisible || timeRemaining.expired) {
    return null;
  }

  const handleScrollToForm = () => {
    const formularioHero = document.getElementById('formulario-hero');
    if (formularioHero) {
      formularioHero.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-accent to-accent/90 text-white shadow-lg">
      <div className="container flex items-center justify-between gap-4 py-3 px-4">
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div className="flex flex-col gap-2">
            <span className="text-lg font-black whitespace-nowrap" style={{ fontFamily: 'Poppins, sans-serif' }}>
              ⏰ ÚLTIMAS PLAZAS
            </span>
            <button
              onClick={handleScrollToForm}
              className="bg-white text-accent px-4 py-2 rounded-lg font-black text-sm hover:bg-white/90 transition-all duration-200 transform hover:scale-105 active:scale-95 whitespace-nowrap" 
              style={{ fontFamily: 'Poppins, sans-serif' }}
            >
              QUIERO EVALUARLO YA
            </button>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
              Cierre en:
            </span>
            <div className="flex gap-1 items-center">
              <span className="bg-white/20 px-2 py-1 rounded font-black text-sm min-w-[2.5rem] text-center">
                {timeRemaining.dias}d
              </span>
              <span className="text-xs">·</span>
              <span className="bg-white/20 px-2 py-1 rounded font-black text-sm min-w-[2.5rem] text-center">
                {String(timeRemaining.horas).padStart(2, '0')}h
              </span>
              <span className="text-xs">·</span>
              <span className="bg-white/20 px-2 py-1 rounded font-black text-sm min-w-[2.5rem] text-center">
                {String(timeRemaining.minutos).padStart(2, '0')}m
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={() => setIsVisible(false)}
          className="flex-shrink-0 p-1 hover:bg-white/20 rounded transition-colors"
          aria-label="Cerrar contador"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
