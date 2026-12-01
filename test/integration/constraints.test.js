import assert from 'node:assert/strict';
import { after, beforeEach, test } from 'node:test';
import { pool, resetTestData } from '../helpers/db.js';
import { startTestServer } from '../helpers/server.js';

const server = await startTestServer();
after(server.close);
beforeEach(() => resetTestData());

test('constraints do PostgreSQL rejeitam matrícula, tipo e valores inválidos', async () => {
    const invalidInserts = [
        [
            `INSERT INTO colaboradores (matricula, nome, salario_base, tipo)
             VALUES (0, 'Inválido', 100, 'PADRAO')`,
            '23514'
        ],
        [
            `INSERT INTO colaboradores (matricula, nome, salario_base, tipo)
             VALUES (9002, 'Tipo inválido', 100, 'OUTRO')`,
            '23514'
        ],
        [
            `INSERT INTO colaboradores (matricula, nome, salario_base, tipo)
             VALUES (9003, 'Salário inválido', -1, 'PADRAO')`,
            '23514'
        ]
    ];

    for (const [sql, code] of invalidInserts) {
        await assert.rejects(pool.query(sql), { code });
    }
    const { rows } = await pool.query('SELECT COUNT(*)::int AS quantidade FROM colaboradores');
    assert.equal(rows[0].quantidade, 0);
});

test('constraint de chave primária rejeita matrícula duplicada', async () => {
    await pool.query(
        `INSERT INTO colaboradores (matricula, nome, salario_base, tipo)
         VALUES (9001, 'Válido', 100, 'PADRAO')`
    );
    await assert.rejects(
        pool.query(
            `INSERT INTO colaboradores (matricula, nome, salario_base, tipo)
             VALUES (9001, 'Duplicado', 100, 'PADRAO')`
        ),
        { code: '23505' }
    );
    const { rows } = await pool.query('SELECT COUNT(*)::int AS quantidade FROM colaboradores');
    assert.equal(rows[0].quantidade, 1);
});
