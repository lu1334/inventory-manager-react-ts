export interface Product {
  id: string; // Uses crypto.randomUUID() for unique IDs
  name: string;
  category: string;
  quantity: number;
  price: number;
}
