import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FormularioLead from '@/components/FormularioLead';
import BotónCTASticky from '@/components/BotónCTASticky';
import FAQAccordion from '@/components/FAQAccordion';
import { Button } from '@/components/ui/button';
import { Flame, Users, Trophy, Calendar, MapPin, DollarSign, CheckCircle2 } from 'lucide-react';

/**
 * Landing Page SAFT Academy Clínic Julio 2026
 * Diseño: Minimalismo Deportivo Profesional
 * Objetivo: Captación de leads con máxima conversión
 * Prioridad: Conversión sobre estética
 */

export default function Home() {
  const [expandedBenefit, setExpandedBenefit] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* CTA Sticky Button */}
      <BotónCTASticky formularioId="formulario-hero" />

      {/* BLOQUE 1: HERO + FORMULARIO */}
      <section className="bg-gradient-to-b from-primary to-primary/95 text-primary-foreground pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="container">
          {/* Badge Superior */}
          <div className="flex justify-center mb-8">
            <Badge className="bg-accent text-accent-foreground px-4 py-2 text-sm flex items-center gap-2" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
              <Flame className="w-4 h-4" />
              Julio 2026 · Grupos reducidos · Plazas limitadas
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Contenido Izquierda */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800 }}>
                Tu hijo no será uno más dentro de un grupo.
              </h1>

              <p className="text-lg md:text-xl leading-relaxed text-primary-foreground/90" style={{ fontFamily: 'Inter, sans-serif' }}>
                Este verano ayudamos a jóvenes futbolistas a llegar mejor preparados a septiembre mediante un seguimiento individualizado que desarrolla su confianza, su mentalidad y su rendimiento dentro y fuera del campo.
              </p>

              {/* Prueba Social Rápida */}
              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Más de 800 jugadores entrenados desde 2020</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Familias que repiten año tras año</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Grupos reducidos y seguimiento individualizado</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Desde los 7 años</span>
                </div>
              </div>
            </div>

            {/* Formulario Derecha */}
            <div id="formulario-hero" className="bg-white text-foreground rounded-xl p-6 md:p-8 shadow-2xl">
              <h2 className="text-2xl mb-6" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>Solicita información</h2>
              <FormularioLead variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 2: EL PROBLEMA */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Contenido */}
            <div className="space-y-6 order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                El verano puede marcar la diferencia.
              </h2>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Muchos jugadores pasan semanas sin recibir correcciones, sin competir y sin trabajar aspectos importantes de su desarrollo. Cuando vuelven en septiembre necesitan recuperar ritmo, confianza y sensaciones.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Otros aprovechan ese tiempo para seguir creciendo.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground font-600" style={{ fontFamily: "Inter, sans-serif" }}>
                No se trata de entrenar más. Se trata de aprovechar mejor el verano.
              </p>
            </div>

            {/* Imagen Placeholder */}
            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-64 md:h-80 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Users className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Entrenamiento real - Jugadores trabajando</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 3: EL DIFERENCIAL */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Cada jugador necesita algo diferente.
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            En SAFT creemos que no todos los jugadores aprenden igual ni necesitan lo mismo. Por eso trabajamos con grupos reducidos y atención individualizada para entender qué necesita cada jugador y ayudarle a progresar.
          </p>

          {/* Grid de Beneficios */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              { icon: Users, title: 'Atención individualizada', desc: 'Cada jugador recibe seguimiento personalizado' },
              { icon: Trophy, title: 'Correcciones constantes', desc: 'Feedback directo en cada sesión' },
              { icon: CheckCircle2, title: 'Seguimiento real', desc: 'Evolución documentada y comunicada' },
              { icon: Flame, title: 'Desarrollo de confianza', desc: 'Mentalidad ganadora y autoestima' },
              { icon: Users, title: 'Mejora de hábitos', desc: 'Disciplina y profesionalismo' },
              { icon: Trophy, title: 'Entorno profesional', desc: 'Metodología de alto rendimiento' },
            ].map((benefit, idx) => (
              <Card
                key={idx}
                className="p-6 border-2 border-border hover:border-accent hover:shadow-lg transition-all duration-300 cursor-pointer"
                onClick={() => setExpandedBenefit(expandedBenefit === benefit.title ? null : benefit.title)}
              >
                <div className="flex items-start gap-4">
                  <benefit.icon className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-base text-primary mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                      {benefit.desc}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <div className="text-center">
            <Button className="btn-accent">
              QUIERO RECIBIR INFORMACIÓN
            </Button>
          </div>
        </div>
      </section>

      {/* BLOQUE 4: CASO DANIELA */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Imagen */}
            <div>
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-xl h-64 md:h-80 flex items-center justify-center border-2 border-dashed border-accent/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-accent/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Fotografía de Daniela</p>
                </div>
              </div>
            </div>

            {/* Contenido */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Un ejemplo de lo que puede ocurrir cuando un jugador recibe el acompañamiento adecuado.
              </h2>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Daniela empezó siendo una jugadora más dentro del programa.
              </p>

              <p className="text-xl text-accent" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Hoy forma parte del FC Barcelona.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Cada jugador tiene un camino diferente. Nuestro trabajo consiste en ayudarle a recorrer el suyo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 5: INFORMACIÓN PRÁCTICA */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Información del Clínic
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Calendar, label: 'Fechas', value: 'Del 1 al 31 de julio' },
              { icon: Calendar, label: 'Horarios', value: 'Mañana y tarde' },
              { icon: Users, label: 'Edades', value: 'Desde 7 años' },
              { icon: MapPin, label: 'Ubicación', value: 'Barcelona' },
              { icon: DollarSign, label: 'Precio', value: 'Consultar' },
              { icon: CheckCircle2, label: 'Plazas', value: 'Limitadas' },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border-2 border-border hover:border-primary transition-colors duration-300">
                <div className="flex items-start gap-4">
                  <item.icon className="w-8 h-8 text-primary flex-shrink-0" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1" style={{ fontFamily: "Inter, sans-serif" }}>
                      {item.label}
                    </p>
                    <p className="text-base text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                      {item.value}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 6: MARC UCEDA */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Imagen */}
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-64 md:h-80 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Retrato de Marc Uceda</p>
                </div>
              </div>
            </div>

            {/* Contenido */}
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                La persona detrás del proyecto.
              </h2>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Soy Marc Uceda. Desde 2020 he acompañado a cientos de jóvenes futbolistas en su desarrollo deportivo y personal.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Mi trabajo no consiste únicamente en enseñar fútbol. Consiste en entender qué necesita cada jugador para ayudarle a crecer con confianza, mentalidad y herramientas que le acompañen durante toda su trayectoria.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 7: PRUEBA SOCIAL */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Más de 800 jugadores han confiado en SAFT.
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { numero: '800+', label: 'Jugadores entrenados' },
              { numero: '4+', label: 'Años activos' },
              { numero: '100%', label: 'Familias satisfechas' },
              { numero: '∞', label: 'Historias de éxito' },
            ].map((stat, idx) => (
              <Card key={idx} className="p-6 text-center border-2 border-border hover:border-accent transition-colors duration-300">
                <p className="text-3xl md:text-4xl text-accent mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
                  {stat.numero}
                </p>
                <p className="text-sm md:text-base text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  {stat.label}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 8: TESTIMONIOS */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Lo que dicen las familias.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                nombre: 'María García',
                relacion: 'Madre de Alejandro (10 años)',
                testimonio: 'Mi hijo volvió con una confianza que no tenía antes. Marc no solo le enseña fútbol, le enseña a creer en sí mismo.',
              },
              {
                nombre: 'Juan López',
                relacion: 'Padre de Sofia (12 años)',
                testimonio: 'La atención individualizada es lo que marca la diferencia. Sofia recibió correcciones específicas que le ayudaron a mejorar mucho.',
              },
              {
                nombre: 'Carmen Rodríguez',
                relacion: 'Madre de David (9 años)',
                testimonio: 'Volvemos cada verano. El ambiente, el profesionalismo y la dedicación de Marc son incomparables. Totalmente recomendado.',
              },
            ].map((testimonial, idx) => (
              <Card key={idx} className="p-6 border-2 border-border hover:shadow-lg transition-all duration-300">
                <p className="text-muted-foreground italic mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
                  "{testimonial.testimonio}"
                </p>
                <div className="border-t border-border pt-4">
                  <p className="text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                    {testimonial.nombre}
                  </p>
                  <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                    {testimonial.relacion}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 9: FAQ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Preguntas frecuentes.
          </h2>

          <FAQAccordion />
        </div>
      </section>

      {/* BLOQUE 10: CIERRE + FORMULARIO FINAL */}
      <section className="py-12 md:py-16 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl mb-6 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
              Las plazas son limitadas.
            </h2>

            <p className="text-lg leading-relaxed text-primary-foreground/90 text-center mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
              Si quieres conocer todos los detalles del Clínic de Alto Rendimiento SAFT Julio 2026, déjanos tus datos y te llamaremos personalmente.
            </p>

            <div id="formulario-cierre" className="bg-white text-foreground rounded-xl p-6 md:p-8">
              <FormularioLead variant="cierre" />
            </div>
          </div>
        </div>
      </section>

      {/* Footer Mínimo */}
      <footer className="bg-primary/10 py-6 text-center text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
        <div className="container">
          <p>© 2026 SAFT Academy. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
