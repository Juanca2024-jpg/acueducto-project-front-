[**Frontend v0.1.0**](../../../../README.md)

***

[Frontend](../../../../modules.md) / [components/molecules/SearchBar](../README.md) / SearchBarProps

# Type Alias: SearchBarProps

> **SearchBarProps** = `object`

Defined in: components/molecules/SearchBar.tsx:12

Props para [SearchBar](../functions/default.md).

## Properties

### limit

> **limit**: `number`

Defined in: components/molecules/SearchBar.tsx:17

Límite de resultados a solicitar al backend en la búsqueda.
Suele venir del selector de límite en la página.

***

### minLength?

> `optional` **minLength**: `number`

Defined in: components/molecules/SearchBar.tsx:30

Longitud mínima de caracteres para activar la búsqueda.
Si el término es más corto, el botón se deshabilita (salvo que esté vacío).

#### Default Value

`3`

***

### onEmpty()?

> `optional` **onEmpty**: () => `void`

Defined in: components/molecules/SearchBar.tsx:43

Callback cuando el campo queda vacío: el padre debe recargar el listado base.

#### Returns

`void`

***

### onResults()?

> `optional` **onResults**: (`items`, `palindrome`, `term`) => `void`

Defined in: components/molecules/SearchBar.tsx:38

Callback con los resultados de búsqueda y la bandera de palíndromo.

#### Parameters

##### items

[`GetProducto`](../../../../interfaces/GetProducto.interface/interfaces/GetProducto.md)[]

Productos encontrados.

##### palindrome

`boolean`

`true` si el backend detectó palíndromo (precios ya vienen con 50% aplicado).

##### term

`string`

Término de búsqueda normalizado (trim).

#### Returns

`void`

***

### placeholder?

> `optional` **placeholder**: `string`

Defined in: components/molecules/SearchBar.tsx:23

Placeholder del campo de búsqueda.

#### Default Value

`"Buscar productos…"`
