import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle2,
  Calendar,
  MessageSquare,
  ShieldCheck,
  Clock,
  Smile,
  Settings,
  Sparkles,
  Phone,
} from "lucide-react";
import EarlyAccessDialog from "@/components/early-access-dialog";

export default function Page() {
  return (
    <main>
      {/* Header */}
      <header className="border-b bg-white/70 backdrop-blur supports-[backdrop-filter]:bg-white/60 sticky top-0 z-40">
        <div className="container mx-auto max-w-6xl px-6 py-4 flex items-center justify-between">
          <a href="#inicio" className="flex items-center gap-2">
            <div aria-hidden className="h-8 w-8 rounded-lg bg-emerald-600" />
            <span className="text-xl font-semibold tracking-tight">
              CanchaAI
            </span>
            <span className="sr-only">
              {"CanchaAI - Asistente de reservas por WhatsApp"}
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#problema" className="hover:text-foreground transition">
              Problema
            </a>
            <a href="#solucion" className="hover:text-foreground transition">
              Solución
            </a>
            <a href="#beneficios" className="hover:text-foreground transition">
              Beneficios
            </a>
            <a href="#precios" className="hover:text-foreground transition">
              Precios
            </a>
            <a href="#faq" className="hover:text-foreground transition">
              FAQ
            </a>
          </nav>
          <EarlyAccessDialog triggerText="Obtén acceso anticipado" size="sm" />
        </div>
      </header>

      {/* Hero */}
      <section id="inicio" className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-50 via-white to-white pointer-events-none" />
        <div className="container mx-auto max-w-6xl px-6 relative">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center py-16 lg:py-24">
            <div>
              <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                Diseñado para centros deportivos en Costa Rica
              </Badge>
              <h1 className="mt-4 text-4xl md:text-5xl font-semibold tracking-tight">
                Tu asistente de Inteligencia Artificial para reservas por
                WhatsApp, 24/7
              </h1>
              <p className="mt-4 text-lg text-muted-foreground">
                Delega tus conversaciones al asistente, él agendará todo en
                Google Calendar y atenderá a tus clientes al instante. Ahorra
                decenas de horas cada semana, reduce el estrés y mantén el
                control con un sistema humano-en-el-bucle.
              </p>
              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <EarlyAccessDialog triggerText="Obtén acceso anticipado" />
                <a href="#solucion">
                  <Button variant="outline">Ver cómo funciona</Button>
                </a>
              </div>
              <ul className="mt-6 grid gap-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  {"Ahorra horas automatizando conversaciones repetitivas."}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  {"Respuestas naturales y rápidas, día y noche."}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  {"Si la IA duda, te avisa para que tomes el control."}
                </li>
              </ul>
            </div>
            <div className="relative">
              <img
                src="/whatsapp-sports-booking.png"
                alt="Vista previa de una conversación de WhatsApp gestionando reservas de cancha"
                className="w-full rounded-xl border bg-white shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section id="problema" className="py-16 lg:py-24 bg-neutral-50">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                El problema hoy
              </h2>
              <p className="mt-4 text-muted-foreground">
                Manejar reservas por WhatsApp a mano consume tiempo y energía.
                Se responden los mismos mensajes una y otra vez, se cometen
                errores al anotar horarios y los clientes esperan cuando más
                ocupados están.
              </p>
              <ul className="mt-6 grid gap-4">
                {[
                  "Responder mensajes todo el día (y noche).",
                  "Errores al coordinar horarios o dobles reservas.",
                  "Clientes impacientes cuando hay alta demanda.",
                  "Fines de semana pegados al teléfono.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Clock className="h-5 w-5 mt-0.5 text-emerald-700" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="/frustrated-manager-sports-desk.png"
                alt="Administrador de centro deportivo abrumado por mensajes en el teléfono"
                className="w-full rounded-xl border bg-white shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Solution */}
      <section id="solucion" className="py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              La solución: IA + WhatsApp + Calendar
            </h2>
            <p className="mt-4 text-muted-foreground">
              La IA aprende de tus conversaciones pasadas para hablar como tú,
              entiende reglas de tu centro y agenda automáticamente en Google
              Calendar mientras conversa por WhatsApp.
            </p>
          </div>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <MessageSquare className="h-5 w-5" />
                </div>
                <CardTitle>Conecta tu WhatsApp</CardTitle>
                <CardDescription>
                  La IA conversa con tus clientes en tu mismo número.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Calendar className="h-5 w-5" />
                </div>
                <CardTitle>Sincroniza Google Calendar</CardTitle>
                <CardDescription>
                  Disponibilidad en tiempo real y confirmaciones automáticas.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <Sparkles className="h-5 w-5" />
                </div>
                <CardTitle>Entrenada con tus chats</CardTitle>
                <CardDescription>
                  Imita tu tono, estilo y lógica de negocio.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader className="space-y-2">
                <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <CardTitle>Control total</CardTitle>
                <CardDescription>
                  Si no sabe, te avisa y tomas el control al instante.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          <div className="mt-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <img
                src="/whatsapp-ai-calendar-flow.png"
                alt="Diagrama del flujo entre WhatsApp, el asistente de IA y Google Calendar"
                className="w-full rounded-xl border bg-white shadow-sm"
              />
            </div>
            <div>
              <ul className="grid gap-4">
                {[
                  {
                    icon: Settings,
                    title: "Configura tus reglas",
                    desc: "Horarios, precios, políticas, tipos de cancha y excepciones.",
                  },
                  {
                    icon: Smile,
                    title: "Respuestas humanas",
                    desc: "Rápidas, amables y consistentes con tu estilo.",
                  },
                  {
                    icon: Phone,
                    title: "No cambias tu número",
                    desc: "Tus clientes siguen escribiendo al WhatsApp de siempre.",
                  },
                ].map((f) => (
                  <li key={f.title} className="flex gap-4">
                    <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                      <f.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-medium">{f.title}</p>
                      <p className="text-sm text-muted-foreground">{f.desc}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-6">
                <EarlyAccessDialog triggerText="Probar gratis 3 meses" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Human-in-the-loop */}
      <section id="control-humano" className="py-16 lg:py-24 bg-neutral-50">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
                Siempre con humano en el bucle
              </h2>
              <p className="mt-4 text-muted-foreground">
                Mantienes el control absoluto. La IA te notifica cuando no está
                segura o cuando una conversación requiere un toque humano. Tomas
                el control sin fricción y la IA aprende de tus correcciones.
              </p>
              <ul className="mt-6 grid gap-4">
                {[
                  "Notificaciones cuando hay dudas o casos especiales.",
                  "Transferencia instantánea a manejo manual.",
                  "Historial y auditoría de cada conversación.",
                  "Reglas claras sobre cuándo escalar a humano.",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 mt-0.5 text-emerald-700" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="/human-in-the-loop-handoff.png"
                alt="Ilustración del traspaso de la IA a un humano para continuar una conversación"
                className="w-full rounded-xl border bg-white shadow-sm"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="beneficios" className="py-16 lg:py-24">
        <div className="container mx-auto max-w-6xl px-6">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Beneficios clave
          </h2>
          <p className="mt-4 text-muted-foreground max-w-2xl">
            Resultados reales desde el primer día. Menos mensajes que atender,
            menos errores y clientes más felices.
          </p>

          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Clock,
                title: "Ahorra horas cada semana",
                desc: "Automatiza preguntas y reservas repetitivas.",
              },
              {
                icon: Smile,
                title: "Atención 24/7",
                desc: "Sin esperar al horario de oficina.",
              },
              {
                icon: Sparkles,
                title: "Tono humano y natural",
                desc: "Entrenada con tus conversaciones reales.",
              },
              {
                icon: Calendar,
                title: "Menos errores",
                desc: "Disponibilidad y confirmaciones automáticas.",
              },
              {
                icon: CheckCircle2,
                title: "Clientes felices",
                desc: "Respuestas rápidas y precisas.",
              },
              {
                icon: Settings,
                title: "Configuración simple",
                desc: "Conecta WhatsApp y Google Calendar.",
              },
            ].map((b) => (
              <Card key={b.title} className="h-full">
                <CardHeader className="space-y-2">
                  <div className="h-10 w-10 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                    <b.icon className="h-5 w-5" />
                  </div>
                  <CardTitle className="text-lg">{b.title}</CardTitle>
                  <CardDescription>{b.desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="precios" className="py-16 lg:py-24 bg-neutral-50">
        <div className="container mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
              Oferta para early adopters
            </h2>
            <p className="mt-4 text-muted-foreground">
              Prueba sin riesgo. Acompañamiento cercano para asegurar resultados
              desde el inicio.
            </p>
          </div>

          <div className="mt-10 grid lg:grid-cols-2 gap-6">
            <Card className="border-emerald-200">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Plan Early Adopter</CardTitle>
                  <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100">
                    Recomendado
                  </Badge>
                </div>
                <CardDescription>
                  Precio de por vida para los primeros centros que se unan.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-semibold tracking-tight">
                    {"₡30,000"}
                  </span>
                  <span className="text-muted-foreground">/ mes</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">
                  Precio regular:{" "}
                  <span className="line-through">{"₡45,000"}</span> / mes
                </p>
                <ul className="mt-6 grid gap-3 text-sm">
                  {[
                    "3 meses gratis",
                    "33% de descuento de por vida",
                    "Sin costo de instalación",
                    "Soporte por WhatsApp",
                    "Cancela cuando quieras",
                  ].map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-700" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <EarlyAccessDialog triggerText="Asegurar mi descuento" />
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>¿Qué incluye?</CardTitle>
                <CardDescription>
                  Todo lo necesario para operar por reservas en WhatsApp.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="grid gap-3 text-sm">
                  {[
                    "Integración con tu WhatsApp (no cambias tu número).",
                    "Sincronización con Google Calendar.",
                    "Entrenamiento con tus chats pasados.",
                    "Reglas de negocio: horarios, cancelaciones, tarifas.",
                    "Modo humano-en-el-bucle y alertas.",
                    "Panel para ver conversaciones y métricas (próximo).",
                  ].map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 mt-0.5 text-emerald-700" />
                      <span>{i}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <img
                    src="/ai-assistant-reservations-dashboard.png"
                    alt="Vista previa de un panel con métricas y conversaciones"
                    className="w-full rounded-lg border bg-white"
                  />
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-16 lg:py-24">
        <div className="container mx-auto max-w-4xl px-6">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">
            Preguntas frecuentes
          </h2>
          <Accordion type="single" collapsible className="mt-6">
            <AccordionItem value="q1">
              <AccordionTrigger>
                ¿Cómo se conecta con mi WhatsApp?
              </AccordionTrigger>
              <AccordionContent>
                Te ayudamos a conectar tu número actual mediante una integración
                oficial. Tus clientes seguirán escribiendo al mismo número y la
                IA responderá en tu nombre siguiendo tus reglas y estilo.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q2">
              <AccordionTrigger>¿Necesito cambiar mi número?</AccordionTrigger>
              <AccordionContent>
                No. La idea es mantener tu número y tu identidad. También podrás
                intervenir manualmente cuando quieras.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q3">
              <AccordionTrigger>
                ¿Cómo funciona con Google Calendar?
              </AccordionTrigger>
              <AccordionContent>
                La IA consulta disponibilidad en tiempo real y crea, actualiza o
                cancela reservas en tu calendario. Así evitas choques de horario
                y confirmas al instante por WhatsApp.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q4">
              <AccordionTrigger>
                ¿Puedo revisar y corregir respuestas?
              </AccordionTrigger>
              <AccordionContent>
                Sí. El sistema te notifica cuando tiene dudas para que tomes el
                control. Además, aprende de tus correcciones para mejorar con el
                tiempo.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q5">
              <AccordionTrigger>¿Qué pasa si no hay cupo?</AccordionTrigger>
              <AccordionContent>
                Ofrece alternativas: otros horarios, otras canchas o fechas
                cercanas. También puede agregar a lista de espera según tus
                reglas.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="q6">
              <AccordionTrigger>¿Para qué centros funciona?</AccordionTrigger>
              <AccordionContent>
                Canchas de fútbol 5/7, tenis, pádel, baloncesto, voleibol y
                cualquier centro que opere por reservas en Costa Rica.
              </AccordionContent>
            </AccordionItem>
          </Accordion>

          <div className="mt-8">
            <EarlyAccessDialog triggerText="Quiero ser early adopter" />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section
        id="cta"
        className="py-16 lg:py-24 bg-gradient-to-b from-white to-emerald-50"
      >
        <div className="container mx-auto max-w-6xl px-6">
          <div className="rounded-2xl border bg-white p-8 md:p-12 shadow-sm flex flex-col lg:flex-row items-start lg:items-center gap-6 justify-between">
            <div>
              <h3 className="text-2xl md:text-3xl font-semibold tracking-tight">
                Listo para dejar de responder mensajes todo el día?
              </h3>
              <p className="mt-2 text-muted-foreground">
                Obtén 3 meses gratis y un 33% de descuento de por vida. Cupos
                limitados para los primeros centros.
              </p>
            </div>
            <EarlyAccessDialog triggerText="Empezar ahora" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 border-t">
        <div className="container mx-auto max-w-6xl px-6 flex flex-col md:flex-row gap-4 items-center justify-between">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} CanchaAI. Todos los derechos
            reservados.
          </p>
          <div className="flex items-center gap-4 text-sm">
            <a className="hover:underline" href="mailto:hola@canchaai.co">
              Contacto
            </a>
            <a className="hover:underline" href="#faq">
              FAQ
            </a>
            <a className="hover:underline" href="#precios">
              Precios
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
