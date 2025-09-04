import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from '../../molecules/ProductCard';
import type { GetProducto } from '@/interfaces/GetProducto.interface';
import { vi } from 'vitest';

const base: GetProducto = {
  id: 'p1',
  image: 'https://example.com/p.jpg',
  sku: 'SKU-1',
  title: 'Zapatillas',
  description: 'Cómodas',
  price: '123.45',
  nameBrand: 'Marca',
};

it('renderiza título, marca/sku, precio y descripción', () => {
  render(<ProductCard product={base} />);
  expect(screen.getByText('Zapatillas')).toBeInTheDocument();
  expect(screen.getByText(/Marca · SKU-1/)).toBeInTheDocument();
  expect(screen.getByText(/123/)).toBeInTheDocument(); // precio formateado, match parcial
  expect(screen.getByText('Cómodas')).toBeInTheDocument();
});

it('muestra badge -50% cuando discounted=true', () => {
  render(<ProductCard product={base} discounted />);
  expect(screen.getByText(/-50%/)).toBeInTheDocument();
});

it('dispara onClick con mouse y teclado', () => {
  const onClick = vi.fn();
  render(<ProductCard product={base} onClick={onClick} />);
  const card = screen.getByRole('button', { name: /ver detalles/i });
  fireEvent.click(card);
  expect(onClick).toHaveBeenCalledWith(base);

  fireEvent.keyDown(card, { key: 'Enter' });
  expect(onClick).toHaveBeenCalledTimes(2);
});
