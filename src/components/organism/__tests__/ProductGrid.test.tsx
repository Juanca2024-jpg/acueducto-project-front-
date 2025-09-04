import { render, screen } from '@testing-library/react';
import ProductGrid from '../../organism/ProductGrid';
import type { GetProducto } from '@/interfaces/GetProducto.interface';

const items: GetProducto[] = [
  { id:'1', image:'', sku:'A', title:'T1', description:'', price:'10', nameBrand:'B' },
  { id:'2', image:'', sku:'B', title:'T2', description:'', price:'20', nameBrand:'C' },
];

it('muestra mensaje vacío si no hay productos', () => {
  render(<ProductGrid products={[]} />);
  expect(screen.getByText(/no hay productos/i)).toBeInTheDocument();
});

it('renderiza tarjetas y pasa flag palindrome a los hijos', () => {
  render(<ProductGrid products={items} palindrome />);
  expect(screen.getByText('T1')).toBeInTheDocument();
  expect(screen.getAllByText(/-50%/)).toHaveLength(2);
});
