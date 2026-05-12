import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plane, 
  CheckCircle2, 
  Map as MapIcon, 
  Calendar, 
  BookOpen, 
  ShieldCheck, 
  Headphones, 
  BarChart3, 
  Wrench, 
  TrendingUp, 
  Users, 
  History, 
  Briefcase, 
  Heart,
  ChevronDown,
  Menu,
  X,
  Home,
  ClipboardList
} from 'lucide-react';

// --- Components ---

const BottomNav = () => (
  <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-t border-outline-variant/20 px-6 py-3 flex justify-around items-center shadow-lg">
    <div className="flex flex-col items-center gap-1 text-primary">
      <Home size={24} />
      <span className="text-[10px] font-bold">Inicio</span>
    </div>
    <div className="flex flex-col items-center gap-1 text-on-surface-variant">
      <ClipboardList size={24} />
      <span className="text-[10px] font-bold">Programa</span>
    </div>
    <div className="flex flex-col items-center gap-1 text-on-surface-variant">
      <Plane size={24} />
      <span className="text-[10px] font-bold">Modo Vuelo</span>
    </div>
    <div className="flex flex-col items-center gap-1 text-on-surface-variant">
      <BarChart3 size={24} />
      <span className="text-[10px] font-bold">Progreso</span>
    </div>
  </nav>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant/30">
      <div className="max-w-container-max mx-auto px-gutter h-20 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <img 
            src="/gradual_fly_logo.png" 
            alt="Gradual Fly Logo" 
            className="h-10 w-auto"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              const fallback = (e.target as HTMLImageElement).nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div className="hidden items-center gap-2 font-bold text-primary text-2xl" style={{ display: 'none' }}>
            <motion.div 
              animate={{ rotate: [-10, 10, -10] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="text-secondary"
            >
              <TrendingUp size={28} />
            </motion.div>
            <span>Gradual Fly</span>
          </div>
        </div>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-semibold text-primary border-b-2 border-primary pb-1">Inicio</a>
          <a href="#programa" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Programa</a>
          <a href="#ciencia" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Ciencia</a>
          <a href="#precios" className="text-sm font-semibold text-on-surface-variant hover:text-primary transition-colors">Precios</a>
        </div>

        <div className="hidden md:block">
          <button className="bg-primary text-on-primary px-6 py-2.5 rounded-full text-sm font-bold hover:opacity-90 transition-opacity active:scale-95">
            Comenzar
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-primary" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-surface-container border-b border-outline-variant/30 overflow-hidden"
          >
            <div className="flex flex-col gap-4 p-gutter pb-8">
              <a href="#" className="text-lg font-semibold text-primary">Inicio</a>
              <a href="#programa" className="text-lg font-semibold text-on-surface-variant">Programa</a>
              <a href="#ciencia" className="text-lg font-semibold text-on-surface-variant">Ciencia</a>
              <a href="#precios" className="text-lg font-semibold text-on-surface-variant">Precios</a>
              <button className="bg-primary text-on-primary w-full py-4 rounded-xl font-bold">
                Comenzar ahora
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const SectionHeading = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <h2 className={`text-3xl md:text-4xl font-semibold text-primary mb-6 leading-tight ${className}`}>
    {children}
  </h2>
);

const FeatureCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
  <motion.div 
    whileHover={{ y: -5 }}
    className="bg-white p-8 rounded-2xl border border-outline-variant/30 shadow-soft hover:shadow-lg transition-all"
  >
    <div className="w-12 h-12 bg-secondary-container/50 flex items-center justify-center rounded-xl mb-6 text-primary">
      <Icon size={24} />
    </div>
    <h4 className="text-xl font-semibold text-primary mb-3">{title}</h4>
    <p className="text-sm text-on-surface-variant leading-relaxed">{description}</p>
  </motion.div>
);

const FAQItem = ({ question, answer }: { question: string, answer: string }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="bg-white rounded-2xl border border-outline-variant/30 overflow-hidden">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center p-6 text-left"
      >
        <span className="text-lg font-semibold text-primary">{question}</span>
        <motion.div animate={{ rotate: isOpen ? 180 : 0 }}>
          <ChevronDown className="text-outline" />
        </motion.div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <div className="px-6 pb-6 text-on-surface-variant leading-relaxed">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// --- Sections ---

const Hero = () => (
  <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-surface">
    {/* Background Glows */}
    <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-secondary-container/30 rounded-full blur-[120px] -z-10" />
    <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-calm-teal/10 rounded-full blur-[150px] -z-10" />

    <div className="max-w-container-max mx-auto px-gutter text-center">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary mb-8 max-w-4xl mx-auto tracking-tight leading-[1.1]"
      >
        Prepará tu próximo vuelo, paso a paso.
      </motion.h1>
      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="text-lg md:text-xl text-on-surface-variant mb-12 max-w-2xl mx-auto leading-relaxed"
      >
        Transformá tu ansiedad en calma con un programa diseñado científicamente para acompañarte desde casa hasta el asiento del avión.
      </motion.p>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <button className="w-full sm:w-auto h-14 px-12 bg-primary text-on-primary rounded-full font-bold hover:shadow-xl hover:opacity-95 transition-all active:scale-95">
          Empezar mi preparación
        </button>
        <button className="w-full sm:w-auto h-14 px-12 border-2 border-primary text-primary rounded-full font-bold hover:bg-surface-container transition-all active:scale-95">
          Ver cómo funciona
        </button>
      </motion.div>
    </div>
  </section>
);

const Problem = () => (
  <section className="py-20 md:py-32 bg-surface-container-lowest">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <SectionHeading>
            El miedo a volar empieza mucho antes de subir al avión.
          </SectionHeading>
          <p className="text-lg text-on-surface-variant leading-relaxed">
            Sabemos que la ansiedad no aparece recién en la terminal. Comienza con el primer pensamiento sobre el viaje, la reserva del ticket o el armado de la valija. Gradual Fly entiende este proceso y te ayuda a desmantelar el miedo donde nace.
          </p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[4/3] relative">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1XG_tNdR_hyyZnSeyqHGQePOIKgOwCE64sIHkNKbC2iRyoH6tnrXfGH2mZWYVjH3qWr2RP0Ph7J-I6Vbq1ovYj9iytJ_TIO4EUuTkLM9thGOBG91EdADHjwboEc85t9I5fycvEOpiRAv4r_sl9MmXSEo27xh1JjuAGTbRWaJCJcRmr4-UctuRwaUOBd21EHhA80l39oaxnTnSh1z1aC2fV2RDbOXZvYYQMCbYhmgPehMq6wWVHtfgpMwR-dXJDohK-4QV3HVmQR4" 
            alt="Introspección y calma"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);

const Solution = () => (
  <section id="programa" className="py-20 md:py-32 bg-surface">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="text-center mb-16">
        <SectionHeading>Un camino guiado para prepararte gradualmente.</SectionHeading>
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {["Check-in", "Plan Personalizado", "Pasos Diarios", "Exposición", "Audios"].map(tag => (
            <span key={tag} className="px-5 py-2 rounded-full bg-secondary-container text-on-secondary-container text-sm font-bold">
              {tag}
            </span>
          ))}
          <span className="px-5 py-2 rounded-full bg-primary-container text-on-primary-container text-sm font-bold">Modo Vuelo</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="md:col-span-2 bg-surface-container-low p-10 rounded-3xl border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <CheckCircle2 size={40} className="text-primary mb-6" />
            <h3 className="text-2xl font-semibold text-primary mb-4">Check-in inicial</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Evaluamos tu perfil de ansiedad y tus disparadores específicos para crear un mapa de ruta que se adapte a tus necesidades reales.
            </p>
          </div>
        </div>
        <div className="bg-surface-container-low p-10 rounded-3xl border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <MapIcon size={40} className="text-primary mb-6" />
            <h3 className="text-2xl font-semibold text-primary mb-4">Plan de ruta</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Un calendario progresivo que escala la intensidad según tu ritmo.
            </p>
          </div>
        </div>
        <div className="bg-surface-container-low p-10 rounded-3xl border border-outline-variant/30 flex flex-col justify-between">
          <div>
            <Calendar size={40} className="text-primary mb-6" />
            <h3 className="text-2xl font-semibold text-primary mb-4">Pasos diarios</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Ejercicios breves de 10 minutos para entrenar tu mente.
            </p>
          </div>
        </div>
        
        <div className="md:col-span-4 bg-primary text-on-primary p-10 rounded-3xl flex flex-col md:flex-row items-center gap-12 overflow-hidden relative">
          <div className="flex-1 z-10">
            <Plane size={48} className="text-secondary-container mb-6" />
            <h3 className="text-3xl font-bold mb-4">Modo Vuelo</h3>
            <p className="text-lg opacity-80 leading-relaxed max-w-xl">
              El compañero definitivo durante el despegue, crucero y aterrizaje. Herramientas offline diseñadas para mantenerte anclado en el presente cuando más lo necesitás.
            </p>
          </div>
          <div className="flex-1 flex justify-center relative z-10">
            <motion.div 
              animate={{ scale: [1, 1.05, 1], rotate: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="w-56 h-56 bg-white/10 rounded-full flex items-center justify-center border border-white/20 backdrop-blur-sm shadow-[0_0_50px_rgba(255,255,255,0.1)]"
            >
              <Plane size={80} className="text-white transform -rotate-45" />
            </motion.div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-secondary-container/10 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  </section>
);

const Features = () => (
  <section className="py-20 md:py-32 bg-surface-container-lowest">
    <div className="max-w-container-max mx-auto px-gutter">
      <h2 className="text-3xl md:text-4xl font-semibold text-primary text-center mb-16">Herramientas para tu tranquilidad</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <FeatureCard 
          icon={BookOpen} 
          title="Programa educativo" 
          description="Entendé por qué el avión es seguro con datos técnicos explicados para personas, no ingenieros." 
        />
        <FeatureCard 
          icon={ShieldCheck} 
          title="Misiones de exposición" 
          description="Tareas guiadas de exposición gradual para habituarte al entorno aeroportuario." 
        />
        <FeatureCard 
          icon={Headphones} 
          title="Audios terapéuticos" 
          description="Sesiones de audio diseñadas para calmar el sistema nervioso en momentos de pánico." 
        />
        <FeatureCard 
          icon={BarChart3} 
          title="Registro de ansiedad" 
          description="Seguí tus niveles de estrés y visualizá tu progreso a lo largo de las semanas." 
        />
        <FeatureCard 
          icon={Wrench} 
          title="Herramientas SOS" 
          description="Técnicas de respiración y grounding de acceso rápido para emergencias." 
        />
        <FeatureCard 
          icon={TrendingUp} 
          title="Seguimiento 24/7" 
          description="Un historial detallado de tus victorias personales y misiones completadas." 
        />
      </div>
    </div>
  </section>
);

const Science = () => (
  <section id="ciencia" className="py-20 md:py-32 overflow-hidden bg-surface">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/5 rounded-full text-primary text-sm font-bold mb-6">
          <ShieldCheck size={16} />
          Respaldo Científico
        </div>
        <SectionHeading className="max-w-3xl mx-auto">
          Basado en principios de exposición gradual y técnicas inspiradas en TCC.
        </SectionHeading>
      </div>

      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="order-2 md:order-1">
          <p className="text-lg text-on-surface-variant leading-relaxed mb-10">
            Utilizamos la <strong>Terapia Cognitivo-Conductual (TCC)</strong> para identificar y reestructurar los pensamientos automáticos negativos sobre volar. A través de la exposición sistemática y controlada, ayudamos a tu cerebro a desaprender la respuesta de miedo y reemplazarla por una de seguridad regulada.
          </p>
          <div className="space-y-4">
            <div className="flex justify-between text-sm font-bold text-primary">
              <span>Tasa de éxito del programa</span>
              <span>85%</span>
            </div>
            <div className="h-2.5 bg-surface-container rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                whileInView={{ width: '85%' }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                className="h-full bg-secondary-container"
              />
            </div>
          </div>
        </div>
        <div className="order-1 md:order-2 rounded-3xl overflow-hidden shadow-2xl aspect-[4/3]">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDmMSivJCaFbpNx917OlDZKLHJ2Q2ClGCEEcaiiqguaQRJNDNijHdpjVpwnMB3C8pWqBd3NmXFBm17_ldoRx1gVWrc6MfGpJ1BlY4evF58txCCL_a2J2ToOPeT9x7Gk8r3L6z5l4D_GqlrcN6tK0Orwhu3u-dBbGgTIe0zhCqJeL_TYO_XIYhw2kftsKuOaeqtKbFY4r1CMeenozNr7en2lyhg915JDWyhUx6ug1C4yhvhTOd974CRytT2qYECKwTUYNEbXbzj-ZBk" 
            alt="Neurociencia del miedo"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  </section>
);

const WhoItIsFor = () => (
  <section className="py-20 bg-surface-container-low">
    <div className="max-w-container-max mx-auto px-gutter px-gutter">
      <h2 className="text-3xl md:text-4xl font-semibold text-primary text-center mb-16">¿Es esto para vos?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: Users, title: "Los Primerizos", desc: "Nunca volaste y la incertidumbre te genera una barrera insuperable." },
          { icon: History, title: "El Retornante", desc: "Dejaste de volar hace años por una mala experiencia y querés volver." },
          { icon: Briefcase, title: "El Viajero Frecuente", desc: "Volás por trabajo pero cada viaje es un calvario de ansiedad silenciosa." },
          { icon: Heart, title: "El Vacacionista", desc: "Querés disfrutar el viaje con tu familia sin que el miedo arruine todo." }
        ].map((item, idx) => (
          <div key={idx} className="glass-card p-8 rounded-2xl text-center flex flex-col items-center">
            <item.icon size={32} className="text-secondary mb-4" />
            <h5 className="text-xl font-semibold text-primary mb-2">{item.title}</h5>
            <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Pricing = () => (
  <section id="precios" className="py-20 md:py-32 bg-surface">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="text-center mb-16">
        <SectionHeading>Elegí cómo querés prepararte para volar</SectionHeading>
        <p className="text-lg text-on-surface-variant max-w-2xl mx-auto">
          Empezá gratis o avanzá con un programa completo según tu nivel de miedo y el acompañamiento que necesitás.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        {/* Card 1: Gratis */}
        <div className="bg-white rounded-[32px] border border-outline-variant/30 p-8 shadow-soft flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-primary">Primer Vuelo Mental</h3>
            <span className="px-3 py-1 bg-surface-container rounded-full text-[10px] font-bold text-on-surface-variant uppercase tracking-wider">Gratis</span>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-bold text-primary">US$0</span>
          </div>
          <p className="text-sm text-on-surface-variant mb-6">Para entender tu miedo y hacer tu primera práctica guiada.</p>
          <ul className="space-y-3 mb-8 flex-grow">
            {[
              "Programa inicial de 7 días",
              "Test de miedo a volar",
              "Primeros audios de calma",
              "1 video de exposición suave",
              "Diario básico de ansiedad"
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-sm text-on-surface-variant">
                <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button className="w-full py-4 border-2 border-primary text-primary rounded-2xl font-bold hover:bg-surface-container transition-all active:scale-95">
            Empezar gratis
          </button>
        </div>

        {/* Card 2: Recomendado */}
        <div className="bg-white rounded-[32px] border-2 border-primary p-8 shadow-2xl relative overflow-hidden flex flex-col transform lg:scale-105 z-10">
          <div className="absolute top-6 -right-10 bg-primary text-on-primary px-10 py-1 text-[10px] font-bold transform rotate-45">
            Recomendado
          </div>
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-primary">Vuelo Gradual</h3>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-bold text-primary">US$49</span>
          </div>
          <p className="text-sm text-on-surface-variant mb-6">Programa completo para prepararte antes de tu próximo vuelo.</p>
          <ul className="space-y-3 mb-8 flex-grow">
            {[
              "Programa guiado de 4 semanas",
              "Audios de exposición gradual",
              "Videos POV de despegue y aterrizaje",
              "Simulación completa del vuelo",
              "Modo Vuelo Real offline",
              "Plan personalizado de vuelo"
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-sm text-on-surface-variant">
                <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button className="w-full py-4 bg-primary text-on-primary rounded-2xl font-bold hover:opacity-95 transition-all active:scale-95 shadow-lg">
            Comenzar ahora
          </button>
        </div>

        {/* Card 3: Premium */}
        <div className="bg-white rounded-[32px] border border-outline-variant/30 p-8 shadow-soft flex flex-col">
          <div className="flex justify-between items-start mb-4">
            <h3 className="text-xl font-bold text-primary">Vuelo Acompañado</h3>
            <span className="px-3 py-1 bg-secondary-container/50 rounded-full text-[10px] font-bold text-primary uppercase tracking-wider">Premium</span>
          </div>
          <div className="mb-6">
            <span className="text-4xl font-bold text-primary">US$399</span>
          </div>
          <p className="text-sm text-on-surface-variant mb-6">Para quienes necesitan acompañamiento profesional personalizado.</p>
          <ul className="space-y-3 mb-8 flex-grow">
            {[
              "Todo lo incluido en Vuelo Gradual",
              "6 sesiones con lic. en psicología",
              "Evaluación clínica inicial",
              "Jerarquía personalizada",
              "Revisión de ejercicios",
              "Plan de vuelo real individualizado"
            ].map(item => (
              <li key={item} className="flex items-start gap-3 text-sm text-on-surface-variant">
                <CheckCircle2 size={18} className="text-primary shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button className="w-full py-4 border-2 border-primary text-primary rounded-2xl font-bold hover:bg-surface-container transition-all active:scale-95">
            Quiero acompañamiento
          </button>
        </div>
      </div>

      <p className="mt-16 text-center text-xs text-outline leading-relaxed max-w-3xl mx-auto font-medium">
        Gradual Fly no reemplaza una terapia psicológica ni atención de emergencia. Si tu ansiedad es severa, tenés ataques de pánico frecuentes, trauma asociado o consumo problemático, te recomendamos buscar acompañamiento profesional.
      </p>
    </div>
  </section>
);

const FAQ = () => (
  <section className="py-20 md:py-32 bg-surface-container-low">
    <div className="max-w-3xl mx-auto px-gutter">
      <h2 className="text-3xl md:text-4xl font-semibold text-primary text-center mb-16">Preguntas Frecuentes</h2>
      <div className="space-y-4">
        <FAQItem 
          question="¿Funciona si mi vuelo es mañana?" 
          answer="Gradual Fly está optimizado para 21 días, pero el 'Modo Vuelo' tiene herramientas de emergencia que pueden ayudarte significativamente incluso si empezás hoy." 
        />
        <FAQItem 
          question="¿Necesito conexión a internet?" 
          answer="Las misiones y el contenido principal requieren conexión, pero el 'Modo Vuelo' permite descargar todo lo necesario para funcionar sin señal." 
        />
        <FAQItem 
          question="¿Es una terapia médica?" 
          answer="No es un reemplazo de la psicoterapia clínica, sino un programa psicoeducativo basado en herramientas terapéuticas probadas para el manejo de la ansiedad específica a volar." 
        />
        <FAQItem 
          question="¿Puedo usarlo en varios dispositivos?" 
          answer="Sí, tu cuenta sincroniza tu progreso entre tu celular, tablet y computadora." 
        />
        <FAQItem 
          question="¿Qué pasa si no me sirve?" 
          answer="Ofrecemos una garantía de satisfacción de 7 días. Si sentís que el programa no es para vos, te devolvemos tu dinero sin preguntas." 
        />
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-surface py-20 border-t border-outline-variant/30">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="flex flex-col md:flex-row justify-between items-center gap-10 mb-16">
        <div className="flex items-center gap-2">
          <img 
            src="/gradual_fly_logo.png" 
            alt="Gradual Fly Logo" 
            className="h-12 w-auto"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              const fallback = (e.target as HTMLImageElement).nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div className="hidden items-center gap-2 font-bold text-primary text-2xl" style={{ display: 'none' }}>
            <TrendingUp size={32} className="text-secondary" />
            <span>Gradual Fly</span>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-8 text-on-surface-variant font-semibold">
          <a href="#" className="hover:text-primary transition-colors">Privacidad</a>
          <a href="#" className="hover:text-primary transition-colors">Términos</a>
          <a href="#" className="hover:text-primary transition-colors">Contacto</a>
          <a href="#" className="hover:text-primary transition-colors">Preguntas Frecuentes</a>
        </div>
      </div>
      
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-10 border-t border-outline-variant/20 italic">
        <div className="text-on-surface-variant">© 2024 Gradual Fly. Tu guía autorizada para volar con calma.</div>
      </div>
    </div>
  </footer>
);

const FinalCTA = () => (
  <section className="py-20 md:py-32">
    <div className="max-w-container-max mx-auto px-gutter">
      <div className="bg-primary-container rounded-[48px] p-12 md:p-24 text-center text-on-primary overflow-hidden relative">
        <div className="relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold mb-8 tracking-tight">Tu próximo vuelo puede ser diferente.</h2>
          <p className="text-xl opacity-80 mb-12 max-w-xl mx-auto">Sumate a los miles de usuarios que recuperaron la libertad de viajar sin miedo.</p>
          <button className="h-16 px-16 bg-secondary-container text-primary rounded-full text-xl font-bold hover:opacity-90 transition-all active:scale-95 shadow-xl">
            Comenzar mi camino hoy
          </button>
        </div>
        {/* Abstract background circles */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-calm-teal/20 rounded-full translate-y-1/2 -translate-x-1/2 blur-3xl" />
      </div>
    </div>
  </section>
);

const Disclaimer = () => (
  <section className="pb-12 text-center text-xs text-outline px-gutter max-w-2xl mx-auto font-medium">
    Aviso: Gradual Fly es una herramienta de apoyo psicoeducativo. Los resultados pueden variar según cada individuo. Si sufrís de trastornos de pánico severos o condiciones médicas preexistentes, consultá con un profesional de la salud antes de iniciar cualquier programa de exposición.
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen pb-20 md:pb-0">
      <Navbar />
      <Hero />
      <Problem />
      <Solution />
      <Features />
      <Science />
      <WhoItIsFor />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Disclaimer />
      <Footer />
      <BottomNav />
    </div>
  );
}
