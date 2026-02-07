
export interface Product {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'ball' | 'net' | 'accessory';
}

export interface VolleyballClass {
  id: string;
  level: string;
  description: string;
  schedule: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
