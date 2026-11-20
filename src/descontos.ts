export function calcularValorComDesconto(valorCompra: number): number {
  if (valorCompra < 0) {
    throw new Error('O valor da compra não pode ser negativo');
  }

  const percentual = valorCompra >= 200 ? 0.2 : valorCompra >= 100 ? 0.1 : 0;
  const valorFinal = valorCompra * (1 - percentual);

  return Math.round((valorFinal + Number.EPSILON) * 100) / 100;
}
