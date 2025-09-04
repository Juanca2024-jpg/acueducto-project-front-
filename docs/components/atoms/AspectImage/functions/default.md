[**Frontend v0.1.0**](../../../../README.md)

***

[Frontend](../../../../modules.md) / [components/atoms/AspectImage](../README.md) / default

# Function: default()

> **default**(`props`): `Element`

Defined in: components/atoms/AspectImage.tsx:91

Componente de imagen con relación de aspecto 1:1, borde redondeado y
placeholder **blur** tipo shimmer. Permite dibujar un overlay por encima.

## Parameters

### props

[`AspectImageProps`](../type-aliases/AspectImageProps.md)

[AspectImageProps](../type-aliases/AspectImageProps.md)

## Returns

`Element`

## Example

```tsx
<AspectImage
  src="https://picsum.photos/seed/CV-0023-mouse/800/800.jpg"
  alt="Mouse CV-0023"
  overlay={<span className="absolute left-2 top-2 rounded bg-red-600 px-2 py-0.5 text-white text-xs">-50%</span>}
  priority
/>
```

## Remarks

- Para hosts remotos, configura `next.config.js`:
  ```js
  module.exports = { images: { domains: ['picsum.photos'] } }
  ```
  o `remotePatterns`.
- El contenedor usa `padding-top: 100%` para forzar aspecto cuadrado.
