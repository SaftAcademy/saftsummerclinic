import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';
import { captureUTMParams, fireMetaLeadEvent } from '@/lib/utm';

interface FormularioLeadProps {
  variant?: 'hero' | 'cierre';
}

export default function FormularioLead({ variant = 'hero' }: FormularioLeadProps) {
  const [formData, setFormData] = useState({
    nombrePadre: '',
    nombreJugador: '',
    edadJugador: '',
    telefono: '',
    email: '',
  });

  const [utmParams, setUtmParams] = useState({
    utmSource: null as string | null,
    utmMedium: null as string | null,
    utmCampaign: null as string | null,
    utmContent: null as string | null,
    utmTerm: null as string | null,
  });
  
  const createLeadMutation = trpc.leads.create.useMutation();

  // Capturar UTMs al montar el componente
  useEffect(() => {
    const params = captureUTMParams();
    setUtmParams(params);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validación básica
    if (!formData.nombrePadre || !formData.nombreJugador || !formData.edadJugador || !formData.telefono || !formData.email) {
      toast.error('Por favor, completa todos los campos');
      return;
    }

    try {
      const result = await createLeadMutation.mutateAsync({
        nombrePadre: formData.nombrePadre,
        nombreJugador: formData.nombreJugador,
        edadJugador: parseInt(formData.edadJugador),
        telefono: formData.telefono,
        email: formData.email,
        // Enviar UTMs
        utmSource: utmParams.utmSource,
        utmMedium: utmParams.utmMedium,
        utmCampaign: utmParams.utmCampaign,
        utmContent: utmParams.utmContent,
        utmTerm: utmParams.utmTerm,
      });

      if (result.success) {
        // Disparar evento Lead en Meta Pixel
        fireMetaLeadEvent({
          nombrePadre: formData.nombrePadre,
          nombreJugador: formData.nombreJugador,
          email: formData.email,
          telefono: formData.telefono,
          edadJugador: parseInt(formData.edadJugador),
        });

        toast.success('¡Perfecto! Te llamaremos pronto para explicarte todo sobre el Clínic.');
        
        // Limpiar formulario
        setFormData({
          nombrePadre: '',
          nombreJugador: '',
          edadJugador: '',
          telefono: '',
          email: '',
        });
      } else {
        toast.error('Hubo un error al guardar tus datos. Por favor, intenta de nuevo.');
      }
    } catch (error) {
      console.error('Error al crear lead:', error);
      toast.error('Hubo un error. Por favor, intenta de nuevo.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="nombrePadre" className="text-sm" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
            Tu nombre
          </Label>
          <Input
            id="nombrePadre"
            name="nombrePadre"
            type="text"
            placeholder="Nombre y apellido"
            value={formData.nombrePadre}
            onChange={handleChange}
            className=""
            style={{ fontFamily: 'Inter, sans-serif' }}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="nombreJugador" className="text-sm" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
            Nombre del jugador
          </Label>
          <Input
            id="nombreJugador"
            name="nombreJugador"
            type="text"
            placeholder="Nombre de tu hijo/a"
            value={formData.nombreJugador}
            onChange={handleChange}
            className=""
            style={{ fontFamily: 'Inter, sans-serif' }}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="edadJugador" className="text-sm" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
            Edad del jugador
          </Label>
          <Input
            id="edadJugador"
            name="edadJugador"
            type="number"
            placeholder="Edad"
            min="7"
            max="18"
            value={formData.edadJugador}
            onChange={handleChange}
            className=""
            style={{ fontFamily: 'Inter, sans-serif' }}
            required
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="telefono" className="text-sm" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
            Teléfono
          </Label>
          <Input
            id="telefono"
            name="telefono"
            type="tel"
            placeholder="+34 XXX XX XX XX"
            value={formData.telefono}
            onChange={handleChange}
            className=""
            style={{ fontFamily: 'Inter, sans-serif' }}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email" className="text-sm" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
          Email
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="tu@email.com"
          value={formData.email}
          onChange={handleChange}
          className=""
          style={{ fontFamily: 'Inter, sans-serif' }}
          required
        />
      </div>

      <Button
        type="submit"
        disabled={createLeadMutation.isPending}
        className="w-full py-3 text-base font-black text-white bg-accent hover:bg-accent/90 transition-colors"
        style={{ fontFamily: 'Poppins, sans-serif' }}
      >
        {createLeadMutation.isPending ? 'Enviando...' : 'EVALÚA GRATIS'}
      </Button>

      <p className="text-xs text-muted-foreground text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
        {variant === 'hero' 
          ? 'Te llamaremos personalmente para explicarte el Clínic y resolver cualquier duda.'
          : 'Te ayudaremos a valorar si este Clínic encaja con tu hijo y resolveremos cualquier duda antes de formalizar la inscripción.'}
      </p>
    </form>
  );
}
