import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
    ErroValidacao,
    montarFolha,
    resumir
} from '../../backend/regraNegocios.js';
import { loadFixture } from '../helpers/server.js';

describe('resumir', () => {
    it('retorna resumo zerado para folha vazia', () => {
        assert.deepEqual(resumir([]), {
            quantidade: 0,
            custoTotal: 0,
            porTipo: {
                PADRAO: { quantidade: 0, custo: 0 },
                COMISSIONADO: { quantidade: 0, custo: 0 },
                PRODUCAO: { quantidade: 0, custo: 0 }
            }
        });
    });

    it('totaliza quantidade, custos por modalidade e custo geral', async () => {
        const folha = montarFolha(await loadFixture('m3.json'));
        const resumo = resumir(folha);
        assert.equal(resumo.quantidade, 3);
        assert.equal(resumo.custoTotal, 9500);
        assert.deepEqual(resumo.porTipo, {
            PADRAO: { quantidade: 1, custo: 3000 },
            COMISSIONADO: { quantidade: 1, custo: 3500 },
            PRODUCAO: { quantidade: 1, custo: 3000 }
        });
        assert.equal(
            Object.values(resumo.porTipo).reduce((total, tipo) => total + tipo.custo, 0),
            resumo.custoTotal
        );
    });

    it('rejeita modalidade desconhecida no resumo', () => {
        assert.throws(
            () => resumir([{ tipo: 'OUTRO', salarioFinal: 1 }]),
            (error) => error instanceof ErroValidacao
                && error.message === 'Tipo de colaborador inválido'
        );
    });
});
