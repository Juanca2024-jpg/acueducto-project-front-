[**Frontend v0.1.0**](../../../../README.md)

***

[Frontend](../../../../modules.md) / [components/molecules/ProductCard](../README.md) / default

# Function: default()

> **default**(`__namedParameters`): `Element`

Defined in: components/molecules/ProductCard.tsx:53

Tarjeta de producto con imagen, marca/sku, título, precio y descripción corta.

## Parameters

### \_\_namedParameters

[`ProductCardProps`](../type-aliases/ProductCardProps.md)

## Returns

`Element`

## Example

```tsx
<ProductCard
  product={p}
  discounted={palindrome}
  priorityImage
  onClick={(prod) => console.log(prod)}
/>
```

## Remarks

- El precio se formatea con [Price](../../../atoms/Price/functions/default.md).
- La imagen usa [AspectImage](../../../atoms/AspectImage/functions/default.md) con placeholder blur.
- Si `discounted` es `true`, se renderiza un badge “-50%” como overlay.
