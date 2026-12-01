import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import { pool, resetTestData } from '../helpers/db.js';
import { loadFixture, startTestServer } from '../helpers/server.js';

const server = await startTestServer();
after(server.close);
beforeEach(() => resetTestData());

test('API rejeita campos inválidos sem persistir registros', async () => {
    const colaborador = (await loadFixture('m3.json'))[0];
    const invalidos = [
        [{ ...colaborador, salarioBase: -1 }, 'Salário base não pode ser negativo'],
        [{ ...colaborador, nome: undefined }, 'Nome é obrigatório'],
        [{ ...colaborador, tipo: 'DESCONHECIDO' }, 'Tipo de colaborador inválido'],
        [{ ...colaborador, matricula: 0 }, 'Matrícula é obrigatória']
    ];

    for (const [body, mensagem] of invalidos) {
        const { response, data } = await server.request('/colaboradores', {
            method: 'POST',
            body
        });
        assert.equal(response.status, 400);
        assert.deepEqual(data, { error: mensagem });
        const { rows } = await pool.query('SELECT COUNT(*)::int AS quantidade FROM colaboradores');
        assert.equal(rows[0].quantidade, 0);
    }
});

test('API rejeita matrícula duplicada e cadastros simultâneos', async () => {
    const colaborador = (await loadFixture('m3.json'))[0];
    const first = await server.request('/colaboradores', {
        method: 'POST',
        body: colaborador
    });
    assert.equal(first.response.status, 201);

    const duplicate = await server.request('/colaboradores', {
        method: 'POST',
        body: colaborador
    });
    assert.equal(duplicate.response.status, 400);
    assert.deepEqual(duplicate.data, { error: 'Matrícula já cadastrada' });

    await resetTestData();
    const simultaneous = await Promise.all([
        server.request('/colaboradores', { method: 'POST', body: colaborador }),
        server.request('/colaboradores', { method: 'POST', body: colaborador })
    ]);
    assert.deepEqual(
        simultaneous.map(({ response }) => response.status).sort(),
        [201, 400]
    );
    const { rows } = await pool.query(
        'SELECT COUNT(*)::int AS quantidade FROM colaboradores WHERE matricula = $1',
        [colaborador.matricula]
    );
    assert.equal(rows[0].quantidade, 1);
});

test('API trata matrícula textual e JSON malformado', async () => {
    const invalidRoute = await server.request('/colaboradores/abc');
    assert.equal(invalidRoute.response.status, 404);
    assert.deepEqual(invalidRoute.data, { error: 'Colaborador não encontrado.' });

    const malformed = await server.request('/colaboradores', {
        method: 'POST',
        body: '{"matricula":'
    });
    assert.equal(malformed.response.status, 400);
    assert.deepEqual(malformed.data, { error: 'JSON malformado' });
    const { rows } = await pool.query('SELECT COUNT(*)::int AS quantidade FROM colaboradores');
    assert.equal(rows[0].quantidade, 0);
});
