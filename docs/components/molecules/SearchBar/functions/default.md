[**Frontend v0.1.0**](../../../../README.md)

***

[Frontend](../../../../modules.md) / [components/molecules/SearchBar](../README.md) / default

# Function: default()

> **default**(`__namedParameters`): `Element`

Defined in: components/molecules/SearchBar.tsx:63

Barra de búsqueda de productos.

- Si el término está vacío, dispara `onEmpty()` para que el padre restaure el listado base.
- Si el término tiene menos de `minLength` caracteres, no ejecuta búsqueda.
- Si el término cumple la longitud, llama al servicio `SearchProductos` y
  entrega los resultados mediante `onResults`.

## Parameters

### \_\_namedParameters

[`SearchBarProps`](../type-aliases/SearchBarProps.md)

## Returns

`Element`

## Example

```tsx
<SearchBar
  limit={20}
  onResults={(items, palindrome) => { setItems(items); setPalindrome(palindrome); }}
  onEmpty={() => fetchBase(limit)}
/>
```
