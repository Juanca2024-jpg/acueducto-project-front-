"use client";

import React from "react";
import Navbar from "@/components/organism/Navbar";
import LimitSelector from "@/components/molecules/LimitSelector";
import ProductGrid from "@/components/organism/ProductGrid";
import { GetProducto } from "@/interfaces/GetProducto.interface";
import { getCache, setCache } from "@/utils/storageCache";
import { GetProductos } from "@/services/Get/GetProducts";

/**
 * Tiempo de vida (TTL) del caché local en milisegundos.
 *
 * @remarks
 * Se usa para invalidar listados en `localStorage`.
 * El patrón aplicado es “stale-while-revalidate”: si hay datos en caché se muestran
 * inmediatamente mientras se revalida en segundo plano contra el backend.
 */
const TTL = 5 * 60 * 1000; // 5 minutos

/**
 * Hook para devolver un valor con retraso (debounce).
 *
 * @typeParam T - Tipo del valor que se desea “debotear”.
 * @param value - Valor actual (rápido/cambiante).
 * @param delay - Demora en ms antes de emitir el nuevo valor (por defecto 200ms).
 * @returns Valor estabilizado que sólo cambia después del retraso.
 */
function useDebounced<T>(value: T, delay = 200): T {
  const [v, setV] = React.useState(value);
  React.useEffect(() => {
    const t = setTimeout(() => setV(value), delay);
    return () => clearTimeout(t);
  }, [value, delay]);
  return v;
}

/**
 * Genera la clave de caché para el listado base por límite.
 *
 * @param limit - Límite de productos solicitado al backend.
 * @returns Clave única legible y segmentada por límite, para `localStorage`.
 */
const listKey = (limit: number) => `cache:products:list:${limit}`;

/**
 * Página de catálogo de productos.
 *
 * @remarks
 * - Renderiza un **Navbar** con buscador (que puede activar modo palíndromo),
 *   un **LimitSelector** (para variar la cantidad a solicitar) y un **ProductGrid**.
 * - Implementa caché en `localStorage` con **TTL** (5 min) y revalidación en segundo plano.
 * - Cuando la búsqueda queda vacía, se restaura el listado base con el límite actual.
 */
export default function ProductsPage() {
  /** Límite “controlado” por el usuario. */
  const [limit, setLimit] = React.useState(20);
  /** Límite con debounce para evitar múltiples requests seguidos. */
  const debouncedLimit = useDebounced(limit, 2);

  /** Estado de UI: carga, error y datos actuales del grid. */
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);
  const [items, setItems] = React.useState<GetProducto[]>([]);
  const [palindrome, setPalindrome] = React.useState(false);

  /**
   * Carga el listado base (no-búsqueda) usando cache local si existe y revalidando contra el backend.
   *
   * @param lim - Límite efectivo para la consulta.
   * @returns Promesa que resuelve cuando UI fue actualizada (cache y/o red).
   *
   * @example
   * ```ts
   * await fetchBase(20); // intenta cache "cache:products:list:20" y revalida
   * ```
   */
  const fetchBase = React.useCallback(async (lim: number): Promise<void> => {
    setError(null);
    setPalindrome(false); // listado normal: sin badge -50%

    // 1) Intentar mostrar cache de inmediato
    const key = listKey(lim);
    const cached = getCache<GetProducto[]>(key);
    if (cached) {
      setItems(cached);
      setLoading(false); // ya hay algo para renderizar
    } else {
      setLoading(true);
    }

    // 2) Revalidar desde backend
    try {
      const fresh = await GetProductos({ limit: lim });
      setItems(fresh);
      setCache(key, fresh, TTL);
    } catch (e) {
      // Si no hay cache previo y la red falla → mostramos error
      // Si sí había cache, nos quedamos con cache silenciosamente
      // para no degradar UX.
      // eslint-disable-next-line no-console
      console.error(e);
      if (!cached) setError("No se pudieron cargar los productos.");
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Efecto: recarga el listado base cada vez que cambia el límite (con debounce).
   */
  React.useEffect(() => {
    fetchBase(debouncedLimit);
  }, [debouncedLimit, fetchBase]);

  /**
   * Handler invocado por el Navbar cuando hay resultados de búsqueda.
   *
   * @param found - Productos encontrados por el backend.
   * @param pal - Bandera de “palíndromo”; si es `true` el backend ya envía precios con 50% aplicado.
   *
   * @remarks
   * Aquí podrías cachear búsquedas también con una clave por término y límite si lo deseas.
   */
  const handleSearchResults = React.useCallback(
    (found: GetProducto[], pal: boolean): void => {
      setItems(found);
      setPalindrome(pal);
      // Opcional: cachear también búsquedas
      // const key = `cache:products:search:${debouncedLimit}:${term.trim().toLowerCase()}`;
      // setCache(key, { items: found, palindrome: pal }, TTL);
    },
    [/* debouncedLimit */]
  );

  /**
   * Handler invocado por el Navbar cuando el input de búsqueda queda vacío.
   *
   * @remarks
   * Se restaura el listado base con el límite actual (incluye uso de caché + revalidación).
   */
  const handleEmptySearch = React.useCallback((): void => {
    fetchBase(debouncedLimit);
  }, [debouncedLimit, fetchBase]);

  return (
    <main>
      <Navbar
        title="Productos"
        limit={limit}
        onResults={handleSearchResults}
        onEmptySearch={handleEmptySearch}
      />

      <div className="mx-auto max-w-7xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">Catálogo</h2>
          <LimitSelector value={limit} onChange={setLimit} disabled={loading} />
        </div>

        {loading ? (
          // Skeleton: mantiene layout estable mientras carga/redibuja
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
          <ProductGrid
            products={items}
            palindrome={palindrome}
          />
        )}
      </div>
    </main>
  );
}
