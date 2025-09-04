[**Frontend v0.1.0**](../../../README.md)

***

[Frontend](../../../modules.md) / [utils/storageCache](../README.md) / setCache

# Function: setCache()

> **setCache**\<`T`\>(`key`, `value`, `ttlMs`): `void`

Defined in: utils/storageCache.ts:29

Guarda un valor en `localStorage` con tiempo de vida (TTL).

## Type Parameters

### T

`T`

Tipo del valor a almacenar.

## Parameters

### key

`string`

Clave única.

### value

`T`

Valor a serializar y guardar.

### ttlMs

`number`

Tiempo de vida en milisegundos.

## Returns

`void`

## Remarks

- No hace nada en SSR (cuando `window` no existe).
- Si `localStorage` falla (p. ej. sin espacio), simplemente se ignora.

## Example

```ts
setCache('cache:products:list:20', items, 5 * 60_000);
```
