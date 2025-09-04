[**Frontend v0.1.0**](../../../../README.md)

***

[Frontend](../../../../modules.md) / [components/atoms/Price](../README.md) / default

# Function: default()

> **default**(`__namedParameters`): `Element`

Defined in: components/atoms/Price.tsx:59

Muestra un valor monetario formateado con `Intl.NumberFormat`.

## Parameters

### \_\_namedParameters

[`PriceProps`](../type-aliases/PriceProps.md)

## Returns

`Element`

## Example

```tsx
<Price value={25389.235} currency="COP" locale="es-CO" />
 → "$ 25.389,24" (redondeado con máximo 2 decimales)
```

## Remarks

- Para evitar diferencias SSR/cliente, usa siempre `locale` fijo (p. ej. `es-CO`)
  y, si lo deseas, controla los decimales con `minFractionDigits`/`maxFractionDigits`.
