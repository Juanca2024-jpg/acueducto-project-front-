import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SearchBar from '../../molecules/SearchBar';
import { vi } from 'vitest';

vi.mock('@/services/Get/SearchProduct', () => ({
  SearchProductos: vi.fn().mockResolvedValue({
    items: [{ idProduct: '1', image:'', sku:'S', title:'A', description:'', price:'10', nameBrand:'B' }],
    palindrome: true,
  }),
}));

it('deshabilita botón si < minLength y llama onEmpty cuando queda vacío', async () => {
  const onEmpty = vi.fn();
  render(<SearchBar limit={10} onEmpty={onEmpty} />);
  const input = screen.getByLabelText('Buscar');
  const btn = screen.getByRole('button', { name: /buscar/i });

  await userEvent.type(input, 'ab'); // < 3
  expect(btn).toBeDisabled();

  // limpiar => onEmpty
  await userEvent.clear(input);
  expect(onEmpty).toHaveBeenCalled();
});

it('llama SearchProductos y entrega resultados por onResults', async () => {
  const onResults = vi.fn();
  render(<SearchBar limit={10} onResults={onResults} />);
  const input = screen.getByLabelText('Buscar');
  const btn = screen.getByRole('button', { name: /buscar/i });

  await userEvent.type(input, 'radar'); // >= 3
  expect(btn).toBeEnabled();

  await userEvent.click(btn);
  expect(onResults).toHaveBeenCalled();
  expect(onResults.mock.calls[0][1]).toBe(true); // palindrome
});
