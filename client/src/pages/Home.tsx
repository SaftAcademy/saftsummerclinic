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
 * Landing Page SAFT Summer Clinic 2026 - ARQUITECTURA CRO OPTIMIZADA
 * 
 * Flujo: Hero → Autoridad rápida → Problema → Qué es → Diferencial → Testimonios → 
 *        Autoridad SAFT → Marc → Historias → Qué trabajamos → Info Práctica → FAQ → Cierre
 * 
 * Prioridades:
 * - 60% visual, 40% texto
 * - Slots claros para assets reales
 * - Solo métricas verificables
 * - Sin contenido ficticio
 * - Mobile-first responsive
 */

export default function Home() {
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  return (
    <div className="min-h-screen bg-white">
      {/* CTA Sticky Button */}
      <BotónCTASticky formularioId="formulario-hero" />

      {/* ============================================================ */}
      {/* BLOQUE 1: HERO + FORMULARIO */}
      {/* ============================================================ */}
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

            {/* Slot Visual Derecha: Foto Horizontal */}
            <div>
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-72 md:h-80 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-primary-foreground/60" style={{ fontFamily: "Inter, sans-serif" }}>📸 HERO_IMAGE</p>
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

      {/* ============================================================ */}
      {/* BLOQUE 2: AUTORIDAD RÁPIDA (Micropruebas) */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container max-w-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { numero: '+1.000', label: 'Jugadores desde 2019' },
              { numero: '✓', label: 'Familias que repiten año tras año' },
              { numero: '✓', label: 'Grupos reducidos (8-10 jugadores)' },
              { numero: '✓', label: 'Edades 7-18 años' },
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

      {/* ============================================================ */}
      {/* BLOQUE 3: EL PROBLEMA */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Contenido */}
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Septiembre no empieza en septiembre.
              </h2>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Durante el verano, algunos jugadores y jugadoras siguen creciendo mientras otros llegan a septiembre sin ritmo, sin confianza o sin haber trabajado aquello que necesitaban mejorar.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground font-semibold" style={{ fontFamily: "Inter, sans-serif" }}>
                No se trata de entrenar más. Se trata de entrenar mejor.
              </p>
            </div>

            {/* Slot Visual: Fotografía Horizontal */}
            <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-64 md:h-80 flex items-center justify-center border-2 border-dashed border-primary/20">
              <div className="text-center">
                <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>📸 TRAINING_IMAGE_1</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 4: QUÉ ES SAFT SUMMER CLINIC */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Mucho más que un campus de verano.
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            SAFT Summer Clinic combina entrenamientos grupales reducidos, correcciones específicas y trabajo adaptado al nivel y necesidades de cada futbolista.
          </p>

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

      {/* ============================================================ */}
      {/* BLOQUE 5: DIFERENCIAL */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Slot Visual */}
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-72 md:h-80 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Users className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>📸 TRAINING_IMAGE_2</p>
                </div>
              </div>
            </div>

            {/* Contenido */}
            <div className="space-y-6 order-1 lg:order-2">
              <h2 className="text-3xl md:text-4xl text-primary" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Tu hijo o hija no será uno más dentro de un grupo.
              </h2>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                En grupos masificados es difícil detectar qué necesita cada jugador o jugadora. En SAFT trabajamos con grupos reducidos para poder corregir, orientar y adaptar el trabajo a sus áreas de mejora.
              </p>

              <div className="space-y-3 pt-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 text-accent" />
                  <span className="text-base text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Atención individualizada en cada sesión</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 text-accent" />
                  <span className="text-base text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Correcciones específicas según sus necesidades</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 text-accent" />
                  <span className="text-base text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Trabajo adaptado a su nivel y ritmo</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 6: TESTIMONIOS EN VÍDEO */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Lo que cuentan las familias.
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Vídeos de padres y jugadores compartiendo su experiencia en el SAFT Summer Clinic.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Testimonio Padre 1', slot: 'PARENT_VIDEO_1' },
              { label: 'Testimonio Padre 2', slot: 'PARENT_VIDEO_2' },
              { label: 'Testimonio Jugador 1', slot: 'PLAYER_VIDEO_1' },
              { label: 'Testimonio Jugador 2', slot: 'PLAYER_VIDEO_2' },
            ].map((item, idx) => (
              <Card key={idx} className="p-4 border-2 border-border hover:border-accent transition-colors duration-300 overflow-hidden">
                {/* Slot para Vídeo */}
                <div className="bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg h-56 flex items-center justify-center border-2 border-dashed border-primary/30 mb-4 cursor-pointer hover:from-primary/30 hover:to-accent/30 transition-all">
                  <Play className="w-12 h-12 text-primary/60" />
                </div>
                <p className="text-xs text-accent mb-1 uppercase" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                  {item.label}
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
      {/* BLOQUE 7: AUTORIDAD SAFT - FOTO PANORÁMICA GRANDE */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Más de 1.000 jugadores han pasado por SAFT.
          </h2>

          {/* Slot Visual: Foto Panorámica Grande */}
          <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-96 md:h-[500px] flex items-center justify-center border-2 border-dashed border-primary/20 w-full">
            <div className="text-center">
              <Users className="w-20 h-20 text-primary/40 mx-auto mb-4" />
              <p className="text-muted-foreground text-lg" style={{ fontFamily: "Inter, sans-serif" }}>📸 GROUP_PHOTO_FULL_WIDTH</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 8: MARC UCEDA */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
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
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>📸 MARC_PORTRAIT</p>
                </div>
              </div>

              {/* Foto Entrenando */}
              <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-64 flex items-center justify-center border-2 border-dashed border-primary/20">
                <div className="text-center">
                  <Trophy className="w-16 h-16 text-primary/40 mx-auto mb-4" />
                  <p className="text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>📸 MARC_COACHING</p>
                </div>
              </div>
            </div>

            {/* Contenido */}
            <div className="space-y-6">
              <div>
                <p className="text-lg text-accent mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Entrenador UEFA PRO</p>
                <p className="text-lg text-accent mb-4" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Fundador de SAFT</p>
              </div>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Más de una década formando futbolistas. Marc Uceda ha acompañado a más de 1.000 jugadores en su desarrollo deportivo y personal.
              </p>

              <p className="text-lg leading-relaxed text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Su enfoque se basa en observar, entender y acompañar a cada jugador desde donde se encuentra hoy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 9: HISTORIAS REALES */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Historias reales de jugadores.
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Cada jugador tiene un camino diferente. Nuestro trabajo consiste en acompañarle a recorrer el suyo.
          </p>

          {/* Grid de Historias */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((idx) => (
              <Card key={idx} className="p-6 border-2 border-border hover:border-accent transition-colors duration-300">
                {/* Slot para Fotografía */}
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-primary/20 mb-4">
                  <div className="text-center">
                    <Trophy className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>📸 PLAYER_IMAGE_{idx}</p>
                  </div>
                </div>

                <h3 className="text-lg text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                  PLAYER_NAME_{idx}
                </h3>
                <p className="text-xs text-accent mb-3" style={{ fontFamily: "Inter, sans-serif" }}>
                  PLAYER_CLUB_{idx}
                </p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                  PLAYER_STORY_{idx}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 10: QUÉ TRABAJAMOS */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Qué trabajamos en el Summer Clinic.
          </h2>

          {/* Grid de Imágenes + Conceptos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              { title: 'Confianza', desc: 'Recuperar la seguridad en sí mismo dentro del campo.', slot: 'TRAINING_IMAGE_3' },
              { title: 'Toma de decisiones', desc: 'Entender cuándo pasar, cuándo driblar, cuándo disparar.', slot: 'TRAINING_IMAGE_4' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-4">
                <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-56 flex items-center justify-center border-2 border-dashed border-primary/20">
                  <div className="text-center">
                    <Trophy className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                    <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>📸 {item.slot}</p>
                  </div>
                </div>
                <div>
                  <h3 className="text-lg text-primary mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>
                    {item.title}
                  </h3>
                  <p className="text-base text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Grid de Conceptos Adicionales */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: CheckCircle2, title: 'Correcciones específicas', desc: 'Trabajar los aspectos técnicos y tácticos que necesita cada uno.' },
              { icon: Heart, title: 'Hábitos y disciplina', desc: 'Desarrollar profesionalismo y compromiso desde joven.' },
              { icon: Users, title: 'Comprensión del juego', desc: 'Entender por qué entrenan bien pero no lo muestran en partidos.' },
              { icon: Trophy, title: 'Mentalidad ganadora', desc: 'Desarrollar la actitud correcta para competir y mejorar.' },
              { icon: Zap, title: 'Trabajo adaptado', desc: 'Cada futbolista recibe el entrenamiento que necesita.' },
              { icon: Target, title: 'Ambiente positivo', desc: 'Un entorno diseñado para que crezcan juntos.' },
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

      {/* ============================================================ */}
      {/* BLOQUE 11: INFORMACIÓN PRÁCTICA */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary/5">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Información del Summer Clinic.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { icon: Users, label: 'Jugadores y jugadoras', value: '7-18 años' },
              { icon: Calendar, label: 'Horario', value: 'Tardes' },
              { icon: MapPin, label: 'Ubicación', value: 'Les Fonts (Terrassa)' },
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
          <div className="bg-white rounded-xl p-8 max-w-2xl mx-auto border-2 border-border">
            <h3 className="text-xl text-primary mb-6 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
              Posibilidad de acceso posterior a:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

      {/* ============================================================ */}
      {/* BLOQUE 12: FAQ */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-white">
        <div className="container max-w-3xl">
          <h2 className="text-3xl md:text-4xl text-primary mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Preguntas frecuentes.
          </h2>

          <FAQAccordion />
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 13: CTA FINAL + FORMULARIO */}
      {/* ============================================================ */}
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
