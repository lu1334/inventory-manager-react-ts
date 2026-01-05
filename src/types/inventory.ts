export interface Product {
  id: string; // Usaremos crypto.randomUUID() para IDs únicos
  name: string;
  category: string;
  quantity: number;
  price: number;
}