[**Frontend v0.1.0**](../../../README.md)

***

[Frontend](../../../modules.md) / [utils/storageCache](../README.md) / getCache

# Function: getCache()

> **getCache**\<`T`\>(`key`): `null` \| `T`

Defined in: utils/storageCache.ts:56

Obtiene un valor desde `localStorage` respetando TTL y versión de formato.

## Type Parameters

### T

`T`

Tipo del valor esperado.

## Parameters

### key

`string`

Clave única.

## Returns

`null` \| `T`

El valor almacenado o `null` si no existe, expiró o no es válido.

## Remarks

- Si la versión no coincide o expiró, se elimina la entrada.

## Example

```ts
const items = getCache<Product[]>('cache:products:list:20');
if (items) render(items);
```
