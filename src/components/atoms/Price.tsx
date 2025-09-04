import React from 'react';

/**
 * Props para {@link Price}.
 */
export type PriceProps = {
  /**
   * Valor numérico a formatear.
   * Acepta `string` o `number`. Si no es finito, se formatea como `0`.
   */
  value: string | number;

  /**
   * Código ISO de moneda (p. ej. `USD`, `COP`, `EUR`).
   * @defaultValue 'COP'
   */
  currency?: string;

  /**
   * Locale BCP 47 para el formateo (p. ej. `es-CO`, `en-US`).
   * @defaultValue 'es-CO'
   * @remarks
   * Usar un locale fijo ayuda a evitar *hydration mismatches* entre SSR/cliente.
   */
  locale?: string;

  /**
   * Clases utilitarias adicionales (Tailwind u otras).
   * @defaultValue ''
   */
  className?: string;

  /**
   * Número mínimo de decimales a mostrar.
   * @defaultValue 0 (depende de la moneda, pero aquí puedes forzarlo)
   */
  minFractionDigits?: number;

  /**
   * Número máximo de decimales a mostrar.
   * @defaultValue 2
   */
  maxFractionDigits?: number;
};

/**
 * Muestra un valor monetario formateado con `Intl.NumberFormat`.
 *
 * @example
 * ```tsx
 * <Price value={25389.235} currency="COP" locale="es-CO" />
 *  → "$ 25.389,24" (redondeado con máximo 2 decimales)
 * ```
 *
 * @remarks
 * - Para evitar diferencias SSR/cliente, usa siempre `locale` fijo (p. ej. `es-CO`)
 *   y, si lo deseas, controla los decimales con `minFractionDigits`/`maxFractionDigits`.
 */
export default function Price({
  value,
  currency = 'COP',
  locale = 'es-CO',
  className = '',
  minFractionDigits,
  maxFractionDigits = 2,
}: PriceProps) {
  const num = typeof value === 'string' ? Number(value) : value;
  const safe = Number.isFinite(num) ? num : 0;

  const formatter = React.useMemo(() => {
    const opts: Intl.NumberFormatOptions = {
      style: 'currency',
      currency,
      maximumFractionDigits: maxFractionDigits,
    };
    if (typeof minFractionDigits === 'number') {
      opts.minimumFractionDigits = minFractionDigits;
    }
    return new Intl.NumberFormat(locale, opts);
  }, [currency, locale, minFractionDigits, maxFractionDigits]);

  const text = formatter.format(safe);

  return <span className={`font-semibold ${className}`}>{text}</span>;
}
