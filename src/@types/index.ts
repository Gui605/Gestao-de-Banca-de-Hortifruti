//projeto final/src/@types/index.ts
export type ProductUnit = 'kg' | 'un' | 'maço' | 'cx' | 'bandeja';

export type StockStatus = 'disponivel' | 'baixo' | 'esgotado';

export interface Product {
  id: string;
  name: string;
  price: number;
  quantity: number;
  unit: ProductUnit;
  minStock?: number; // Limite mínimo para disparar alerta visual de estoque baixo
}

export interface NewProductInput {
  name: string;
  price: number;
  quantity: number;
  unit?: ProductUnit;
}

export interface StockContextData {
  products: Product[];
  addProduct: (data: NewProductInput) => void;
  registerOutput: (productId: string, amount: number) => { success: boolean; message: string };
  getProductStatus: (quantity: number, minStock?: number) => StockStatus;
  totalItemsCount: number;
  lowStockCount: number;
}