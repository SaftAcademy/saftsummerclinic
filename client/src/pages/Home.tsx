import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FormularioLead from '@/components/FormularioLead';
import BotónCTASticky from '@/components/BotónCTASticky';
import FAQAccordion from '@/components/FAQAccordion';
import { Button } from '@/components/ui/button';
import { Users, Trophy, Calendar, MapPin, CheckCircle2, Play, Zap, Target, Heart, ArrowRight } from 'lucide-react';

/**
 * SAFT Summer Clinic 2026 - REDISEÑO CRO FINAL
 * 
 * Flujo: Hero → Foto grupal → Marc → Qué trabajamos → Para quién → Qué incluye → 
 *        Cómo funciona → Historias → Testimonios → FAQ → CTA
 * 
 * Objetivo: Formulario → Llamada → Recomendación de pack → Inscripción
 * 
 * Prioridad absoluta: CONVERSIÓN sobre estética
 */

export default function Home() {
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* CTA Sticky Button */}
      <BotónCTASticky formularioId="formulario-hero" />

      {/* ============================================================ */}
      {/* BLOQUE 1: HERO + FORMULARIO INMEDIATO */}
      {/* ============================================================ */}
      <section className="bg-gradient-to-b from-primary to-primary/95 text-primary-foreground pt-8 pb-12 md:pt-12 md:pb-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Contenido Izquierda */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl leading-tight" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800 }}>
                Lo que haga tu hijo o hija este verano puede marcar cómo empieza la próxima temporada.
              </h1>

              <p className="text-lg md:text-xl leading-relaxed text-primary-foreground/90" style={{ fontFamily: 'Inter, sans-serif' }}>
                Entrenamientos específicos para jugadores y jugadoras que quieren aprovechar el verano para seguir mejorando y llegar mejor preparados a septiembre.
              </p>

              {/* Badges de Autoridad Rápida */}
              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>+1.000 jugadores desde 2019</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Jugadores y jugadoras desde los 7 años</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1" />
                  <span className="text-base" style={{ fontFamily: 'Inter, sans-serif' }}>Entrenadores UEFA</span>
                </div>
              </div>
            </div>

            {/* Formulario Derecha - INMEDIATO */}
            <div id="formulario-hero" className="bg-white text-foreground rounded-xl p-6 md:p-8 shadow-xl h-fit">
              <h2 className="text-2xl mb-6" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700 }}>Solicita información</h2>
              <FormularioLead variant="hero" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 2: FOTO PANORÁMICA DE AUTORIDAD */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Más de 1.000 jugadores y jugadoras han pasado por SAFT desde 2019.
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Cada verano, familias de distintos clubes y niveles confían en nosotros para seguir impulsando el desarrollo de sus hijos e hijas.
          </p>

          {/* Slot Visual: Foto Panorámica Grande */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-96 md:h-[500px] flex items-center justify-center border-2 border-dashed border-primary/20 w-full">
            <div className="text-center">
              <Users className="w-20 h-20 text-primary/40 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg" style={{ fontFamily: "Inter, sans-serif" }}>📸 GROUP_PHOTO_MAIN</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 3: AUTORIDAD — MARC UCEDA */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            La persona que acompañará a tu hijo o hija este verano.
          </h2>

          <p className="text-xl text-primary text-center mb-8" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
            Marc Uceda
          </p>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Ex futbolista profesional internacional y entrenador UEFA PRO.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-12">
            {/* Slots Visuales */}
            <div className="space-y-4">
              {/* Foto Profesional */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-72 md:h-80 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>📸 MARC_PLAYING_PROFESSIONAL</p>
                </div>
              </div>

              {/* Foto Entrenando */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-64 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>📸 MARC_COACHING_PLAYERS</p>
                </div>
              </div>
            </div>

            {/* Contenido - SIMPLIFICADO */}
            <div className="space-y-6">
              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Marc Uceda conoce las exigencias del fútbol porque las ha vivido desde dentro.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Tras desarrollar parte de su carrera como futbolista profesional a nivel internacional, hoy ayuda a jóvenes jugadores y jugadoras a seguir creciendo dentro y fuera del campo.
              </p>

              {/* Badges - PROTAGONISMO VISUAL */}
              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 text-accent" />
                  <span className="text-base text-muted-foreground font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>Ex futbolista profesional internacional</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 text-accent" />
                  <span className="text-base text-muted-foreground font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>Entrenador UEFA PRO</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 text-accent" />
                  <span className="text-base text-muted-foreground font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>Fundador de SAFT</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 text-accent" />
                  <span className="text-base text-muted-foreground font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>+1.000 jugadores desde 2019</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 3.5: SECCIÓN DE EMPATÍA */}
      {/* ============================================================ */}
      <section className="py-16 md:py-20 bg-gradient-to-b from-accent/5 to-transparent border-t-2 border-accent/20">
        <div className="container max-w-3xl">
          <h2 className="text-4xl md:text-5xl text-primary mb-16 text-center leading-tight" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
            Quizás te has hecho alguna de estas preguntas
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {[
              '¿Está mejorando realmente?',
              '¿Necesita trabajar algo concreto?',
              '¿Por qué entrena bien pero luego no consigue mostrarlo en los partidos?',
              '¿Está aprovechando todo su potencial?',
              '¿Cómo puedo ayudarle a seguir creciendo?',
            ].map((pregunta, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-white border-2 border-accent/20 hover:border-accent/40 transition-colors duration-300">
                <Heart className="w-6 h-6 flex-shrink-0 mt-1 text-accent" />
                <p className="text-base text-muted-foreground font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
                  {pregunta}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-accent/15 to-accent/5 rounded-2xl p-10 md:p-12 text-center space-y-6 border-2 border-accent/30 shadow-lg">
            <p className="text-xl text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
              Si alguna vez te has planteado alguna de estas preguntas, no eres el único.
            </p>
            <p className="text-2xl text-primary font-bold" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
              Cada verano hablamos con muchas familias que sienten exactamente lo mismo.
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 3.6: ¿POR QUÉ EL VERANO ES DIFERENTE? */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl text-primary mb-8 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            ¿Por qué el verano es diferente?
          </h2>

          <div className="space-y-6 text-center">
            <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
              Durante la temporada los entrenadores tienen que gestionar grupos completos y competir cada fin de semana.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
              El verano ofrece algo diferente.
            </p>

            <div className="space-y-4 py-6">
              <p className="text-2xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>Más tiempo.</p>
              <p className="text-2xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>Más capacidad para detectar lo que realmente necesita cada jugador o jugadora.</p>
              <p className="text-2xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>Más capacidad para corregir detalles.</p>
            </div>

            <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
              Durante el año suelen pasar desapercibidos. Aquí no.
            </p>

            <div className="bg-accent/10 rounded-xl p-8 my-8">
              <p className="text-xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                No se trata de entrenar más.
              </p>
              <p className="text-xl text-primary mt-4" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Se trata de aprovechar el verano de forma inteligente.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 4: QUÉ TRABAJAMOS */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Lo que trabajamos durante el Summer Clinic
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Cada sesión está diseñada para ayudar a tu hijo o hija a mejorar en aspectos específicos de su juego.
          </p>

          {/* Grid de Conceptos Específicos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {[
              { icon: Target, title: 'Detectar aquello que está frenando su progresión', desc: 'Identificamos aspectos concretos que pueden estar limitando su desarrollo.' },
              { icon: CheckCircle2, title: 'Corregir detalles que durante la temporada rara vez se trabajan', desc: 'Aprovechamos el verano para dedicar tiempo a aspectos que normalmente quedan en segundo plano.' },
              { icon: Heart, title: 'Ayudarle a sentirse más seguro cuando compite', desc: 'La confianza no aparece sola. Se construye a través del trabajo y la comprensión del juego.' },
              { icon: Zap, title: 'Tomar mejores decisiones cuando el partido exige pensar rápido', desc: 'Trabajamos situaciones reales para mejorar la lectura y comprensión del juego.' },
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

          {/* Grid de 4 Imágenes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { title: 'Técnica', slot: 'TRAINING_IMAGE_1' },
              { title: 'Toma de decisiones', slot: 'TRAINING_IMAGE_2' },
              { title: 'Confianza', slot: 'TRAINING_IMAGE_3' },
              { title: 'Preparación para septiembre', slot: 'TRAINING_IMAGE_4' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-4">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-56 flex items-center justify-center border-2 border-dashed border-primary/20">
                  <div className="text-center">
                    <Trophy className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>📸 {item.slot}</p>
                  </div>
                </div>
                <h3 className="text-lg text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                  {item.title}
                </h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 5: ¿PARA QUIÉN ES? */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            ¿Para quién es el SAFT Summer Clinic?
          </h2>

          <div className="space-y-6 max-w-3xl mx-auto">
            <p className="text-lg text-muted-foreground text-center mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
              Este Summer Clinic puede ser para vosotros si...
            </p>
            <div className="grid grid-cols-1 gap-4">
            {[
              'Sientes que tu hijo o hija todavía tiene margen para crecer.',
              'Te gustaría que aprovechara el verano de forma inteligente.',
              'Crees que hay aspectos de su juego que podrían mejorar con más atención.',
              'Quieres que llegue a septiembre con más confianza y mejor preparado.',
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-accent/5 border border-accent/20">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <p className="text-base text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  ✔ {item}
                </p>
              </div>
            ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 6: ¿QUÉ INCLUYE? */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            ¿Qué incluye el SAFT Summer Clinic?
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Diseñado para jugadores y jugadoras a partir de 7 años.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Entrenamientos específicos adaptados al jugador',
              'Grupos reducidos',
              'Bebida durante las sesiones',
              'Merienda recovery',
              'Camiseta oficial SAFT Summer Clinic',
              'Días de entrenamiento flexibles',
              'Entrenadores UEFA',
              'Posibilidad de acceso a SAFT Academy',
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border-2 border-border hover:border-accent transition-colors duration-300">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 text-accent" />
                  <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Acceso Futuro */}
          <div className="bg-primary/5 rounded-xl p-8 max-w-2xl mx-auto mt-12">
            <p className="text-base text-muted-foreground text-center mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Posibilidad de valoración para <span className="text-primary font-semibold">SAFT Elite Management</span>
            </p>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 6.5: ¿Y DESPUÉS DEL VERANO? */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl text-primary mb-8 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            ¿Y después del verano?
          </h2>

          <div className="space-y-6 text-center">
            <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
              Algunos jugadores continúan entrenando con nosotros.
            </p>

            <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
              Otros simplemente aprovechan el Summer Clinic para seguir creciendo durante las vacaciones.
            </p>

            <div className="bg-accent/10 rounded-xl p-8 my-8">
              <p className="text-xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Cada jugador tiene un camino diferente.
              </p>
              <p className="text-xl text-primary mt-4" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Nuestro trabajo es ayudarle a encontrar el suyo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 7: ¿CÓMO FUNCIONA? */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            ¿Cómo funciona?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { paso: '1', titulo: 'Solicita información', desc: 'Déjanos tus datos' },
              { paso: '2', titulo: 'Hablamos contigo', desc: 'Conocemos el perfil del jugador' },
              { paso: '3', titulo: 'Te recomendamos', desc: 'El pack más adecuado' },
              { paso: '4', titulo: 'Empieza a entrenar', desc: 'Disfruta del verano' },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <Card className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 h-full">
                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>
                      {item.paso}
                    </div>
                    <h3 className="text-lg text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                      {item.titulo}
                    </h3>
                    <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                      {item.desc}
                    </p>
                  </div>
                </Card>
                {idx < 3 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="w-6 h-6 text-accent" />
                  </div>
                )}
              </div>
            ))}
          </div>

          <p className="text-center text-muted-foreground mt-12 max-w-2xl mx-auto" style={{ fontFamily: "Inter, sans-serif" }}>
            Nuestro objetivo es eliminar incertidumbre y ayudarte a encontrar la opción perfecta para tu hijo o hija.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 8: MICROBLOQUE - PORQUE CADA JUGADOR ES DIFERENTE */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl text-primary mb-8 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Porque cada jugador es diferente.
          </h2>

          <p className="text-lg leading-relaxed text-muted-foreground text-center" style={{ fontFamily: "Inter, sans-serif" }}>
            No todos los futbolistas necesitan lo mismo.
          </p>

          <p className="text-lg leading-relaxed text-muted-foreground text-center mt-6" style={{ fontFamily: "Inter, sans-serif" }}>
            Por eso intentamos entender primero al jugador y después adaptar el trabajo a aquello que realmente puede ayudarle a mejorar.
          </p>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 9: HISTORIAS REALES */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Historias reales
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Jugadores que han pasado por SAFT Summer Clinic.
          </p>

          <div className="space-y-12">
            {/* Caso Real 1 + Video Padre */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <Card className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 md:col-span-1">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <div className="text-center">
                    <Trophy className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>📸 PLAYER_CASE_1</p>
                  </div>
                </div>
                <h3 className="text-lg text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Nombre del jugador</h3>
                <p className="text-xs text-accent mb-3" style={{ fontFamily: "Inter, sans-serif" }}>Club/Edad</p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Breve historia de su progreso.</p>
              </Card>
              <Card className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 md:col-span-2">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <div className="text-center">
                    <Play className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>🎥 PARENT_VIDEO_1</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Testimonio Padre</p>
              </Card>
            </div>

            {/* Video Jugador + Caso Real 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <Card className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 md:col-span-2">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <div className="text-center">
                    <Play className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>🎥 PLAYER_VIDEO_1</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Testimonio Jugador</p>
              </Card>
              <Card className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 md:col-span-1">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <div className="text-center">
                    <Trophy className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>📸 PLAYER_CASE_2</p>
                  </div>
                </div>
                <h3 className="text-lg text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Nombre del jugador</h3>
                <p className="text-xs text-accent mb-3" style={{ fontFamily: "Inter, sans-serif" }}>Club/Edad</p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Breve historia de su progreso.</p>
              </Card>
            </div>

            {/* Caso Real 3 + Videos */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <Card className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 md:col-span-1">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <div className="text-center">
                    <Trophy className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>📸 PLAYER_CASE_3</p>
                  </div>
                </div>
                <h3 className="text-lg text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Nombre del jugador</h3>
                <p className="text-xs text-accent mb-3" style={{ fontFamily: "Inter, sans-serif" }}>Club/Edad</p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Breve historia de su progreso.</p>
              </Card>
              <Card className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 md:col-span-1">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <div className="text-center">
                    <Play className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>🎥 PARENT_VIDEO_2</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Testimonio Padre</p>
              </Card>
              <Card className="p-6 border-2 border-border hover:border-accent transition-colors duration-300 md:col-span-1">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <div className="text-center">
                    <Play className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>🎥 PLAYER_VIDEO_2</p>
                  </div>
                </div>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Testimonio Jugador</p>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 9: TESTIMONIOS EN VÍDEO */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Lo que dicen las familias
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Testimonios reales de padres y jugadores.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Testimonio Padre', slot: 'PARENT_VIDEO_1', type: '👨‍👩‍👧' },
              { label: 'Testimonio Padre', slot: 'PARENT_VIDEO_2', type: '👨‍👩‍👧' },
              { label: 'Testimonio Jugador', slot: 'PLAYER_VIDEO_1', type: '⚽' },
              { label: 'Testimonio Jugador', slot: 'PLAYER_VIDEO_2', type: '⚽' },
            ].map((item, idx) => (
              <Card key={idx} className="p-4 border-2 border-border hover:border-accent transition-colors duration-300 overflow-hidden">
                {/* Slot para Vídeo */}
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg h-56 flex items-center justify-center border-2 border-dashed border-primary/30 mb-4 cursor-pointer hover:from-primary/30 hover:to-accent/30 transition-all">
                  <Play className="w-12 h-12 text-primary/60" />
                </div>
                <p className="text-xs text-accent mb-1 uppercase" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                  {item.type} {item.label}
                </p>
                <p className="text-xs text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  {item.slot}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 10: FAQ */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Preguntas frecuentes
          </h2>

          <FAQAccordion />
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 11: CTA FINAL */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl mb-6 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
              Hablemos de tu hijo o hija.
            </h2>

            <p className="text-lg leading-relaxed text-primary-foreground/90 text-center mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
              Cada jugador tiene una situación diferente. Por eso preferimos hablar contigo, entender qué necesita y explicarte cómo podemos ayudarle este verano.
            </p>

            <p className="text-lg leading-relaxed text-primary-foreground/90 text-center mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
              Déjanos tus datos y te llamaremos personalmente.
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
