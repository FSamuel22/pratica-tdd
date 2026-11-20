import { describe, expect, it } from 'vitest';
import { calcularFrete } from '../src/frete';

describe('Cálculo de frete', () => {
  it.each([
    [50, 20],
    [99.99, 20],
    [100, 10],
    [199.99, 10],
    [200, 0]
  ])('calcula o frete para uma compra de R$ %s', (compra, esperado) => {
    expect(calcularFrete(compra)).toBe(esperado);
  });

  it('não aceita valores negativos', () => {
    expect(() => calcularFrete(-1)).toThrowError('O valor da compra não pode ser negativo');
  });
});
