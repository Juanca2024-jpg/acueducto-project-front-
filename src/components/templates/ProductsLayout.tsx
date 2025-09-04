"use client";

import React from "react";
import ProductGrid from "@/components/organism/ProductGrid";
import LimitSelector from "@/components/molecules/LimitSelector";
import SearchBar from "@/components/molecules/SearchBar";
import { GetProducto } from "@/interfaces/GetProducto.interface";
import { GetProductos } from "@/services/Get/GetProducts";

/**
 * Devuelve un valor con “debounce”.
 *
 * @typeParam T - Tipo del valor.
 * @param value - Valor cambiante.
 * @param delay - Retraso en ms (por defecto 300).
 * @returns Valor estabilizado tras el retraso.
 */
function useDebounced<T>(value: T, delay = 300): T {
  const [v, setV] = React.useState(value);
  React.useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

/**
 * Props del layout de productos.
 */
export type ProductsLayoutProps = {
  /**
   * Límite inicial de productos a solicitar.
   * @defaultValue 20
   */
  initialLimit?: number;
};

/**
 * Layout de catálogo de productos:
 * - Selector de límite
 * - Barra de búsqueda (con palíndromo → badge -50% en la grilla)
 * - Grilla de productos
 *
 * @remarks
 * - Si el input de búsqueda queda vacío, se restaura el listado base.
 * - Se aplica debounce al límite para evitar múltiples peticiones seguidas.
 */
export default function ProductsLayout({ initialLimit = 20 }: ProductsLayoutProps) {
  const [limit, setLimit] = React.useState(initialLimit);
  const debouncedLimit = useDebounced(limit, 300);

  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [items, setItems] = React.useState<GetProducto[]>([]);
  const [palindrome, setPalindrome] = React.useState(false);

  /**
   * Carga el listado base (sin búsqueda) para el límite indicado.
   */
  const fetchBase = React.useCallback(async (lim: number) => {
    setLoading(true);
    setError(null);
    setPalindrome(false); // listado normal, sin badge
    try {
      const safeLimit = Number.isFinite(lim) && lim > 0 ? lim : initialLimit;
      const res = await GetProductos({ limit: safeLimit });
      setItems(res);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar los productos.");
    } finally {
      setLoading(false);
    }
  }, [initialLimit]);

  // carga inicial / recarga al cambiar el límite (con debounce)
  React.useEffect(() => {
    let mounted = true;
    (async () => {
      await fetchBase(debouncedLimit);
      if (!mounted) return;
    })();
    return () => { mounted = false; };
  }, [debouncedLimit, fetchBase]);

  /**
   * Recibe resultados desde la barra de búsqueda.
   * Activa/desactiva el badge -50% si el término fue palíndromo.
   */
  const handleSearchResults = React.useCallback((found: GetProducto[], pal: boolean) => {
    setItems(found);
    setPalindrome(pal);
  }, []);

  /**
   * Cuando el buscador queda vacío → volver al listado base.
   */
  const handleEmptySearch = React.useCallback(() => {
    fetchBase(debouncedLimit);
  }, [debouncedLimit, fetchBase]);

  return (
    <section className="space-y-4">
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <h2 className="text-base font-semibold text-gray-900">Catálogo</h2>
        <div className="flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:items-center">
          {/* Pasamos onResults + onEmpty para controlar ambos flujos */}
          <SearchBar limit={limit} onResults={handleSearchResults} onEmpty={handleEmptySearch} />
          <LimitSelector value={limit} onChange={setLimit} disabled={loading} />
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={`skeleton-${i}`} className="animate-pulse rounded-2xl border border-gray-200 p-4">
              <div className="mb-3 h-40 w-full rounded-2xl bg-gray-200" />
              <div className="mb-2 h-4 w-3/4 rounded bg-gray-200" />
              <div className="mb-1 h-3 w-1/2 rounded bg-gray-200" />
              <div className="h-3 w-2/3 rounded bg-gray-200" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      ) : (
        <ProductGrid products={items} palindrome={palindrome} />
      )}
    </section>
  );
}
