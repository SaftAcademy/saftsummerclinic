import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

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
  
  const [isSubmitting, setIsSubmitting] = useState(false);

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

    setIsSubmitting(true);

    try {
      // Simular envío del formulario
      // En producción, esto se conectaría a un backend o servicio de CRM
      console.log('Formulario enviado:', formData);
      
      // Simular delay de envío
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success('¡Perfecto! Te llamaremos pronto para explicarte todo sobre el Clínic.');
      
      // Limpiar formulario
      setFormData({
        nombrePadre: '',
        nombreJugador: '',
        edadJugador: '',
        telefono: '',
        email: '',
      });
    } catch (error) {
      toast.error('Hubo un error. Por favor, intenta de nuevo.');
    } finally {
      setIsSubmitting(false);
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
        disabled={isSubmitting}
        className="w-full btn-accent py-3 text-base"
        style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
      >
        {isSubmitting ? 'Enviando...' : 'QUIERO RECIBIR INFORMACIÓN'}
      </Button>

      <p className="text-xs text-muted-foreground text-center" style={{ fontFamily: 'Inter, sans-serif' }}>
        {variant === 'hero' 
          ? 'Te llamaremos personalmente para explicarte el Clínic y resolver cualquier duda.'
          : 'Te ayudaremos a valorar si este Clínic encaja con tu hijo y resolveremos cualquier duda antes de formalizar la inscripción.'}
      </p>
    </form>
  );
}
