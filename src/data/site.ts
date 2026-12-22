export type ProductCategory = 'all' | 'clasicas' | 'colores' | 'especiales';

export interface NavLink {
  href: string;
  label: string;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  description: string;
  image: string;
  alt: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  alt: string;
}

export interface VideoReel {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  src: string;
}

export interface Differentiator {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export const BRAND = {
  name: 'Paralelas Patagonia SW',
  subtitle: 'Street Workout & Calistenia',
  instagramHandle: '@paralelas.patagonia.sw',
  instagramUrl: 'https://www.instagram.com/paralelas.patagonia.sw/',
  logo: '/images/logo.jpg',
  logoAlt: 'Logo Paralelas Patagonia SW',
} as const;

export function buildWhatsAppUrl(message: string): string {
  const rawPhone = (import.meta.env.VITE_WHATSAPP_PHONE || '').replace(/\D/g, '');
  const base = rawPhone ? `https://wa.me/${rawPhone}` : 'https://wa.me/';
  return `${base}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS: NavLink[] = [
  { href: '#sobre-nosotros', label: 'Sobre nosotros' },
  { href: '#productos', label: 'Productos' },
  { href: '#galeria', label: 'Galería' },
  { href: '#diferenciales', label: 'Diferenciales' },
  { href: '#contacto', label: 'Contacto' },
];

export const ABOUT_HIGHLIGHTS = [
  {
    title: 'Indoor & Outdoor',
    description: 'Estables en piso, pasto, arena o cemento.',
  },
  {
    title: 'Terminación a pedido',
    description: 'Madera natural, colores plenos o arte custom.',
  },
] as const;

export const PRODUCT_CATEGORIES: { id: ProductCategory; label: string; shortLabel: string }[] = [
  { id: 'all', label: 'Todas', shortLabel: 'Todas' },
  { id: 'clasicas', label: 'Clásicas', shortLabel: 'Clásicas' },
  { id: 'colores', label: 'Colores a elección', shortLabel: 'Colores' },
  { id: 'especiales', label: 'Ediciones especiales', shortLabel: 'Especiales' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'madera-natural',
    name: 'Paralelas Madera Natural',
    category: 'clasicas',
    categoryLabel: 'Clásicas',
    description:
      'Base triangular de madera vista con logo calado, barral redondo ergonómico y topes de goma antideslizante.',
    image: '/images/producto-madera-natural.webp',
    alt: 'Paralelas Clásicas de Madera Natural',
  },
  {
    id: 'bicolor',
    name: 'Paralelas Bicolor Blanco / Negro',
    category: 'clasicas',
    categoryLabel: 'Clásicas',
    description:
      'Laterales en negro o blanco con barral de madera lustrada a la vista y apoyo firme para piso o exterior.',
    image: '/images/producto-bicolor.jpg',
    alt: 'Paralelas Bicolor Negro y Madera',
  },
  {
    id: 'color-pleno',
    name: 'Paralelas Color Pleno',
    category: 'colores',
    categoryLabel: 'Colores a elección',
    description:
      'Elegí tu color favorito —naranja, rojo, violeta o rosa— con acabado protector y base antideslizante.',
    image: '/images/producto-color-pleno.jpg',
    alt: 'Paralelas Personalizadas Rojo Intenso',
  },
  {
    id: 'portatiles-custom',
    name: 'Paralelas Portátiles Custom',
    category: 'colores',
    categoryLabel: 'Colores a elección',
    description:
      'Diseño compacto para llevar fácilmente en la mochila, combinando color personalizado y barral natural.',
    image: '/images/producto-portatiles.jpg',
    alt: 'Paralelas Violetas portátiles',
  },
  {
    id: 'edicion-especial',
    name: 'Edición Especial Ilustrada',
    category: 'especiales',
    categoryLabel: 'Ediciones especiales',
    description:
      'Piezas únicas pintadas a pedido —como la edición Bandera Argentina o ilustraciones personalizadas.',
    image: '/images/producto-edicion-especial.jpg',
    alt: 'Paralelas Edición Especial Bandera Argentina',
  },
  {
    id: 'barras-entrenamiento',
    name: 'Barras de Entrenamiento',
    category: 'especiales',
    categoryLabel: 'Entrenamiento',
    description:
      'Formato extendido de madera para progresiones de handstand, fondos y rutinas de fuerza en box o gimnasio.',
    image: '/images/producto-barras-entrenamiento.jpg',
    alt: 'Barras y paralelas de entrenamiento en gimnasio',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'playa',
    image: '/images/galeria-playa.jpg',
    alt: 'Paralelas naranjas y personalizadas en la playa',
  },
  {
    id: 'arena',
    image: '/images/galeria-arena.jpg',
    alt: 'Paralelas de madera sobre arena',
  },
  {
    id: 'taller-rosas',
    image: '/images/galeria-taller-rosas.jpg',
    alt: 'Paralelas rosas con logo calado en taller',
  },
  {
    id: 'ilustracion-negra',
    image: '/images/galeria-ilustracion-negra.jpg',
    alt: 'Paralelas negras con detalles en naranja e ilustración',
  },
];

export const VIDEO_REELS: VideoReel[] = [
  {
    id: 'reel-rio',
    title: 'Al aire libre',
    subtitle: 'Paralelas personalizadas junto al río',
    duration: '0:20',
    src: '/videos/reel-4.mp4',
  },
  {
    id: 'reel-handstand',
    title: 'Control y handstand',
    subtitle: 'Vertical firme sobre paralelas de madera',
    duration: '0:17',
    src: '/videos/reel-2.mp4',
  },
  {
    id: 'reel-barras',
    title: 'Barras en el box',
    subtitle: 'Formato extendido para rutinas de fuerza',
    duration: '0:14',
    src: '/videos/reel-1.mp4',
  },
  {
    id: 'reel-mochila',
    title: 'Listas para llevar',
    subtitle: 'Portátiles de la mochila al entrenamiento',
    duration: '0:51',
    src: '/videos/reel-3.mp4',
  },
];

export const DIFFERENTIATORS: Differentiator[] = [
  {
    id: 'agarre',
    icon: 'carpenter',
    title: 'Madera y agarre firme',
    description: 'Barrales redondos cómodos para muñecas y manos en series largas.',
  },
  {
    id: 'antideslizante',
    icon: 'verified',
    title: 'Base antideslizante',
    description: 'Apoyos con goma inferior para evitar desplazamientos al entrenar.',
  },
  {
    id: 'arte',
    icon: 'palette',
    title: 'Color y arte a pedido',
    description: 'Desde madera natural hasta colores plenos o diseños personalizados.',
  },
  {
    id: 'portabilidad',
    icon: 'backpack',
    title: 'Fáciles de transportar',
    description: 'Formato práctico para llevar en la mochila al parque, la playa o el gym.',
  },
];
