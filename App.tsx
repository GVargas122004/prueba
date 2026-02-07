
import React, { useState, useEffect } from 'react';
import { 
  Phone, 
  MessageCircle, 
  MapPin, 
  CreditCard, 
  ChevronRight, 
  ShoppingBag, 
  ArrowRight,
  Menu,
  X,
  Star,
  Instagram,
  Facebook
} from 'lucide-react';
import { 
  BUSINESS_INFO, 
  BENEFITS, 
  FEATURED_PRODUCTS, 
  CLASSES, 
  TESTIMONIALS 
} from './constants';
import { MotivationalSection } from './components/MotivationalSection';

const App: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Productos', href: '#productos' },
    { name: 'Clases', href: '#clases' },
    { name: 'Ubicación', href: '#ubicacion' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* --- HEADER --- */}
      <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-blue-900 shadow-xl py-2' : 'bg-transparent py-4'}`}>
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center font-black text-blue-900 text-xl">F</div>
            <span className={`text-2xl font-black tracking-tighter ${scrolled ? 'text-white' : 'text-white'}`}>FLOW VOLEY</span>
          </div>

          <nav className="hidden md:flex gap-8 items-center">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="text-white hover:text-yellow-400 font-semibold transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href={BUSINESS_INFO.whatsapp} 
              target="_blank" 
              className="bg-yellow-400 text-blue-900 font-bold px-6 py-2 rounded-full hover:bg-yellow-500 transition-all"
            >
              WhatsApp
            </a>
          </nav>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </header>

      {/* --- MOBILE MENU --- */}
      <div className={`fixed inset-0 bg-blue-900 z-40 transform transition-transform duration-300 ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'} flex flex-col items-center justify-center md:hidden`}>
        {navLinks.map((link) => (
          <a 
            key={link.name} 
            href={link.href} 
            className="text-white text-2xl font-bold py-4"
            onClick={() => setIsMenuOpen(false)}
          >
            {link.name}
          </a>
        ))}
        <a 
          href={BUSINESS_INFO.whatsapp} 
          className="bg-yellow-400 text-blue-900 font-bold px-10 py-4 rounded-full mt-8 text-xl"
        >
          Contactar
        </a>
      </div>

      {/* --- HERO SECTION --- */}
      <section id="inicio" className="relative h-screen min-h-[600px] flex items-center justify-center bg-blue-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/vballhero/1920/1080?grayscale" 
            className="w-full h-full object-cover opacity-30" 
            alt="Voley Background" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-blue-900 via-transparent to-blue-900"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <div className="inline-block bg-yellow-400 text-blue-900 font-bold px-4 py-1 rounded-full mb-6 animate-bounce">
            NUEVA TEMPORADA 2024
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-white mb-6 leading-none">
            ENTRENA CON <span className="text-yellow-400">FLOW</span>,<br />DOMINA LA NET.
          </h1>
          <p className="text-xl md:text-2xl text-blue-100 mb-10 max-w-2xl mx-auto font-light">
            Venta de materiales profesionales y clases personalizadas para todos los niveles en San Sebastián.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href={BUSINESS_INFO.whatsapp} 
              className="bg-green-500 hover:bg-green-600 text-white font-bold px-8 py-5 rounded-xl transition-all flex items-center justify-center gap-3 text-lg shadow-lg"
            >
              <MessageCircle size={24} />
              Consultar por WhatsApp
            </a>
            <a 
              href="#clases" 
              className="bg-white hover:bg-gray-100 text-blue-900 font-bold px-8 py-5 rounded-xl transition-all flex items-center justify-center gap-3 text-lg"
            >
              Ver Horarios
              <ChevronRight size={24} />
            </a>
          </div>
        </div>
      </section>

      {/* --- BENEFITS --- */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {BENEFITS.map((benefit, i) => (
              <div key={i} className="group p-8 rounded-2xl hover:bg-blue-50 transition-all border border-transparent hover:border-blue-100">
                <div className="mb-6 flex justify-center transform group-hover:scale-110 transition-transform">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-blue-900">{benefit.title}</h3>
                <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PRODUCTS SECTION --- */}
      <section id="productos" className="py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-4xl md:text-5xl font-black text-blue-900 mb-4">EQUÍPATE COMO UN PRO</h2>
              <p className="text-gray-600 max-w-xl">Desde balones certificados hasta accesorios de protección. Tenemos todo lo que necesitas para tu próximo set.</p>
            </div>
            <a href={BUSINESS_INFO.whatsapp} className="text-blue-600 font-bold flex items-center gap-2 hover:gap-4 transition-all">
              Ver catálogo completo <ArrowRight size={20} />
            </a>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Fix: changed FEATURE_PRODUCTS to FEATURED_PRODUCTS to match the import and constants.tsx */}
            {FEATURED_PRODUCTS.map((product) => (
              <div key={product.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all group">
                <div className="relative h-72 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full font-bold text-blue-900">
                    {product.price}
                  </div>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-bold mb-2 text-blue-900">{product.name}</h3>
                  <p className="text-gray-500 mb-6 line-clamp-2">{product.description}</p>
                  <a 
                    href={BUSINESS_INFO.whatsapp}
                    className="w-full flex items-center justify-center gap-2 py-4 bg-blue-900 text-white font-bold rounded-xl hover:bg-blue-800 transition-colors"
                  >
                    <ShoppingBag size={20} />
                    Me interesa
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- MOTIVATIONAL AI SECTION --- */}
      <MotivationalSection />

      {/* --- CLASSES SECTION --- */}
      <section id="clases" className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-blue-900 mb-4">CLASES DE VÓLEY</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">No importa si nunca has tocado un balón o si buscas competir a nivel regional. Tenemos un lugar para ti.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {CLASSES.map((cls) => (
              <div key={cls.id} className="relative group overflow-hidden rounded-3xl bg-blue-900 p-1">
                <div className="bg-blue-900 rounded-[calc(1.5rem-2px)] p-10 h-full flex flex-col items-center text-center">
                  <div className="text-6xl mb-6">{cls.icon}</div>
                  <h3 className="text-3xl font-black text-white mb-4 uppercase italic tracking-tighter">{cls.level}</h3>
                  <p className="text-blue-200 mb-8 flex-1">{cls.description}</p>
                  <div className="w-full py-4 px-6 bg-blue-800 rounded-2xl mb-8">
                    <p className="text-yellow-400 font-bold text-sm uppercase tracking-widest mb-1">Horario</p>
                    <p className="text-white font-medium">{cls.schedule}</p>
                  </div>
                  <a 
                    href={BUSINESS_INFO.whatsapp}
                    className="text-yellow-400 font-bold flex items-center gap-2 group-hover:gap-4 transition-all"
                  >
                    Inscribirme ahora <ArrowRight size={20} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- TESTIMONIALS --- */}
      <section className="py-24 bg-blue-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-black text-center text-blue-900 mb-16">LO QUE DICEN NUESTROS CRACKS</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {TESTIMONIALS.map((test) => (
              <div key={test.id} className="bg-white p-10 rounded-3xl shadow-sm border border-blue-100">
                <div className="flex gap-1 text-yellow-400 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
                <p className="text-gray-700 text-lg italic mb-8">"{test.content}"</p>
                <div className="flex items-center gap-4">
                  <img src={test.avatar} alt={test.name} className="w-14 h-14 rounded-full" />
                  <div>
                    <h4 className="font-bold text-blue-900">{test.name}</h4>
                    <p className="text-gray-500 text-sm">{test.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PAYMENTS SECTION --- */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-[0.2em] mb-8">FORMAS DE PAGO SEGURAS</h3>
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 hover:opacity-100 transition-opacity">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">Y</div>
              <span className="text-2xl font-bold text-purple-600">Yape</span>
            </div>
            <div className="flex items-center gap-3">
              <CreditCard className="w-10 h-10 text-gray-600" />
              <span className="text-2xl font-bold text-gray-600">Efectivo</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">B</div>
              <span className="text-2xl font-bold text-blue-600">Transferencia</span>
            </div>
          </div>
        </div>
      </section>

      {/* --- LOCATION & CONTACT --- */}
      <section id="ubicacion" className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-yellow-400 rounded-full opacity-20 blur-3xl"></div>
              <h2 className="text-4xl md:text-5xl font-black text-blue-900 mb-8">VISÍTANOS EN SAN SEBASTIÁN</h2>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-blue-600" size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-900 mb-1">Nuestra Tienda</h4>
                    <p className="text-gray-600">{BUSINESS_INFO.address}</p>
                    <p className="text-gray-400 text-sm">Cusco, Perú</p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="text-blue-600" size={28} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-blue-900 mb-1">Llámanos</h4>
                    <p className="text-gray-600">{BUSINESS_INFO.phone}</p>
                    <p className="text-gray-400 text-sm">Lun a Sáb: 9am - 8pm</p>
                  </div>
                </div>
                <div className="pt-6">
                  <a 
                    href={BUSINESS_INFO.whatsapp}
                    className="inline-flex items-center gap-4 bg-green-500 text-white font-bold px-10 py-5 rounded-2xl hover:bg-green-600 transition-all shadow-lg hover:shadow-green-500/20"
                  >
                    <MessageCircle size={28} />
                    Chat en Vivo
                  </a>
                </div>
              </div>
            </div>
            
            <div className="h-[450px] bg-gray-200 rounded-[40px] overflow-hidden border-8 border-white shadow-2xl relative group">
              <img 
                src="https://picsum.photos/seed/map/800/600" 
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
                alt="Mapa de ubicación"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-white/90 backdrop-blur p-6 rounded-3xl shadow-xl border border-white max-w-[200px] text-center">
                  <MapPin className="text-blue-600 mx-auto mb-2" size={32} />
                  <p className="font-bold text-blue-900">¡Aquí estamos!</p>
                  <p className="text-xs text-gray-500">{BUSINESS_INFO.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-blue-900 text-white pt-20 pb-10">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-8">
                <div className="w-10 h-10 bg-yellow-400 rounded-full flex items-center justify-center font-black text-blue-900 text-xl">F</div>
                <span className="text-3xl font-black tracking-tighter">FLOW VOLEY</span>
              </div>
              <p className="text-blue-200 text-lg mb-8 max-w-md">
                Impulsando el talento deportivo en Cusco. Calidad, pasión y resultados en cada entrenamiento y cada producto.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-full bg-blue-800 flex items-center justify-center hover:bg-yellow-400 hover:text-blue-900 transition-all">
                  <Instagram size={24} />
                </a>
                <a href="#" className="w-12 h-12 rounded-full bg-blue-800 flex items-center justify-center hover:bg-yellow-400 hover:text-blue-900 transition-all">
                  <Facebook size={24} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-8">Navegación</h4>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a href={link.href} className="text-blue-300 hover:text-white transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-bold mb-8">Horario Tienda</h4>
              <ul className="space-y-4 text-blue-300">
                <li>Lunes a Viernes: 9am - 8pm</li>
                <li>Sábados: 9am - 6pm</li>
                <li>Domingos: Cerrado</li>
              </ul>
            </div>
          </div>
          <div className="pt-10 border-t border-blue-800 text-center text-blue-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Flow Voley. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>

      {/* --- STICKY CTA MOBILE --- */}
      <div className="fixed bottom-6 right-6 z-[60] md:hidden">
        <a 
          href={BUSINESS_INFO.whatsapp}
          className="bg-green-500 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl animate-pulse"
        >
          <MessageCircle size={32} />
        </a>
      </div>
    </div>
  );
};

export default App;
