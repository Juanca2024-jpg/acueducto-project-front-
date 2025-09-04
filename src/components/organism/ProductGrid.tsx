import React from 'react';
import ProductCard from '../molecules/ProductCard';
import { GetProducto } from '@/interfaces/GetProducto.interface';

export type ProductGridProps = {
  products: GetProducto[];
  onItemClick?: (p: GetProducto) => void;
  palindrome?: boolean; // 👈 ahora está tipado
};

export default function ProductGrid({
  products,
  onItemClick,
  palindrome = false,
}: ProductGridProps) {
  if (!products?.length) {
    return (
      <div className="rounded-2xl border border-dashed border-gray-300 p-8 text-center text-gray-500">
        No hay productos para mostrar.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {products.map((p, i) => (
        <ProductCard
          key={p.id}         
          product={p}               
          onClick={onItemClick}
          priorityImage={i < 4}
          discounted={palindrome}   // 👈 badge –50% cuando es palíndromo
        />
      ))}
    </div>
  );
}
