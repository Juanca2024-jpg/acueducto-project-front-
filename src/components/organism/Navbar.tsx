import React from "react";
import SearchBar from "../molecules/SearchBar";
import IconButton from "../atoms/IconButton";
import { BellIcon, ShoppingCartIcon } from "@heroicons/react/24/outline";
import { GetProducto } from "@/interfaces/GetProducto.interface";

type NavbarProps = {
  title?: string;
  limit: number;
  onResults?: (items: GetProducto[], palindrome: boolean, term: string) => void;
  onEmptySearch?: () => void; 
};

export default function Navbar({ title = "Mi Tienda", limit, onResults, onEmptySearch }: NavbarProps) {
  return (
    <header className="w-full border-b border-gray-200 bg-white/80 backdrop-blur z-10 sticky top-0 shadow-sm">
      <nav className="mx-auto grid max-w-7xl grid-cols-3 items-center gap-2 px-4 py-3 md:px-6">
        <div className="flex items-center gap-1">
          <IconButton aria-label="Notificaciones (sin funcionalidad)">
            <BellIcon className="h-6 w-6" />
          </IconButton>
          <IconButton aria-label="Carrito (sin funcionalidad)">
            <ShoppingCartIcon className="h-6 w-6" />
          </IconButton>
        </div>

        <div className="flex items-center justify-center">
          <SearchBar limit={limit} onResults={onResults} onEmpty={onEmptySearch} />
        </div>

        <div className="flex items-center justify-end">
          <span className="select-none text-right text-lg font-semibold tracking-tight text-gray-900">
            {title}
          </span>
        </div>
      </nav>
    </header>
  );
}
