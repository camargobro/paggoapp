import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import { pool, resetTestData } from '../helpers/db.js';
import { loadFixture, startTestServer } from '../helpers/server.js';

const server = await startTestServer();
after(server.close);
beforeEach(() => resetTestData());

test('CRUD atualiza a API e os registros no PostgreSQL', async () => {
    const colaborador = (await loadFixture('m3.json'))[0];
    let result = await server.request('/colaboradores', {
        method: 'POST',
        body: colaborador
    });
    assert.equal(result.response.status, 201);

    result = await server.request('/colaboradores');
    assert.deepEqual(result.data, [colaborador]);
    result = await server.request(`/colaboradores/${colaborador.matricula}`);
    assert.deepEqual(result.data, colaborador);

    result = await server.request(`/colaboradores/${colaborador.matricula}`, {
        method: 'PUT',
        body: { ...colaborador, nome: 'Ada Atualizada', salarioBase: 3200 }
    });
    assert.equal(result.response.status, 200);
    const updated = await pool.query(
        'SELECT nome, salario_base FROM colaboradores WHERE matricula = $1',
        [colaborador.matricula]
    );
    assert.deepEqual(updated.rows, [{ nome: 'Ada Atualizada', salario_base: 3200 }]);

    result = await server.request(`/colaboradores/${colaborador.matricula}`, {
        method: 'DELETE'
    });
    assert.equal(result.response.status, 200);
    const deleted = await pool.query(
        'SELECT COUNT(*)::int AS quantidade FROM colaboradores WHERE matricula = $1',
        [colaborador.matricula]
    );
    assert.equal(deleted.rows[0].quantidade, 0);
    assert.deepEqual((await server.request('/colaboradores')).data, []);
});
