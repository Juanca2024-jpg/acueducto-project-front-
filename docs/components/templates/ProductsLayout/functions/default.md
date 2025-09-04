[**Frontend v0.1.0**](../../../../README.md)

***

[Frontend](../../../../modules.md) / [components/templates/ProductsLayout](../README.md) / default

# Function: default()

> **default**(`__namedParameters`): `Element`

Defined in: components/templates/ProductsLayout.tsx:48

Layout de catálogo de productos:
- Selector de límite
- Barra de búsqueda (con palíndromo → badge -50% en la grilla)
- Grilla de productos

## Parameters

### \_\_namedParameters

[`ProductsLayoutProps`](../type-aliases/ProductsLayoutProps.md)

## Returns

`Element`

## Remarks

- Si el input de búsqueda queda vacío, se restaura el listado base.
- Se aplica debounce al límite para evitar múltiples peticiones seguidas.
