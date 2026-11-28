import React, { createContext, useState, useContext, ReactNode } from 'react';
import {
  Product,
  NewProductInput,
  StockContextData,
  StockStatus,
} from '../@types';

const INITIAL_FAIR_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Feijão Carioca Novo (Safra Local)',
    price: 9.5,
    quantity: 32,
    unit: 'kg',
    minStock: 8, // Status: Em Estoque (Verde)
  },
  {
    id: '2',
    name: 'Mandioca Descascada Fresca',
    price: 6.0,
    quantity: 4,
    unit: 'kg',
    minStock: 5, // Status: Estoque Baixo (Amarelo-Ouro)
  },
  {
    id: '3',
    name: 'Couve Manteiga Orgânica',
    price: 3.5,
    quantity: 22,
    unit: 'maço',
    minStock: 5, // Status: Em Estoque (Verde)
  },
  {
    id: '4',
    name: 'Laranja Pera do Sítio',
    price: 4.8,
    quantity: 45,
    unit: 'kg',
    minStock: 10, // Status: Em Estoque (Verde)
  },
  {
    id: '5',
    name: 'Queijo Minas Artesanal Curado',
    price: 32.0,
    quantity: 0,
    unit: 'un',
    minStock: 3, // Status: Esgotado (Vermelho-Terracota)
  },
  {
    id: '6',
    name: 'Mel Silvestre Puro (500g)',
    price: 24.0,
    quantity: 3,
    unit: 'un',
    minStock: 4, // Status: Estoque Baixo (Amarelo-Ouro)
  },
  {
    id: '7',
    name: 'Ovos Caipiras Vermelhos (Dúzia)',
    price: 14.0,
    quantity: 16,
    unit: 'bandeja',
    minStock: 5, // Status: Em Estoque (Verde)
  },
];

export const EstoqueContext = createContext<StockContextData>({} as StockContextData);

interface EstoqueProviderProps {
  children: ReactNode;
}

export function EstoqueProvider({ children }: EstoqueProviderProps) {
  const [products, setProducts] = useState<Product[]>(INITIAL_FAIR_PRODUCTS);

  function addProduct({ name, price, quantity, unit = 'un' }: NewProductInput) {
    const newProduct: Product = {
      id: String(Date.now()),
      name: name.trim(),
      price,
      quantity,
      unit,
      minStock: 5,
    };

    setProducts((prevProducts) => [newProduct, ...prevProducts]);
  }

  function registerOutput(
    productId: string,
    amount: number
  ): { success: boolean; message: string } {
    if (amount <= 0 || Number.isNaN(amount)) {
      return {
        success: false,
        message: 'Informe uma quantidade válida maior que zero.',
      };
    }

    const targetProduct = products.find((item) => item.id === productId);

    if (!targetProduct) {
      return {
        success: false,
        message: 'Produto não encontrado na banca.',
      };
    }

    if (amount > targetProduct.quantity) {
      return {
        success: false,
        message: `Saldo insuficiente! Disponível: ${targetProduct.quantity} ${targetProduct.unit}.`,
      };
    }

    setProducts((prevProducts) =>
      prevProducts.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - amount }
          : item
      )
    );

    return {
      success: true,
      message: `Baixa de ${amount} ${targetProduct.unit} de "${targetProduct.name}" registrada!`,
    };
  }

  function getProductStatus(quantity: number, minStock = 5): StockStatus {
    if (quantity <= 0) return 'esgotado';
    if (quantity <= minStock) return 'baixo';
    return 'disponivel';
  }

  const totalItemsCount = products.length;
  const lowStockCount = products.filter((p) => p.quantity <= (p.minStock ?? 5)).length;

  return (
    <EstoqueContext.Provider
      value={{
        products,
        addProduct,
        registerOutput,
        getProductStatus,
        totalItemsCount,
        lowStockCount,
      }}
    >
      {children}
    </EstoqueContext.Provider>
  );
}

export function useEstoque(): StockContextData {
  const context = useContext(EstoqueContext);
  if (!context) {
    throw new Error('useEstoque deve ser utilizado dentro de um EstoqueProvider');
  }
  return context;
}