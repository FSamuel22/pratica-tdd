import { describe, expect, it } from 'vitest';
import { calcularValorComDesconto } from '../src/descontos';

describe('Sistema de descontos', () => {
  it.each([
    [50, 50],
    [100, 90],
    [150, 135],
    [200, 160],
    [250, 200]
  ])('calcula o valor final para uma compra de R$ %s', (compra, esperado) => {
    expect(calcularValorComDesconto(compra)).toBe(esperado);
  });

  it('arredonda o resultado para duas casas decimais', () => {
    expect(calcularValorComDesconto(100.05)).toBe(90.05);
  });

  it('não aceita valores negativos', () => {
    expect(() => calcularValorComDesconto(-1)).toThrowError('O valor da compra não pode ser negativo');
  });
});
