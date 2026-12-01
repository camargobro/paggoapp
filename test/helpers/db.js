import pool from '../../backend/db.js';
import { assertTestDatabaseConnection } from '../../backend/testDatabaseSafety.js';

export async function assertTestDatabase() {
    return assertTestDatabaseConnection(pool);
}

export async function resetTestData(colaboradores = []) {
    await assertTestDatabase();
    await pool.query('TRUNCATE TABLE colaboradores RESTART IDENTITY');
    for (const colaborador of colaboradores) {
        await pool.query(
            `INSERT INTO colaboradores
                (matricula, nome, salario_base, tipo, valor_vendas, percentual_comissao,
                 quantidade_produzida, valor_por_unidade)
             VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
            [
                colaborador.matricula,
                colaborador.nome,
                colaborador.salarioBase,
                colaborador.tipo,
                colaborador.valorVendas ?? null,
                colaborador.percentualComissao ?? null,
                colaborador.quantidadeProduzida ?? null,
                colaborador.valorPorUnidade ?? null
            ]
        );
    }
}

export { pool };
