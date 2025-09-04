/**
 * Modelo de producto devuelto por el backend.
 * 
 * @remarks
 * - `id` es la clave primaria (usada como `key` en listas).
 * - `price` suele venir como string (Decimal serializado). Tu componente <Price />
 *   soporta `string | number`.
 */
export interface GetProducto {
  /** ID único del producto. */
  id: string;
  /** URL de la imagen (permitir dominio en next.config). */
  image: string;
  /** SKU del producto. */
  sku: string;
  /** Título o nombre comercial. */
  title: string;
  /** Descripción corta. */
  description: string;
  /** Precio (string Decimal o number). */
  price: string | number;
  /** Marca. */
  nameBrand: string;
}
