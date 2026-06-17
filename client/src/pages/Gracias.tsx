import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';

export default function Gracias() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Disparar evento de Lead en Meta Pixel cuando se carga esta página
    if ((window as any).fbq) {
      (window as any).fbq('track', 'Lead', {
        currency: 'EUR',
      });
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50 flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full text-center space-y-6">
        {/* Checkmark Icon */}
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center animate-in fade-in zoom-in duration-500">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
        </div>

        {/* Main Message */}
        <div className="space-y-3">
          <h1
            className="text-3xl md:text-4xl font-black text-slate-900"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            ¡Perfecto!
          </h1>
          <p
            className="text-lg text-slate-600"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Hemos recibido tus datos correctamente.
          </p>
        </div>

        {/* Secondary Message */}
        <div className="bg-accent/10 border border-accent/20 rounded-lg p-4">
          <p
            className="text-base text-slate-700"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            En menos de <span className="font-bold">24 horas</span> nos pondremos en contacto contigo desde <span className="font-bold">SAFT Academy</span> para explicarte todo sobre el Clínic.
          </p>
        </div>

        {/* Additional Info */}
        <div className="space-y-2 pt-4">
          <p
            className="text-sm text-slate-500"
            style={{ fontFamily: 'Inter, sans-serif' }}
          >
            Nos puedes contactar en{' '}
            <a
              href="https://www.instagram.com/saftacademy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:underline font-semibold"
            >
              @saftacademy
            </a>
            {' '}en Instagram.
          </p>
        </div>

        {/* CTA Button */}
        <Button
          onClick={() => setLocation('/')}
          className="w-full py-3 text-base font-bold bg-accent hover:bg-accent/90 text-white transition-colors"
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          Volver al inicio
        </Button>
      </div>
    </div>
  );
}
