export async function assertTestDatabaseConnection(pool) {
    const { rows } = await pool.query('SELECT current_database() AS database');
    const database = rows[0]?.database;
    if (typeof database !== 'string' || !database.endsWith('_test')) {
        throw new Error(
            `Testes bloqueados: a conexão está apontando para "${database ?? 'desconhecido'}", `
            + 'mas só são permitidos bancos com nome terminado em _test.'
        );
    }
    return database;
}
