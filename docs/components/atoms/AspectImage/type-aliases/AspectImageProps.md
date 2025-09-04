[**Frontend v0.1.0**](../../../../README.md)

***

[Frontend](../../../../modules.md) / [components/atoms/AspectImage](../README.md) / AspectImageProps

# Type Alias: AspectImageProps

> **AspectImageProps** = `object`

Defined in: components/atoms/AspectImage.tsx:7

Props para [AspectImage](../functions/default.md).

## Properties

### alt

> **alt**: `string`

Defined in: components/atoms/AspectImage.tsx:19

Texto alternativo accesible.

***

### className?

> `optional` **className**: `string`

Defined in: components/atoms/AspectImage.tsx:25

Clases utilitarias (Tailwind u otras) aplicadas al contenedor.

#### Default Value

```ts
''
```

***

### overlay?

> `optional` **overlay**: `React.ReactNode`

Defined in: components/atoms/AspectImage.tsx:38

Nodo para dibujar sobre la imagen (badges, overlays, etc.).
Se posiciona absolutamente dentro del contenedor.

***

### priority?

> `optional` **priority**: `boolean`

Defined in: components/atoms/AspectImage.tsx:32

Si `true`, marca la imagen como prioritaria para pre-carga.
Útil para imágenes above-the-fold.

#### Default Value

```ts
false
```

***

### src

> **src**: `string`

Defined in: components/atoms/AspectImage.tsx:14

URL absoluta o relativa de la imagen.

#### Remarks

Para dominios remotos con `next/image`, recuerda añadirlos en `next.config.js`
vía `images.domains` o `images.remotePatterns`.
