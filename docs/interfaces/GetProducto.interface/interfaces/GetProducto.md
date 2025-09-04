[**Frontend v0.1.0**](../../../README.md)

***

[Frontend](../../../modules.md) / [interfaces/GetProducto.interface](../README.md) / GetProducto

# Interface: GetProducto

Defined in: interfaces/GetProducto.interface.ts:9

Modelo de producto devuelto por el backend.

## Remarks

- `id` es la clave primaria (usada como `key` en listas).
- `price` suele venir como string (Decimal serializado). Tu componente <Price />
  soporta `string | number`.

## Properties

### description

> **description**: `string`

Defined in: interfaces/GetProducto.interface.ts:19

Descripción corta.

***

### id

> **id**: `string`

Defined in: interfaces/GetProducto.interface.ts:11

ID único del producto.

***

### image

> **image**: `string`

Defined in: interfaces/GetProducto.interface.ts:13

URL de la imagen (permitir dominio en next.config).

***

### nameBrand

> **nameBrand**: `string`

Defined in: interfaces/GetProducto.interface.ts:23

Marca.

***

### price

> **price**: `string` \| `number`

Defined in: interfaces/GetProducto.interface.ts:21

Precio (string Decimal o number).

***

### sku

> **sku**: `string`

Defined in: interfaces/GetProducto.interface.ts:15

SKU del producto.

***

### title

> **title**: `string`

Defined in: interfaces/GetProducto.interface.ts:17

Título o nombre comercial.
