import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FormularioLead from '@/components/FormularioLead';
import BotónCTASticky from '@/components/BotónCTASticky';
import FAQAccordion from '@/components/FAQAccordion';
import { Button } from '@/components/ui/button';
import { Users, Trophy, Calendar, MapPin, CheckCircle2, Play, Zap, Target, Heart } from 'lucide-react';

/**
 * Landing Page SAFT Summer Clinic 2026 - REESTRUCTURA PARA MÁXIMA CONVERSIÓN
 * 10 bloques optimizados: Hero → Problema → Qué es → Autoridad → Historias → Testimonios → Marc → Info Práctica → FAQ → Cierre
 * Slots visuales claros para fotografías y vídeos reales
 * Prioridad: Confianza, autoridad, claridad y conversión
 */

export default function Home() {
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* CTA Sticky Button */}
      <BotónCTASticky formularioId="formulario-hero" />

      {/* BLOQUE 1: HERO */}
      <section className="bg-gradient-to-b from-primary to-primary/95 text-primary-foreground pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="container">
          {/* Badge Superior */}
          <div className="flex justify-center mb-8">
            <Badge className="bg-accent text-accent-foreground px-4 py-2 text-sm flex items-center gap-2" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}>
              <Zap className="w-4 h-4" />
              Julio 2026 · Plazas limitadas
            </Badge>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Contenido Izquierda */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800 }}>
                Este verano puede cambiar mucho más que su fútbol.
              </h1>

              <p className="text-lg md:text-xl leading-relaxed text-primary-foreground/90" style={{ fontFamily: 'Inter, sans-serif' }}>
                Entrenamientos específicos para jugadores y jugadoras que quieren llegar mejor preparados a la próxima temporada.
              </p>

              {/* Micropruebas */}
              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Más de 1.000 jugadores desde 2019</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Grupos reducidos</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Jugadores y jugadoras de 7 a 18 años</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Plazas limitadas</span>
                </div>
              </div>

              {/* CTA Button */}
              <div className="pt-4">
                <Button 
                  className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-3 text-lg" 
                  style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600 }}
                  onClick={() => document.getElementById('formulario-hero')?.scrollIntoView({ behavior: 'smooth' })}
                >
                  QUIERO RECIBIR INFORMACIÓN
                </Button>
              </div>
            </div>

            {/* Slot Visual Derecha: Foto Horizontal + Vídeo Vertical */}
            <div className="space-y-4">
              {/* Slot para Fotografía Horizontal */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-64 md:h-72 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-primary-foreground/60" style={{ fontFamily: "Inter, sans-serif" }}>📸 Fotografía principal (horizontal)</p>
                </div>
              </div>

              {/* Slot para Vídeo Vertical */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-48 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Play className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                  <p className="text-primary-foreground/60 text-sm" style={{ fontFamily: "Inter, sans-serif" }}>🎥 Vídeo vertical (opcional)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Formulario Hero Visible */}
      <section className="bg-primary/5 py-12 md:py-16">
        <div className="container max-w-2xl">
          <div id="formulario-hero" className="bg-white text-foreground rounded-xl p-6 md:p-8 shadow-xl">
            <h2 className="text-2xl mb-6" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>Solicita información</h2>
            <FormularioLead variant="hero" />
          </div>
        </div>
      </section>

      {/* BLOQUE 2: EL PROBLEMA */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Contenido */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Septiembre no empieza en septiembre.
              </h2>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Durante el verano, algunos jugadores mantienen su progresión mientras otros llegan atrás. La diferencia no está en entrenar más, sino en entrenar mejor.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Julio es el momento clave para prepararse de verdad. Aquí es donde se marca la diferencia.
              </p>
            </div>

            {/* Slot Visual: Fotografía Horizontal */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-64 md:h-80 flex items-center justify-center border-2 border-dashed border-primary/20">
              <div className="text-center">
                <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>📸 Fotografía: Entrenamientos en acción</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 3: QUÉ ES EL SAFT SUMMER CLINIC */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Mucho más que un campus de verano.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Users, title: 'Entrenamientos grupales reducidos', desc: 'Máximo 8-10 jugadores por grupo para atención real.' },
              { icon: Target, title: 'Correcciones específicas', desc: 'Cada jugador recibe feedback adaptado a sus necesidades.' },
              { icon: Zap, title: 'Trabajo adaptado según nivel', desc: 'No todos aprenden igual. Adaptamos el trabajo a cada futbolista.' },
              { icon: Trophy, title: 'Ambiente competitivo y positivo', desc: 'Un entorno diseñado para que crezcan juntos.' },
              { icon: Heart, title: 'Desarrollo deportivo', desc: 'Mejora técnica, táctica y comprensión del juego.' },
              { icon: Users, title: 'Desarrollo personal', desc: 'Confianza, disciplina y mentalidad ganadora.' },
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

      {/* BLOQUE 4: AUTORIDAD SAFT */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Más de 1.000 jugadores han pasado por SAFT.
          </h2>

          {/* Slot Visual: Foto Panorámica Grande */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-96 md:h-[500px] flex items-center justify-center border-2 border-dashed border-primary/20 mb-12 w-full">
            <div className="text-center">
              <Users className="w-20 h-20 text-primary/40 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg" style={{ fontFamily: "Inter, sans-serif" }}>📸 Fotografía panorámica del grupo completo</p>
            </div>
          </div>

          {/* Datos de Autoridad */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {[
              { numero: '+1.000', label: 'Jugadores desde 2019' },
              { numero: '✓', label: 'Familias que repiten año tras año' },
              { numero: '✓', label: 'Trayectoria consolidada en formación' },
            ].map((stat, idx) => (
              <Card key={idx} className="p-6 text-center border-2 border-border hover:border-accent transition-colors duration-300">
                <p className="text-3xl text-accent mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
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

      {/* BLOQUE 5: HISTORIAS REALES */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Algunos jugadores siguieron creciendo.
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Historias reales de jugadores que mejoraron su rendimiento y confianza.
          </p>

          {/* Grid de Casos Reales */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((idx) => (
              <Card key={idx} className="p-6 border-2 border-border hover:border-accent transition-colors duration-300">
                {/* Slot para Fotografía */}
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <div className="text-center">
                    <Trophy className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>📸 Foto del jugador</p>
                  </div>
                </div>

                <h3 className="text-lg text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                  Nombre del jugador
                </h3>
                <p className="text-xs text-accent mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
                  Club/Edad
                </p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  Breve historia de su progreso y resultado conseguido.
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 6: TESTIMONIOS VÍDEO */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Lo que cuentan las familias.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((idx) => (
              <Card key={idx} className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 overflow-hidden">
                {/* Slot para Vídeo */}
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg h-56 flex items-center justify-center border-2 border-dashed border-primary/30 mb-4 cursor-pointer hover:from-primary/30 hover:to-accent/30 transition-all">
                  <Play className="w-12 h-12 text-primary/60" />
                </div>
                <p className="text-xs text-accent mb-2 uppercase" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                  👨‍👩‍👧 Testimonio Familia
                </p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  Vídeo de testimonio de familia sobre su experiencia en el SAFT Summer Clinic.
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BLOQUE 7: QUIÉN ESTÁ DETRÁS */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Dirigido por Marc Uceda.
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Slots Visuales */}
            <div className="space-y-4">
              {/* Foto Profesional */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-72 md:h-80 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>📸 Foto profesional Marc</p>
                </div>
              </div>

              {/* Foto Entrenando */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-64 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>📸 Marc entrenando</p>
                </div>
              </div>
            </div>

            {/* Contenido */}
            <div className="space-y-6">
              <div>
                <p className="text-lg text-accent mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Entrenador UEFA PRO</p>
                <p className="text-lg text-accent mb-4" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Fundador de SAFT</p>
                <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  Más de una década formando futbolistas. Marc Uceda ha acompañado a más de 1.000 jugadores en su desarrollo deportivo y personal.
                </p>
              </div>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Su enfoque se basa en observar, entender y acompañar a cada jugador desde donde se encuentra hoy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BLOQUE 8: INFORMACIÓN PRÁCTICA */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Información del Summer Clinic
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: Users, label: 'Jugadores y jugadoras', value: '7-18 años' },
              { icon: Calendar, label: 'Horario', value: 'Tardes' },
              { icon: MapPin, label: 'Ubicación', value: 'Terrassa' },
              { icon: Trophy, label: 'Incluye', value: 'Entrenamientos, bebida, recovery, camiseta' },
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

          {/* Acceso a Otros Programas */}
          <div className="bg-primary/5 rounded-xl p-8 max-w-2xl mx-auto">
            <h3 className="text-xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
              Posibilidad de acceso posterior a:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="text-center">
                <p className="text-base text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>SAFT Academy</p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Programas anuales de desarrollo</p>
              </div>
              <div className="text-center">
                <p className="text-base text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>SAFT Elite Management</p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Gestión de talentos</p>
              </div>
            </div>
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

      {/* BLOQUE 10: CIERRE */}
      <section className="py-12 md:py-16 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl mb-6 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
              Las plazas son limitadas.
            </h2>

            <p className="text-lg leading-relaxed text-primary-foreground/90 text-center mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
              Si quieres saber si el SAFT Summer Clinic encaja con tu hijo o hija, déjanos tus datos y te llamaremos personalmente para explicarte todos los detalles.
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
