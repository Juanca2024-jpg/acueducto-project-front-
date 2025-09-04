[**Frontend v0.1.0**](../../../../README.md)

***

[Frontend](../../../../modules.md) / [components/molecules/ProductCard](../README.md) / ProductCardProps

# Type Alias: ProductCardProps

> **ProductCardProps** = `object`

Defined in: components/molecules/ProductCard.tsx:9

Props para [ProductCard](../functions/default.md).

## Properties

### discounted?

> `optional` **discounted**: `boolean`

Defined in: components/molecules/ProductCard.tsx:32

Si `true`, muestra un badge “-50%” sobre la imagen.

#### Default Value

```ts
false
```

***

### onClick()?

> `optional` **onClick**: (`p`) => `void`

Defined in: components/molecules/ProductCard.tsx:19

Callback al hacer click (o activar con teclado) sobre la tarjeta.
Recibe el producto como argumento.

#### Parameters

##### p

[`GetProducto`](../../../../interfaces/GetProducto.interface/interfaces/GetProducto.md)

#### Returns

`void`

***

### priorityImage?

> `optional` **priorityImage**: `boolean`

Defined in: components/molecules/ProductCard.tsx:26

Si `true`, marca la imagen como prioritaria para precarga.
Útil para ítems “above the fold”.

#### Default Value

```ts
false
```

***

### product

> **product**: [`GetProducto`](../../../../interfaces/GetProducto.interface/interfaces/GetProducto.md)

Defined in: components/molecules/ProductCard.tsx:13

Producto a representar en la tarjeta.
