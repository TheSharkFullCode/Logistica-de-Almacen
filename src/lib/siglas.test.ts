// Tests de la búsqueda de siglas en un texto.
import { describe, expect, it } from 'vitest';
import { candidatasASigla, partirPorSiglas } from './siglas';

describe('partirPorSiglas', () => {
  it('separa las siglas del resto', () => {
    expect(partirPorSiglas('El WMS lee el RFID.', ['WMS', 'RFID'])).toEqual([
      { texto: 'El ' }, { texto: 'WMS', sigla: 'WMS' }, { texto: ' lee el ' }, { texto: 'RFID', sigla: 'RFID' }, { texto: '.' },
    ]);
  });
  it('solo palabras enteras', () => expect(partirPorSiglas('SGAX y aSGA', ['SGA'])).toEqual([{ texto: 'SGAX y aSGA' }]));
  it('siglas con barra como una sola', () => expect(partirPorSiglas('un AS/RS', ['AS/RS'])[1]).toEqual({ texto: 'AS/RS', sigla: 'AS/RS' }));
  it('sin siglas, el texto tal cual', () => expect(partirPorSiglas('hola', [])).toEqual([{ texto: 'hola' }]));
});

describe('candidatasASigla', () => {
  it('encuentra palabras en mayúsculas sin repetir', () => expect(candidatasASigla('WMS y WMS, AS/RS, Paleta')).toEqual(['WMS', 'AS/RS']));
});

describe('palabras con acento', () => {
  it('no confunde ENVÍA con una sigla', () => expect(candidatasASigla('se ENVÍA y QUÉ')).toEqual([]));
});
