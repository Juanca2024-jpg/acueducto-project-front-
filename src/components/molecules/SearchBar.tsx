"use client";

import React, { useState } from "react";
import TextInput from "../atoms/TextInput";
import Button from "../atoms/Button";
import { SearchProductos } from "@/services/Get/SearchProduct";
import { GetProducto } from "@/interfaces/GetProducto.interface";

/**
 * Props para {@link SearchBar}.
 */
export type SearchBarProps = {
  /**
   * Límite de resultados a solicitar al backend en la búsqueda.
   * Suele venir del selector de límite en la página.
   */
  limit: number;

  /**
   * Placeholder del campo de búsqueda.
   * @defaultValue `"Buscar productos…"`
   */
  placeholder?: string;

  /**
   * Longitud mínima de caracteres para activar la búsqueda.
   * Si el término es más corto, el botón se deshabilita (salvo que esté vacío).
   * @defaultValue `3`
   */
  minLength?: number;

  /**
   * Callback con los resultados de búsqueda y la bandera de palíndromo.
   * @param items - Productos encontrados.
   * @param palindrome - `true` si el backend detectó palíndromo (precios ya vienen con 50% aplicado).
   * @param term - Término de búsqueda normalizado (trim).
   */
  onResults?: (items: GetProducto[], palindrome: boolean, term: string) => void;

  /**
   * Callback cuando el campo queda vacío: el padre debe recargar el listado base.
   */
  onEmpty?: () => void;
};

/**
 * Barra de búsqueda de productos.
 *
 * - Si el término está vacío, dispara `onEmpty()` para que el padre restaure el listado base.
 * - Si el término tiene menos de `minLength` caracteres, no ejecuta búsqueda.
 * - Si el término cumple la longitud, llama al servicio `SearchProductos` y
 *   entrega los resultados mediante `onResults`.
 *
 * @example
 * ```tsx
 * <SearchBar
 *   limit={20}
 *   onResults={(items, palindrome) => { setItems(items); setPalindrome(palindrome); }}
 *   onEmpty={() => fetchBase(limit)}
 * />
 * ```
 */
export default function SearchBar({
  limit,
  onResults,
  onEmpty,
  placeholder = "Buscar productos…",
  minLength = 3,
}: SearchBarProps) {
  const [term, setTerm] = useState("");

  /**
   * Maneja el submit del formulario:
   * - Si el término está vacío → `onEmpty()`.
   * - Si es demasiado corto → ignora.
   * - En caso contrario → solicita al backend y devuelve resultados por `onResults`.
   */
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const trimmed = term.trim();

    if (trimmed.length === 0) {
      onEmpty?.();
      return;
    }

    if (trimmed.length < minLength) return;

    const { items, palindrome } = await SearchProductos({ limit, search: trimmed });
    onResults?.(items, palindrome, trimmed);
  }

  /**
   * Maneja cambios del input:
   * - Actualiza estado local.
   * - Si se limpia el campo, solicita al padre restaurar el listado base con `onEmpty()`.
   */
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const value = e.target.value;
    setTerm(value);

    if (value.trim().length === 0) {
      onEmpty?.();
    }
  }

  const tooShort = term.trim().length > 0 && term.trim().length < minLength;

  return (
    <form onSubmit={handleSubmit} className="flex w-full max-w-xl flex-col items-stretch">
      <div className="flex w-full items-center gap-2">
        <TextInput
          value={term}
          onChange={handleChange}
          placeholder={placeholder}
          aria-label="Buscar"
        />
        <Button
          type="submit"
          // Se permite enviar si está vacío (para que dispare onEmpty),
          // o si cumple minLength. Si es corto y no vacío, se deshabilita.
          disabled={term.trim().length < minLength && term.trim().length !== 0}
        >
          Buscar
        </Button>
      </div>

      <p className={`mt-1 text-xs ${tooShort ? "text-red-600" : "text-gray-500"}`}>
        Mínimo {minLength} letras
      </p>
    </form>
  );
}
