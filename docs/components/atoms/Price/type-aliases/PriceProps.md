[**Frontend v0.1.0**](../../../../README.md)

***

[Frontend](../../../../modules.md) / [components/atoms/Price](../README.md) / PriceProps

# Type Alias: PriceProps

> **PriceProps** = `object`

Defined in: components/atoms/Price.tsx:6

Props para [Price](../functions/default.md).

## Properties

### className?

> `optional` **className**: `string`

Defined in: components/atoms/Price.tsx:31

Clases utilitarias adicionales (Tailwind u otras).

#### Default Value

```ts
''
```

***

### currency?

> `optional` **currency**: `string`

Defined in: components/atoms/Price.tsx:17

Código ISO de moneda (p. ej. `USD`, `COP`, `EUR`).

#### Default Value

```ts
'COP'
```

***

### locale?

> `optional` **locale**: `string`

Defined in: components/atoms/Price.tsx:25

Locale BCP 47 para el formateo (p. ej. `es-CO`, `en-US`).

#### Default Value

```ts
'es-CO'
```

#### Remarks

Usar un locale fijo ayuda a evitar *hydration mismatches* entre SSR/cliente.

***

### maxFractionDigits?

> `optional` **maxFractionDigits**: `number`

Defined in: components/atoms/Price.tsx:43

Número máximo de decimales a mostrar.

#### Default Value

```ts
2
```

***

### minFractionDigits?

> `optional` **minFractionDigits**: `number`

Defined in: components/atoms/Price.tsx:37

Número mínimo de decimales a mostrar.

#### Default Value

```ts
0 (depende de la moneda, pero aquí puedes forzarlo)
```

***

### value

> **value**: `string` \| `number`

Defined in: components/atoms/Price.tsx:11

Valor numérico a formatear.
Acepta `string` o `number`. Si no es finito, se formatea como `0`.
