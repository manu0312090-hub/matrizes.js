const { getCarro, getMoto, getCaminhao } = require('./matrizes');

describe('getCarro', () => {
  test('deve retornar o objeto completo para o modelo "monza"', () => {
    const resultadoEsperado = { modelo: "monza", cilindrada: "2000", marca: "chevrolet", ano: "1993" };
    expect(getCarro('monza')).toEqual(resultadoEsperado);
  });

  test('deve retornar undefined se o modelo do carro não existir', () => {
    expect(getCarro('gol')).toBeUndefined();
  });
});

describe('getMoto', () => {
  test('deve retornar o objeto completo para o modelo "cb 500"', () => {
    const resultadoEsperado = { modelo: "cb 500", cilindrada: "500", marca: "honda", ano: "2020" };
    expect(getMoto('cb 500')).toEqual(resultadoEsperado);
  });
});

describe('getCaminhao', () => {
  test('deve retornar o objeto completo para o modelo "constellation"', () => {
    const resultadoEsperado = { modelo: "constellation", cilindrada: "9000", marca: "vw", ano: "2020" };
    expect(getCaminhao('constellation')).toEqual(resultadoEsperado);
  });
});
