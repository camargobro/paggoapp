import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pool from '../db.js';
import { assertTestDatabaseConnection } from '../testDatabaseSafety.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

try {
    await assertTestDatabaseConnection(pool);
    const schema = await readFile(
        path.join(__dirname, '../../Projeto_FolhaPagamento/06_Banco_Dados/schema.sql'),
        'utf8'
    );
    await pool.query(schema);
    console.log('Schema do banco de testes inicializado.');
} catch (error) {
    console.error('Erro ao inicializar o banco de testes:', error.message);
    process.exitCode = 1;
} finally {
    await pool.end();
}
