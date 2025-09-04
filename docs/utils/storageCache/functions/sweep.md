[**Frontend v0.1.0**](../../../README.md)

***

[Frontend](../../../modules.md) / [utils/storageCache](../README.md) / sweep

# Function: sweep()

> **sweep**(`prefix`): `void`

Defined in: utils/storageCache.ts:92

Borra rápidamente todas las entradas cuyo nombre empiece con `prefix`.

## Parameters

### prefix

`string`

Prefijo (por ejemplo, `cache:products:`).

## Returns

`void`

## Remarks

- Se copian las claves primero para no saltarse elementos al borrar.
