import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
    calcularSalario,
    montarFolha
} from '../../backend/regraNegocios.js';
import { ErroValidacao } from '../../backend/regraNegocios.js';
import { loadFixture } from '../helpers/server.js';

describe('calcularSalario', () => {
    it('calcula salário padrão, incluindo valor zero', () => {
        assert.equal(calcularSalario({ salarioBase: 2500, tipo: 'PADRAO' }), 2500);
        assert.equal(calcularSalario({ salarioBase: 0, tipo: 'PADRAO' }), 0);
    });

    it('calcula remuneração comissionada e arredonda centavos', () => {
        assert.equal(calcularSalario({
            salarioBase: 2000,
            tipo: 'COMISSIONADO',
            valorVendas: 1234.56,
            percentualComissao: 7.5
        }), 2092.59);
    });

    it('calcula remuneração por produção', () => {
        assert.equal(calcularSalario({
            salarioBase: 1500,
            tipo: 'PRODUCAO',
            quantidadeProduzida: 12,
            valorPorUnidade: 3.25
        }), 1539);
    });

    it('rejeita modalidade desconhecida', () => {
        assert.throws(
            () => calcularSalario({ salarioBase: 100, tipo: 'OUTRO' }),
            { name: 'ErroValidacao', message: 'Tipo de colaborador inválido' }
        );
        assert.ok(new ErroValidacao() instanceof Error);
    });

    it('confere as massas M3 e M6', async () => {
        const [m3, m6] = await Promise.all([
            loadFixture('m3.json'),
            loadFixture('m6.json')
        ]);
        assert.deepEqual(montarFolha(m3).map(({ salarioFinal }) => salarioFinal), [
            3000, 3500, 3000
        ]);
        assert.deepEqual(montarFolha(m6).map(({ salarioFinal }) => salarioFinal), [
            3000, 3500, 3000, 2000, 2000, 2500
        ]);
    });
});
