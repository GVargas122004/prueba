
import React from 'react';
import { Product, VolleyballClass, Testimonial } from './types';
import { ShoppingCart, Trophy, Users, ShieldCheck } from 'lucide-react';

export const BUSINESS_INFO = {
  name: "Flow Voley",
  address: "Av. Cusco s/n, San Sebastián",
  phone: "123456789",
  whatsapp: "https://wa.me/51123456789?text=Hola%20Flow%20Voley!%20Quisiera%20más%20información%20sobre...",
  email: "contacto@flowvoley.com"
};

export const BENEFITS = [
  {
    title: "Calidad Pro",
    description: "Equipamiento seleccionado por profesionales para el máximo rendimiento.",
    icon: <Trophy className="w-10 h-10 text-yellow-400" />
  },
  {
    title: "Comunidad",
    description: "Únete a un equipo que comparte tu pasión por el vóley.",
    icon: <Users className="w-10 h-10 text-yellow-400" />
  },
  {
    title: "Garantía",
    description: "Materiales duraderos y certificados para competencia.",
    icon: <ShieldCheck className="w-10 h-10 text-yellow-400" />
  }
];

export const FEATURED_PRODUCTS: Product[] = [
  {
    id: '1',
    name: "Balón Mikasa V200W",
    description: "El balón oficial de la FIVB para competencia profesional.",
    price: "S/ 380",
    image: "https://picsum.photos/seed/vball1/400/400",
    category: 'ball'
  },
  {
    id: '2',
    name: "Red de Vóley Semi-Pro",
    description: "Red de alta resistencia con cables de acero incluidos.",
    price: "S/ 250",
    image: "https://picsum.photos/seed/vball2/400/400",
    category: 'net'
  },
  {
    id: '3',
    name: "Rodilleras de Impacto",
    description: "Protección máxima con tecnología de gel absorbente.",
    price: "S/ 85",
    image: "https://picsum.photos/seed/vball3/400/400",
    category: 'accessory'
  }
];

export const CLASSES: VolleyballClass[] = [
  {
    id: 'c1',
    level: "Principiantes",
    description: "Fundamentos básicos, saques y postura defensiva.",
    schedule: "Mar y Jue: 4:00 PM - 6:00 PM",
    icon: "🏐"
  },
  {
    id: 'c2',
    level: "Intermedio",
    description: "Estrategias de ataque, bloqueo y rotación avanzada.",
    schedule: "Lun, Mie, Vie: 5:00 PM - 7:00 PM",
    icon: "🔥"
  },
  {
    id: 'c3',
    level: "Avanzado / Pro",
    description: "Entrenamiento de alto rendimiento y tácticas de juego real.",
    schedule: "Sábados: 9:00 AM - 12:00 PM",
    icon: "🏆"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: "Andrea Ruiz",
    role: "Jugadora Amateur",
    content: "Gracias a las clases en Flow Voley he mejorado mi saque exponencialmente. ¡El ambiente es increíble!",
    avatar: "https://i.pravatar.cc/150?u=andrea"
  },
  {
    id: 't2',
    name: "Carlos Mendoza",
    role: "Cliente de Tienda",
    content: "Los balones son 100% originales. El envío fue súper rápido y el pago con Yape facilitó todo.",
    avatar: "https://i.pravatar.cc/150?u=carlos"
  }
];
