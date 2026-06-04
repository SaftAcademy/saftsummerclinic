import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqItems = [
  {
    id: 'edad',
    pregunta: '¿Desde qué edad se puede participar?',
    respuesta: 'Trabajamos con jugadores desde los 7 años. Cada grupo está organizado por edades y nivel de desarrollo para asegurar que cada jugador reciba el acompañamiento adecuado.',
  },
  {
    id: 'grupos',
    pregunta: '¿Hay grupos por edad y nivel?',
    respuesta: 'Sí. Organizamos grupos reducidos por edad y nivel de juego. Esto nos permite ofrecer atención individualizada y correcciones específicas para cada jugador.',
  },
  {
    id: 'experiencia',
    pregunta: '¿Es necesario tener experiencia previa?',
    respuesta: 'No. Trabajamos con jugadores de todos los niveles. Lo importante es la actitud, la predisposición a aprender y el deseo de mejorar. Marc y su equipo adaptan el trabajo a cada jugador.',
  },
  {
    id: 'inscripcion',
    pregunta: '¿Cómo funciona la inscripción?',
    respuesta: 'Después de dejar tus datos, nos pondremos en contacto contigo por teléfono para explicarte todos los detalles del Clínic, resolver tus dudas y formalizar la inscripción.',
  },
  {
    id: 'lluvia',
    pregunta: '¿Qué pasa si llueve?',
    respuesta: 'El Clínic se realiza en instalaciones cubiertas y al aire libre. En caso de lluvia, contamos con espacios cubiertos para continuar con el entrenamiento sin interrupciones.',
  },
  {
    id: 'plazas',
    pregunta: '¿Las plazas son limitadas?',
    respuesta: 'Sí. Mantenemos grupos reducidos para garantizar atención individualizada. Por eso es importante que te inscribas cuanto antes si estás interesado.',
  },
];

export default function FAQAccordion() {
  return (
    <Accordion type="single" collapsible className="w-full space-y-3">
      {faqItems.map((item) => (
        <AccordionItem
          key={item.id}
          value={item.id}
          className="border border-border rounded-lg px-4 hover:border-accent transition-colors duration-200"
        >
          <AccordionTrigger className="text-base hover:text-accent transition-colors duration-200 py-4" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
            {item.pregunta}
          </AccordionTrigger>
          <AccordionContent className="text-base text-muted-foreground pb-4" style={{ fontFamily: 'Inter, sans-serif' }}>
            {item.respuesta}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
