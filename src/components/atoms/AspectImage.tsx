import React from 'react';
import Image from 'next/image';

/**
 * Props para {@link AspectImage}.
 */
export type AspectImageProps = {
  /**
   * URL absoluta o relativa de la imagen.
   * @remarks
   * Para dominios remotos con `next/image`, recuerda añadirlos en `next.config.js`
   * vía `images.domains` o `images.remotePatterns`.
   */
  src: string;

  /**
   * Texto alternativo accesible.
   */
  alt: string;

  /**
   * Clases utilitarias (Tailwind u otras) aplicadas al contenedor.
   * @defaultValue ''
   */
  className?: string;

  /**
   * Si `true`, marca la imagen como prioritaria para pre-carga.
   * Útil para imágenes above-the-fold.
   * @defaultValue false
   */
  priority?: boolean;

  /**
   * Nodo para dibujar sobre la imagen (badges, overlays, etc.).
   * Se posiciona absolutamente dentro del contenedor.
   */
  overlay?: React.ReactNode;
};

/**
 * Genera un SVG de shimmer (skeleton) para usar como `blurDataURL`.
 * @param w - Ancho del placeholder.
 * @param h - Alto del placeholder.
 * @returns SVG en texto.
 * @internal
 */
const shimmer = (w: number, h: number) => `
  <svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g">
      <stop stop-color="#f3f4f6" offset="20%"/>
      <stop stop-color="#e5e7eb" offset="50%"/>
      <stop stop-color="#f3f4f6" offset="70%"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="#f3f4f6"/>
    <rect id="r" width="${w}" height="${h}" fill="url(#g)"/>
    <animate xlink:href="#r" attributeName="x" from="-${w}" to="${w}" dur="1s" repeatCount="indefinite"/>
  </svg>`.trim();

/**
 * Codifica una cadena en Base64 en entorno SSR/cliente.
 * @param str - Texto a codificar.
 * @returns Cadena Base64.
 * @internal
 */
const toBase64 = (str: string) =>
  typeof window === 'undefined' ? Buffer.from(str).toString('base64') : btoa(str);

/**
 * Componente de imagen con relación de aspecto 1:1, borde redondeado y
 * placeholder **blur** tipo shimmer. Permite dibujar un overlay por encima.
 *
 * @param props - {@link AspectImageProps}
 * @example
 * ```tsx
 * <AspectImage
 *   src="https://picsum.photos/seed/CV-0023-mouse/800/800.jpg"
 *   alt="Mouse CV-0023"
 *   overlay={<span className="absolute left-2 top-2 rounded bg-red-600 px-2 py-0.5 text-white text-xs">-50%</span>}
 *   priority
 * />
 * ```
 * @remarks
 * - Para hosts remotos, configura `next.config.js`:
 *   ```js
 *   module.exports = { images: { domains: ['picsum.photos'] } }
 *   ```
 *   o `remotePatterns`.
 * - El contenedor usa `padding-top: 100%` para forzar aspecto cuadrado.
 */
export default function AspectImage({
  src,
  alt,
  className = '',
  priority = false,
  overlay,
}: AspectImageProps) {
  return (
    <div className={`relative w-full overflow-hidden rounded-2xl bg-gray-100 ${className}`}>
      <div className="pt-[100%]" />
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 768px) 50vw, (max-width: 1200px) 25vw, 300px"
        className="object-cover"
        placeholder="blur"
        blurDataURL={`data:image/svg+xml;base64,${toBase64(shimmer(700,700))}`}
        priority={priority}
      />
      {overlay /* se dibuja por encima de la imagen */}
    </div>
  );
}
