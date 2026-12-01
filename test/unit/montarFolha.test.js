import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { montarFolha } from '../../backend/regraNegocios.js';
import { loadFixture } from '../helpers/server.js';

describe('montarFolha', () => {
    it('monta folha vazia (M0)', async () => {
        assert.deepEqual(montarFolha(await loadFixture('m0.json')), []);
    });

    it('monta valores individuais e totais da M3', async () => {
        const m3 = await loadFixture('m3.json');
        const folha = montarFolha(m3);
        assert.deepEqual(folha.map(({ salarioFinal }) => salarioFinal), [
            3000, 3500, 3000
        ]);
        assert.deepEqual(folha.map(({ adicional }) => adicional), [0, 1000, 1000]);
    });

    it('monta folha da M6', async () => {
        assert.deepEqual(
            montarFolha(await loadFixture('m6.json')).map(({ salarioFinal }) => salarioFinal),
            [3000, 3500, 3000, 2000, 2000, 2500]
        );
    });
});
