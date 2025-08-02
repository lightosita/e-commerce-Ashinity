export interface Shop {
  id: number;
  text: string;
  slug: string;
  description: string;
  price: string;
  inStock: boolean;
}

export interface Cloth {
  id: number;
  text: string;
  description: string;
  inStock: boolean;
  price: string;
}

export interface Person {
  name: string;
  phone: string;
}
