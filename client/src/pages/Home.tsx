import { useState } from 'react';
import { useAuth } from '@/_core/hooks/useAuth';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import FormularioLead from '@/components/FormularioLead';
import BotónCTASticky from '@/components/BotónCTASticky';
import ContadorUrgencia from '@/components/ContadorUrgencia';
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
      {/* Contador de Urgencia Sticky */}
      <ContadorUrgencia />
      
      {/* CTA Sticky Button */}
      <BotónCTASticky formularioId="formulario-hero" />

      {/* ============================================================ */}
      {/* BLOQUE 1: HERO + FORMULARIO INMEDIATO */}
      {/* ============================================================ */}
      <section className="bg-gradient-to-b from-primary to-primary/95 text-primary-foreground pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Contenido Izquierda */}
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl lg:text-7xl leading-tight" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 800 }}>
                LO QUE HAGA TU HIJO O HIJA ESTE <span className="text-accent">VERANO</span> <span className="text-accent">MARCARÁ</span> LA <span className="text-accent">DIFERENCIA</span> EN <span className="text-accent">SEPTIEMBRE</span>.
              </h1>

              <p className="text-xl md:text-2xl leading-relaxed text-primary-foreground font-semibold" style={{ fontFamily: 'Inter, sans-serif' }}>
                Entrenamientos específicos para jugadores y jugadoras que quieren aprovechar el <span className="text-accent">verano</span> para seguir <span className="text-accent">mejorando</span> y llegar mejor preparados a <span className="text-accent">septiembre</span>.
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
            <div id="formulario-hero" className="bg-card text-card-foreground rounded-xl p-6 md:p-8 shadow-xl h-fit border-2 border-secondary">
              <div className="mb-4 pb-4 border-b-2 border-secondary bg-accent/10 p-3 rounded-lg animate-pulse">
                <h2 className="text-base font-black text-accent" style={{ fontFamily: 'Poppins, sans-serif' }}>⏰ PLAZAS LIMITADAS PARA JULIO 2026 - ¡ÚLTIMAS DISPONIBLES!</h2>
              </div>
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
          <img
            src="/manus-storage/GROUP_PHOTO_MAIN_optimized_95954fe4.jpg"
            alt="Más de 1.000 jugadores y jugadoras han pasado por SAFT desde 2019"
            className="rounded-xl w-full h-96 md:h-[500px] object-cover shadow-lg"
          />
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 3: AUTORIDAD — MARC UCEDA */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl text-primary mb-6 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
            La persona que acompañará a tu hijo o hija este <span className="text-accent">verano</span>.
          </h2>

          <p className="text-2xl md:text-3xl text-primary text-center mb-4" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Marc Uceda
          </p>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            <span className="text-secondary font-semibold">Ex futbolista profesional internacional</span> y <span className="text-secondary font-semibold">entrenador UEFA PRO</span>.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-12">
            {/* Slots Visuales */}
            <div className="space-y-6">
              {/* Foto Profesional */}
              <img
                src="/manus-storage/MARC_PLAYING_PROFESSIONAL_optimized_680902ed.jpg"
                alt="Marc Uceda como futbolista profesional internacional"
                className="rounded-xl w-full h-72 md:h-80 object-cover shadow-lg"
              />

              {/* Foto Entrenando */}
              <div className="rounded-xl h-64 overflow-hidden">
                <img
                  src="/manus-storage/MARC_COACHING_PLAYERS_800_optimized_9be57cd8.jpg"
                  alt="Marc Uceda coaching jugadores"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Contenido - CAJAS BLANCAS CON EMOJIS */}
            <div className="space-y-4 pt-6">
              {/* Caja 1 */}
              <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-accent">
                <p className="text-lg font-bold text-primary" style={{ fontFamily: "Poppins, sans-serif" }}>⚽ <span className="text-accent">Ex futbolista</span> profesional internacional</p>
              </div>
              {/* Caja 2 */}
              <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-accent">
                <p className="text-lg font-bold text-primary" style={{ fontFamily: "Poppins, sans-serif" }}>🎓 <span className="text-accent">Entrenador</span> UEFA PRO</p>
              </div>
              {/* Caja 3 */}
              <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-accent">
                <p className="text-lg font-bold text-primary" style={{ fontFamily: "Poppins, sans-serif" }}>🏆 <span className="text-accent">Fundador</span> de SAFT</p>
              </div>
              {/* Caja 4 */}
              <div className="bg-white rounded-lg p-4 shadow-md border-l-4 border-accent">
                <p className="text-lg font-bold text-primary" style={{ fontFamily: "Poppins, sans-serif" }}>📊 <span className="text-accent">+1.000 jugadores</span> desde <span className="text-accent">2019</span></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 3.5: SECCIÓN DE EMPATÍA */}
      {/* ============================================================ */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container max-w-3xl">
          <div className="border-4 border-accent rounded-3xl p-10 md:p-14 bg-white">
            <h2 className="text-4xl md:text-5xl text-primary mb-16 text-center leading-tight" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
              Quizás te has hecho alguna de estas preguntas
            </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
            {[
              { pregunta: '¿Está mejorando realmente?', emoji: '📈' },
              { pregunta: '¿Necesita trabajar algo concreto?', emoji: '🎯' },
              { pregunta: '¿Por qué entrena bien pero luego no consigue mostrarlo en los partidos?', emoji: '⚽' },
              { pregunta: '¿Está aprovechando todo su potencial?', emoji: '💪' },
              { pregunta: '¿Cómo puedo ayudarle a seguir creciendo?', emoji: '🌱' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-5 rounded-lg bg-white border-2 border-accent shadow-md hover:shadow-lg transition-all duration-300">
                <span className="text-2xl flex-shrink-0 mt-1">{item.emoji}</span>
                <p className="text-base text-muted-foreground font-medium" style={{ fontFamily: "Inter, sans-serif" }}>
                  {item.pregunta}
                </p>
              </div>
            ))}
          </div>

            <div className="bg-white rounded-2xl p-10 md:p-12 text-center space-y-6 border-l-4 border-secondary shadow-md">
              <p className="text-xl text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>
                Si alguna vez te has planteado alguna de estas preguntas, no eres el único.
              </p>
              <p className="text-2xl md:text-3xl text-primary font-bold" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                Cada <span className="text-accent">verano</span> hablamos con muchas familias que sienten exactamente lo mismo.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 3.6: ¿POR QUÉ EL VERANO ES DIFERENTE? */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary">
        <div className="container max-w-3xl">
          <h2 className="text-4xl md:text-5xl text-white mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
            ¿Por qué el <span className="text-accent">verano</span> es diferente?
          </h2>

          <div className="space-y-6">
            <div className="p-6 md:p-8 rounded-2xl border-3 border-accent">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center font-black text-lg flex-shrink-0" style={{ fontFamily: "Poppins, sans-serif" }}>1</div>
                <p className="text-2xl md:text-3xl text-white text-left pt-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>Más <span className="text-accent font-black">tiempo</span>.</p>
              </div>
            </div>
            <div className="p-6 md:p-8 rounded-2xl border-3 border-accent">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center font-black text-lg flex-shrink-0" style={{ fontFamily: "Poppins, sans-serif" }}>2</div>
                <p className="text-2xl md:text-3xl text-white text-left pt-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>Más capacidad de <span className="text-accent font-black">observación</span>.</p>
              </div>
            </div>
            <div className="p-6 md:p-8 rounded-2xl border-3 border-accent">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 rounded-full bg-accent text-primary flex items-center justify-center font-black text-lg flex-shrink-0" style={{ fontFamily: "Poppins, sans-serif" }}>3</div>
                <p className="text-2xl md:text-3xl text-white text-left pt-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>Más capacidad de <span className="text-accent font-black">corrección</span>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* BLOQUE 4: QUÉ TRABAJAMOS */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container">
          <h2 className="text-4xl md:text-5xl text-primary mb-6 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
            Lo que trabajamos durante el Summer Clinic
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Cada sesión está diseñada para ayudar a tu hijo o hija a <span className="text-accent font-semibold">mejorar</span> en aspectos específicos de su juego.
          </p>

          {/* Grid de Conceptos Específicos */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
            {[
              { icon: Target, title: 'Detectar bloqueos', desc: 'Identificamos qué frena su progreso.' },
              { icon: CheckCircle2, title: 'Corregir detalles', desc: 'Trabajamos aspectos que quedan en segundo plano.' },
              { icon: Heart, title: 'Mejorar confianza', desc: 'Construimos seguridad a través del trabajo.' },
              { icon: Zap, title: 'Mejorar toma de decisiones', desc: 'Lectura rápida y comprensión del juego.' },
            ].map((item, idx) => (
              <Card key={idx} className="p-6 border-2 border-gray-200 bg-white hover:border-accent hover:shadow-md transition-all duration-300">
                <div className="flex items-start gap-4">
                  <item.icon className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg text-primary mb-2" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                      {item.title === 'Mejorar confianza' ? <span><span className="text-accent">Mejorar</span> confianza</span> : item.title === 'Mejorar toma de decisiones' ? <span><span className="text-accent">Mejorar</span> toma de decisiones</span> : item.title}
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
              { title: 'Técnica', image: '/manus-storage/training_image_1_final_098c14af.jpg' },
              { title: 'Toma de decisiones', slot: 'TRAINING_IMAGE_2' },
              { title: 'Confianza', image: '/manus-storage/CONFIANZA800_f67d5dc3.png' },
              { title: 'Preparación para septiembre', image: '/manus-storage/PREPSEPT800_52f88993.png' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-4">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.title}
                    className="rounded-xl h-56 w-full object-cover shadow-md"
                  />
                ) : (
                  <div className="bg-gradient-to-br from-primary/10 to-accent/10 rounded-xl h-56 flex items-center justify-center border-2 border-dashed border-primary/20">
                    <div className="text-center">
                      <Trophy className="w-12 h-12 text-primary/40 mx-auto mb-2" />
                      <p className="text-muted-foreground text-sm" style={{ fontFamily: "Inter, sans-serif" }}>📸 {item.slot}</p>
                    </div>
                  </div>
                )}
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
      <section className="py-12 md:py-16 bg-primary">
        <div className="container">
          <h2 className="text-4xl md:text-5xl text-white mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
            ¿Para quién es el SAFT Summer Clinic?
          </h2>

          <div className="space-y-6 max-w-3xl mx-auto">
            <p className="text-lg text-gray-300 text-center mb-8" style={{ fontFamily: "Inter, sans-serif" }}>
              Este Summer Clinic puede ser para vosotros si...
            </p>
            <div className="grid grid-cols-1 gap-4">
            {[
              'Sientes que tu hijo o hija todavía tiene margen para crecer.',
              'Te gustaría que aprovechara el verano de forma inteligente.',
              'Crees que hay aspectos de su juego que podrían mejorar con más atención.',
              'Quieres que llegue a septiembre con más confianza y mejor preparado.',
            ].map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 p-4 rounded-lg bg-primary/50 border-l-4 border-accent hover:shadow-md transition-all duration-300">
                <CheckCircle2 className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                <p className="text-base text-white" style={{ fontFamily: "Inter, sans-serif" }}>
                  {item.includes('crecer') ? <span>Sientes que tu hijo o hija todavía tiene margen para <span className="text-accent font-semibold">crecer</span>.</span> : item.includes('verano') ? <span>Te gustaría que aprovechara el <span className="text-accent font-semibold">verano</span> de forma inteligente.</span> : item.includes('mejorar') ? <span>Crees que hay aspectos de su juego que podrían <span className="text-accent font-semibold">mejorar</span> con más atención.</span> : <span>Quieres que llegue a <span className="text-accent font-semibold">septiembre</span> con más <span className="text-accent font-semibold">confianza</span> y mejor preparado.</span>}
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
      <section className="py-12 md:py-16 bg-white text-primary">
        <div className="container">
          <h2 className="text-4xl md:text-5xl text-primary mb-6 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
            ¿Qué incluye el SAFT Summer Clinic?
          </h2>

          <p className="text-lg text-gray-600 text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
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
              <Card key={idx} className="p-6 border-2 border-gray-200 bg-gray-50 hover:border-accent hover:bg-gray-100 transition-all duration-300">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-1 text-accent" />
                  <p className="text-sm text-primary" style={{ fontFamily: "Inter, sans-serif" }}>
                    {item === 'Grupos reducidos' ? <span><span className="text-accent font-semibold">Grupos reducidos</span></span> : item === 'Entrenamientos específicos adaptados al jugador' ? <span><span className="text-accent font-semibold">Entrenamientos específicos</span> adaptados al jugador</span> : item === 'Entrenadores UEFA' ? <span><span className="text-accent font-semibold">Entrenadores UEFA</span></span> : item}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Acceso Futuro */}
          <div className="bg-gray-100 rounded-xl p-8 max-w-2xl mx-auto mt-12 border-2 border-accent/30">
            <p className="text-base text-primary text-center mb-4" style={{ fontFamily: "Inter, sans-serif" }}>
              Posibilidad de valoración para <span className="text-accent font-semibold">SAFT Elite Management</span>
            </p>
          </div>
        </div>
      </section>



      {/* ============================================================ */}
      {/* BLOQUE 7: ¿CÓMO FUNCIONA? */}
      {/* ============================================================ */}
      <section className="py-12 md:py-16 bg-primary">
        <div className="container">
          <h2 className="text-4xl md:text-5xl text-white mb-12 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
            ¿Cómo funciona?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {[
              { paso: '1', titulo: 'Solicita evaluación', desc: 'Déjanos tus datos para que podamos contactarte' },
              { paso: '2', titulo: 'Hablamos contigo', desc: 'Conocemos el perfil del jugador' },
              { paso: '3', titulo: 'Te recomendamos', desc: 'Los entrenamientos idóneos para tu futbolista' },
              { paso: '4', titulo: 'Empieza a entrenar', desc: 'Vuelve como un avión' },
            ].map((item, idx) => (
              <div key={idx} className="relative">
                <Card className="p-6 border-2 border-accent bg-primary/50 hover:border-accent hover:shadow-md transition-all duration-300 h-full">
                  <div className="text-center space-y-4">
                    <div className="w-12 h-12 bg-accent text-accent-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold" style={{ fontFamily: "Poppins, sans-serif" }}>
                      {item.paso}
                    </div>
                    <h3 className="text-lg text-white" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
                      {item.titulo}
                    </h3>
                    <p className="text-sm text-gray-300" style={{ fontFamily: "Inter, sans-serif" }}>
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

          <p className="text-center text-gray-300 mt-12 max-w-2xl mx-auto" style={{ fontFamily: "Inter, sans-serif" }}>
            Nuestro objetivo es eliminar incertidumbre y ayudarte a encontrar la opción perfecta para tu hijo o hija.
          </p>
        </div>
      </section>



      {/* ============================================================ */}
      {/* BLOQUE 9: HISTORIAS REALES - REDUCIDO */}
      {/* ============================================================ */}
      <section className="py-0 bg-white">
        <div className="container">
          <h2 className="text-3xl md:text-4xl text-primary mb-4 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700 }}>
            Historias reales
          </h2>

          <p className="text-lg text-muted-foreground text-center max-w-2xl mx-auto mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
            Jugadores que han pasado por SAFT Summer Clinic.
          </p>

          <div className="space-y-12">
            {/* Caso Real 1: Achraf - Video + Info */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <Card className="p-6 border-2 border-accent bg-white hover:shadow-lg transition-all duration-300 md:col-span-2">
                <video
                  src="/manus-storage/CopiadeTESTIMONIOPADRE1_1b79295d.mp4"
                  controls
                  className="rounded-lg w-full h-auto object-cover"
                  style={{ aspectRatio: '9/16', maxHeight: '400px' }}
                />
              </Card>
              <Card className="p-6 border-2 border-accent bg-white hover:shadow-lg transition-all duration-300 md:col-span-1">
                <h3 className="text-lg text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Achraf Hablili</h3>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>5 años con el equipo SAFT. Jugador de 1a Catalana, siendo menor de 20 años.</p>
              </Card>
            </div>

            {/* Caso Real 2: Video Padre de Darío */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <Card className="p-6 border-2 border-accent bg-white hover:shadow-lg transition-all duration-300 md:col-span-1">
                <h3 className="text-lg text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Darío</h3>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>Su hijo ha crecido muchísimo con SAFT, tanto en el Summer Clinic como posteriormente en SAFT Academy.</p>
              </Card>
              <Card className="p-6 border-2 border-accent bg-white hover:shadow-lg transition-all duration-300 md:col-span-2">
                <video
                  src="/manus-storage/TESTIMONIOPADRE1(1)_7af7d595.mp4"
                  controls
                  className="rounded-lg w-full h-auto object-cover"
                  style={{ aspectRatio: '9/16', maxHeight: '400px' }}
                />
              </Card>
            </div>

            {/* Video Jugador + Caso Real 2 */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
              <Card className="p-6 border-2 border-accent bg-white hover:shadow-lg transition-all duration-300 md:col-span-2">
                <video
                  src="/manus-storage/TESTIMONIOLANDING1JUG(1)_513de7e6.mp4"
                  controls
                  className="rounded-lg w-full h-auto object-cover"
                  style={{ aspectRatio: '9/16', maxHeight: '400px' }}
                />
                <h3 className="text-lg text-primary mt-4 mb-3" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Antonio Alarcón</h3>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>4 temporadas en el SAFT Summer Clinic. Titular indiscutible en su equipo.</p>
              </Card>
              <Card className="p-6 border-2 border-accent bg-white hover:shadow-lg transition-all duration-300 md:col-span-1">
                <div className="bg-gray-50 rounded-lg h-48 flex items-center justify-center border-2 border-dashed border-accent/30 mb-4">
                  <div className="text-center">
                    <Trophy className="w-12 h-12 text-accent mx-auto mb-2" />
                    <p className="text-accent text-sm" style={{ fontFamily: "Inter, sans-serif" }}>📸 PLAYER_CASE_2</p>
                  </div>
                </div>
                <h3 className="text-lg text-primary mb-1" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 600 }}>Antonio Alarcón</h3>
                <p className="text-xs text-accent mb-3" style={{ fontFamily: "Inter, sans-serif" }}>Titular indiscutible</p>
                <p className="text-sm text-muted-foreground" style={{ fontFamily: "Inter, sans-serif" }}>4 temporadas en el SAFT Summer Clinic. Titular indiscutible en su equipo.</p>
              </Card>
            </div>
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
            <h2 className="text-4xl md:text-5xl mb-8 text-center" style={{ fontFamily: "Poppins, sans-serif", fontWeight: 800 }}>
              Hablemos de <span className="text-secondary">tu hijo o hija</span>.
            </h2>

            <p className="text-lg leading-relaxed text-primary-foreground/90 text-center mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
              Cada jugador tiene una situación diferente. Por eso preferimos hablar contigo, entender qué necesita y explicarte cómo podemos ayudarle este <span className="text-secondary font-semibold">verano</span>.
            </p>

            <p className="text-lg leading-relaxed text-primary-foreground/90 text-center mb-12" style={{ fontFamily: "Inter, sans-serif" }}>
              Déjanos tus datos y <span className="text-secondary font-semibold">te llamaremos personalmente</span>.
            </p>

            <div id="formulario-cierre" className="bg-white text-foreground rounded-xl p-6 md:p-8 border-t-4 border-secondary shadow-lg">
              <div className="mb-4 pb-4 border-b-2 border-secondary bg-accent/10 p-3 rounded-lg animate-pulse">
                <h3 className="text-base font-black text-accent" style={{ fontFamily: 'Poppins, sans-serif' }}>⏰ PLAZAS LIMITADAS - ¡ÚLTIMAS DISPONIBLES!</h3>
              </div>
              <FormularioLead variant="cierre" />
            </div>
          </div>
        </div>
      </section>

      {/* Sección Logo */}
      <section className="bg-primary py-0 flex items-center justify-center h-96 md:h-screen">
        <img src="/manus-storage/logo_saft_e2a7a8dc.webp" alt="SAFT Academy" className="h-full w-auto" />
      </section>

      {/* Footer Mínimo */}
      <footer className="bg-primary py-6 text-center text-white text-sm" style={{ fontFamily: "Inter, sans-serif" }}>
        <div className="container">
          <p>© 2026 SAFT Academy. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
