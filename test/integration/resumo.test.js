import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import { resetTestData } from '../helpers/db.js';
import { loadFixture, startTestServer } from '../helpers/server.js';

const server = await startTestServer();
after(server.close);
beforeEach(() => resetTestData());

test('resumo M3 tem três colaboradores e custo total de R$ 9.500', async () => {
    await resetTestData(await loadFixture('m3.json'));
    const { response, data } = await server.request('/folha/resumo');
    assert.equal(response.status, 200);
    assert.equal(data.quantidade, 3);
    assert.equal(data.custoTotal, 9500);
    assert.deepEqual(data.porTipo, {
        PADRAO: { quantidade: 1, custo: 3000 },
        COMISSIONADO: { quantidade: 1, custo: 3500 },
        PRODUCAO: { quantidade: 1, custo: 3000 }
    });
    assert.equal(
        Object.values(data.porTipo).reduce((total, modalidade) => total + modalidade.custo, 0),
        data.custoTotal
    );
});
