import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import { resetTestData } from '../helpers/db.js';
import { loadFixture, startTestServer } from '../helpers/server.js';

const server = await startTestServer();
after(server.close);
beforeEach(() => resetTestData());

test('folha individual e completa correspondem ao golden M3', async () => {
    const m3 = await loadFixture('m3.json');
    const golden = await loadFixture('golden-m3.json');
    await resetTestData(m3);

    const full = await server.request('/folha');
    assert.equal(full.response.status, 200);
    assert.equal(full.data.length, 3);
    assert.deepEqual(full.data, golden);

    const individual = await server.request('/folha/3002');
    assert.equal(individual.response.status, 200);
    assert.deepEqual(individual.data, golden[1]);
});

test('folha M0 está vazia', async () => {
    assert.deepEqual((await server.request('/folha')).data, []);
});

test('folha M6 tem seis colaboradores e total de R$ 16.000', async () => {
    await resetTestData(await loadFixture('m6.json'));
    const { response, data } = await server.request('/folha');
    assert.equal(response.status, 200);
    assert.equal(data.length, 6);
    assert.equal(data.reduce((total, item) => total + item.salarioFinal, 0), 16000);
});
