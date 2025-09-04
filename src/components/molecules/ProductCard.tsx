import React from 'react';
import AspectImage from '../atoms/AspectImage';
import Price from '../atoms/Price';
import { GetProducto } from '@/interfaces/GetProducto.interface';

/**
 * Props para {@link ProductCard}.
 */
export type ProductCardProps = {
  /**
   * Producto a representar en la tarjeta.
   */
  product: GetProducto;

  /**
   * Callback al hacer click (o activar con teclado) sobre la tarjeta.
   * Recibe el producto como argumento.
   */
  onClick?: (p: GetProducto) => void;

  /**
   * Si `true`, marca la imagen como prioritaria para precarga.
   * Útil para ítems “above the fold”.
   * @defaultValue false
   */
  priorityImage?: boolean;

  /**
   * Si `true`, muestra un badge “-50%” sobre la imagen.
   * @defaultValue false
   */
  discounted?: boolean;
};

/**
 * Tarjeta de producto con imagen, marca/sku, título, precio y descripción corta.
 *
 * @example
 * ```tsx
 * <ProductCard
 *   product={p}
 *   discounted={palindrome}
 *   priorityImage
 *   onClick={(prod) => console.log(prod)}
 * />
 * ```
 *
 * @remarks
 * - El precio se formatea con {@link Price}.
 * - La imagen usa {@link AspectImage} con placeholder blur.
 * - Si `discounted` es `true`, se renderiza un badge “-50%” como overlay.
 */
export default function ProductCard({
  product,
  onClick,
  priorityImage = false,
  discounted = false
}: ProductCardProps) {
  const badge = discounted ? (
    <span
      className="absolute left-2 top-2 rounded-full bg-red-600/90 px-2 py-0.5 text-xs font-bold text-white shadow"
      aria-label="Producto con 50% de descuento"
      title="50% de descuento"
    >
      -50%
    </span>
  ) : null;

  // permitir activar con teclado (Enter/Espacio)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!onClick) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(product);
    }
  };

  return (
    <article
      className="group rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition hover:shadow"
      role="button"
      tabIndex={0}
      aria-label={`Ver detalles de ${product.title}`}
      onClick={() => onClick?.(product)}
      onKeyDown={handleKeyDown}
    >
      <AspectImage
        src={product.image}
        alt={product.title}
        priority={priorityImage}
        overlay={badge}
      />

      <div className="mt-3 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-semibold text-gray-900">{product.title}</h3>
          <p className="truncate text-xs text-gray-500">
            {product.nameBrand} · {product.sku}
          </p>
        </div>
        <Price value={product.price} className="shrink-0" />
      </div>

      <p className="mt-2 line-clamp-2 text-sm text-gray-600">{product.description}</p>
    </article>
  );
}
