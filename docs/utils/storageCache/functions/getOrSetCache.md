[**Frontend v0.1.0**](../../../README.md)

***

[Frontend](../../../modules.md) / [utils/storageCache](../README.md) / getOrSetCache

# Function: getOrSetCache()

> **getOrSetCache**\<`T`\>(`key`, `ttlMs`, `producer`): [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`T`\>

Defined in: utils/storageCache.ts:122

Obtiene del caché o calcula, guarda y devuelve el valor si no existe/expiró.

## Type Parameters

### T

`T`

Tipo del valor.

## Parameters

### key

`string`

Clave de caché.

### ttlMs

`number`

TTL en ms.

### producer

() => [`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`T`\>

Función que produce el valor si no está en caché.

## Returns

[`Promise`](https://developer.mozilla.org/docs/Web/JavaScript/Reference/Global_Objects/Promise)\<`T`\>

Valor desde caché o producido.

## Example

```ts
const data = await getOrSetCache('cache:products:list:20', 300_000, () =>
  fetch('/api/products?limit=20').then(r => r.json())
);
```
