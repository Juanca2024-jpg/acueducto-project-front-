import '@testing-library/jest-dom';

import { vi } from 'vitest';
import React from 'react';

// Mock de next/image para tests (renderiza <img />)
vi.mock('next/image', () => ({
  __esModule: true,
  default: (props: any) => {
    // Soporta "fill" renderizando como <img>
    const { src, alt, ...rest } = props;
    return React.createElement('img', { src, alt, ...rest });
  },
}));

// Si usas next/navigation o router, puedes mockear aquí si hace falta
