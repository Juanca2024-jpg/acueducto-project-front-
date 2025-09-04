/**
 * Envoltorio de caché para `localStorage` con TTL.
 * @template T Tipo del valor almacenado.
 */
export type CacheEnvelope<T> = { v: T; exp: number; ver?: string };

/**
 * Versión del formato de caché. Súbela cuando cambies la estructura.
 */
const VERSION = 'v1';

/**
 * Guarda un valor en `localStorage` con tiempo de vida (TTL).
 *
 * @typeParam T - Tipo del valor a almacenar.
 * @param key - Clave única.
 * @param value - Valor a serializar y guardar.
 * @param ttlMs - Tiempo de vida en milisegundos.
 *
 * @remarks
 * - No hace nada en SSR (cuando `window` no existe).
 * - Si `localStorage` falla (p. ej. sin espacio), simplemente se ignora.
 *
 * @example
 * ```ts
 * setCache('cache:products:list:20', items, 5 * 60_000);
 * ```
 */
export function setCache<T>(key: string, value: T, ttlMs: number): void {
  if (typeof window === 'undefined') return;
  const exp = Date.now() + ttlMs;
  const env: CacheEnvelope<T> = { v: value, exp, ver: VERSION };
  try {
    localStorage.setItem(key, JSON.stringify(env));
  } catch {
    // si falla (p.ej. espacio agotado), no pasa nada
  }
}

/**
 * Obtiene un valor desde `localStorage` respetando TTL y versión de formato.
 *
 * @typeParam T - Tipo del valor esperado.
 * @param key - Clave única.
 * @returns El valor almacenado o `null` si no existe, expiró o no es válido.
 *
 * @remarks
 * - Si la versión no coincide o expiró, se elimina la entrada.
 *
 * @example
 * ```ts
 * const items = getCache<Product[]>('cache:products:list:20');
 * if (items) render(items);
 * ```
 */
export function getCache<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const env = JSON.parse(raw) as CacheEnvelope<T>;
    if (env.ver !== VERSION) { localStorage.removeItem(key); return null; }
    if (Date.now() > env.exp) { localStorage.removeItem(key); return null; }
    return env.v;
  } catch {
    return null;
  }
}

/**
 * Elimina una entrada concreta del caché.
 *
 * @param key - Clave a eliminar.
 */
export function delCache(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.removeItem(key);
  } catch {
    // ignore
  }
}

/**
 * Borra rápidamente todas las entradas cuyo nombre empiece con `prefix`.
 *
 * @param prefix - Prefijo (por ejemplo, `cache:products:`).
 *
 * @remarks
 * - Se copian las claves primero para no saltarse elementos al borrar.
 */
export function sweep(prefix: string): void {
  if (typeof window === 'undefined') return;
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k && k.startsWith(prefix)) keys.push(k);
    }
    for (const k of keys) localStorage.removeItem(k);
  } catch {
    // ignore
  }
}

/**
 * Obtiene del caché o calcula, guarda y devuelve el valor si no existe/expiró.
 *
 * @typeParam T - Tipo del valor.
 * @param key - Clave de caché.
 * @param ttlMs - TTL en ms.
 * @param producer - Función que produce el valor si no está en caché.
 * @returns Valor desde caché o producido.
 *
 * @example
 * ```ts
 * const data = await getOrSetCache('cache:products:list:20', 300_000, () =>
 *   fetch('/api/products?limit=20').then(r => r.json())
 * );
 * ```
 */
export async function getOrSetCache<T>(
  key: string,
  ttlMs: number,
  producer: () => Promise<T>
): Promise<T> {
  const cached = getCache<T>(key);
  if (cached !== null) return cached;
  const value = await producer();
  setCache(key, value, ttlMs);
  return value;
}
