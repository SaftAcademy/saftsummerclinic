import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FormularioLead from '@/components/FormularioLead';
import BotónCTASticky from '@/components/BotónCTASticky';
import FAQAccordion from '@/components/FAQAccordion';
import { Button } from '@/components/ui/button';
import { Flame, Users, Trophy, Calendar, MapPin, CheckCircle2, Play } from 'lucide-react';

/**
 * Landing Page SAFT Summer Clinic 2026 - CRO REBUILD V4
 * Arquitectura optimizada para conversión de padres desde Meta Ads
 * Prioridad: Confianza → Identificación → Credibilidad → Acción
 */

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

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
                Tu hijo o hija no será uno más dentro de un grupo.
              </h1>

              <p className="text-lg md:text-xl leading-relaxed text-primary-foreground/90" style={{ fontFamily: 'Inter, sans-serif' }}>
                Durante la temporada no siempre puedes controlar qué recibe tu hijo. Pero el verano sí depende de ti. Le ayudamos a aprovechar julio de forma inteligente para llegar a septiembre con más confianza, mejores hábitos y una comprensión más clara de su juego.
              </p>

              {/* Prueba Social Rápida */}
              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>+1.000 jugadores acompañados desde 2019</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Familias que repiten año tras año</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Grupos reducidos y atención individualizada</span>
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

      {/* BLOQUE 2: BLOQUE EMOCIONAL - NUEVO */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl text-primary mb-6 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
              ¿Por qué hay jugadores que entrenan bien pero luego no consiguen mostrarlo en los partidos?
            </h2>

            <p className="text-lg leading-relaxed text-muted-foreground mb-8 text-center" style={{ fontFamily: "Inter, sans-serif" }}>
              Muchos padres ven esfuerzo. Ven compromiso. Ven ganas. Pero no siempre entienden qué está frenando realmente el desarrollo de su hijo o hija.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground text-center mb-10" style={{ fontFamily: "Inter, sans-serif" }}>
              En SAFT trabajamos para identificar esas necesidades y ayudar a cada futbolista desde el punto en el que se encuentra hoy.
            </p>

            <div className="text-center">
              <Button className="btn-accent" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
                QUIERO RECIBIR INFORMACIÓN
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 3: EL PROBLEMA */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Contenido */}
            <div className="space-y-6 order-2 lg:order-1">
              <h2 className="text-3xl md:text-4xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Julio es uno de los pocos momentos del año donde tú decides.
              </h2>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Durante la temporada hay muchas cosas que no dependen de ti. No decides los minutos que juega. No decides cómo entrena. No decides qué atención recibe.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Pero durante el verano sí puedes elegir el entorno que le ayudará a seguir creciendo.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground font-600" style={{ fontFamily: "Inter, sans-serif" }}>
                No se trata de entrenar más. Se trata de aprovechar mejor ese tiempo.
              </p>
            </div>

            {/* Imagen Placeholder */}
            <div className="order-1 lg:order-2">
              <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-xl h-64 md:h-80 flex items-center justify-center border-2 border-dashed border-accent/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-accent/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Fotografía: Entrenamiento</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 4: EL DIFERENCIAL - GRAN PESO VISUAL */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Tu hijo o hija no será uno más dentro de un grupo.
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Aquí explicamos exactamente qué significa eso y cómo lo hacemos realidad.
          </p>

          {/* Grid de Beneficios */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              { icon: Users, title: 'Grupos reducidos', desc: 'Máximo 8-10 jugadores por grupo. Esto permite que cada uno reciba atención real.' },
              { icon: Trophy, title: 'Atención individualizada', desc: 'Cada jugador recibe correcciones específicas basadas en sus necesidades reales.' },
              { icon: CheckCircle2, title: 'Trabajo adaptado', desc: 'No todos aprenden igual. Adaptamos el trabajo a cada futbolista.' },
              { icon: Flame, title: 'Confianza', desc: 'Buscamos que el jugador vuelva a sentirse capaz dentro del campo.' },
              { icon: Users, title: 'Correcciones específicas', desc: 'Trabajamos sobre los aspectos que más necesita mejorar cada uno.' },
              { icon: Trophy, title: 'Entorno profesional', desc: 'Un entorno diseñado para ayudarle a crecer como futbolista.' },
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
        </div>
      </section>

      {/* BLOQUE 5: TESTIMONIOS EN VÍDEO - MOVIDO ARRIBA */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Lo que dicen padres y jugadores.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { type: 'padre', nombre: 'Testimonio Padre', desc: 'Vídeo de padre explicando cómo cambió la confianza de su hijo' },
              { type: 'padre', nombre: 'Testimonio Padre 2', desc: 'Vídeo de padre sobre la atención individualizada recibida' },
              { type: 'jugador', nombre: 'Testimonio Jugador', desc: 'Vídeo de jugador sobre su experiencia en el Clínic' },
              { type: 'jugador', nombre: 'Testimonio Jugador 2', desc: 'Vídeo de jugador sobre mejora de confianza' },
            ].map((test, idx) => (
              <Card key={idx} className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 overflow-hidden">
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/30 mb-4 cursor-pointer hover:from-primary/30 hover:to-accent/30 transition-all">
                  <Play className="w-12 h-12 text-primary/60" />
                </div>
                <p className="text-xs text-accent mb-2 uppercase" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                  {test.type === 'padre' ? '👨‍👩‍👧 Padre' : '⚽ Jugador'}
                </p>
                <h3 className="text-lg text-primary mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                  {test.nombre}
                </h3>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  {test.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 6: AUTORIDAD - DATOS VISUALES */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            +1.000 jugadores acompañados desde 2019
          </h2>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { numero: '1.000+', label: 'Jugadores acompañados' },
              { numero: '5+', label: 'Años de experiencia' },
              { numero: '80%', label: 'Familias que repiten' },
              { numero: '100%', label: 'Satisfacción' },
            ].map((stat, idx) => (
              <Card key={idx} className="p-6 text-center border-2 border-border hover:border-accent transition-colors duration-300">
                <p className="text-4xl text-accent mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
                  {stat.numero}
                </p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  {stat.label}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 7: MARC UCEDA - MAYOR PESO VISUAL */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Imagen Grande */}
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-80 md:h-96 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Trophy className="w-20 h-20 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Fotografía: Marc Uceda</p>
                </div>
              </div>
            </div>

            {/* Contenido */}
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Detrás de cada jugador hay una historia diferente.
              </h2>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Soy Marc Uceda. Desde 2019 he acompañado a más de 1.000 jugadores y a sus familias en su desarrollo deportivo y personal.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Y si hay algo que he aprendido es que muchas veces el problema no es la falta de esfuerzo. Es no entender exactamente qué necesita cada jugador para avanzar.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Por eso nuestro trabajo no consiste únicamente en enseñar fútbol. Consiste en observar, entender y acompañar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 8: HISTORIAS REALES */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Historias reales de jugadores
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Cada jugador tiene un camino diferente. Nuestro trabajo consiste en acompañarle a recorrer el suyo.
          </p>

          {/* Grid de Historias */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: 'Iván Surkov', club: 'UE Cornellà', story: 'Recuperó confianza y mejoró su rendimiento' },
            ].map((player, idx) => (
              <Card key={idx} className="p-6 border-2 border-border hover:border-accent transition-colors duration-300">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <Trophy className="w-12 h-12 text-primary/40" />
                </div>
                <h3 className="text-lg text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                  {player.name}
                </h3>
                <p className="text-xs text-accent mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
                  {player.club}
                </p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  {player.story}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 9: QUÉ TRABAJAMOS */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Qué trabajamos en el Summer Clinic
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Flame, title: 'Confianza', desc: 'Recuperar la seguridad en sí mismo dentro del campo.' },
              { icon: Trophy, title: 'Toma de decisiones', desc: 'Entender cuándo pasar, cuándo driblar, cuándo disparar.' },
              { icon: Users, title: 'Correcciones específicas', desc: 'Trabajar los aspectos técnicos y tácticos que necesita cada uno.' },
              { icon: CheckCircle2, title: 'Hábitos', desc: 'Desarrollar disciplina y profesionalismo desde joven.' },
              { icon: Trophy, title: 'Comprensión del juego', desc: 'Entender por qué entrenan bien pero no lo muestran en partidos.' },
              { icon: Users, title: 'Mentalidad', desc: 'Desarrollar la actitud correcta para competir y mejorar.' },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border-2 border-border hover:border-accent transition-colors duration-300">
                <div className="flex items-start gap-4">
                  <item.icon className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-base text-primary mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                      {item.title}
                    </h3>
                    <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 10: INFORMACIÓN PRÁCTICA */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Información práctica
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {[
              { icon: MapPin, label: '📍 Ubicación', value: 'Les Fonts (Terrassa)' },
              { icon: Users, label: '⚽ Edades', value: 'Desde 7 años' },
              { icon: Calendar, label: '🕓 Horario', value: 'Tarde' },
              { icon: CheckCircle2, label: '📅 Sesiones', value: 'Packs de 5 a 25' },
              { icon: Users, label: '👥 Grupos', value: 'Reducidos' },
              { icon: Trophy, label: '🥤 Incluye', value: 'Bebida + Merienda + Camiseta' },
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

      {/* BLOQUE 11: FAQ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Preguntas frecuentes.
          </h2>

          <FAQAccordion />
        </div>
      </section>

      {/* BLOQUE 12: CTA FINAL - REESCRITO */}
      <section className="py-12 md:py-16 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl mb-6 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
              Descubre si el SAFT Summer Clinic encaja con tu hijo o hija.
            </h2>

            <p className="text-lg leading-relaxed text-primary-foreground/90 text-center mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
              Déjanos tus datos y te llamaremos personalmente para resolver tus dudas, explicarte cómo trabajamos y ayudarte a valorar si este Summer Clinic es la mejor opción para este verano.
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
