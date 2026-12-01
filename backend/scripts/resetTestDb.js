import 'dotenv/config';
import pg from 'pg';

const { Client } = pg;
const configuredUrl = process.env.DATABASE_URL;

if (!configuredUrl) {
    throw new Error('DATABASE_URL não foi definida; carregue .env.test.');
}

const target = new URL(configuredUrl);
const database = decodeURIComponent(target.pathname.slice(1));
if (database !== 'paggoapp_test') {
    throw new Error(`Recusa em recriar banco diferente de paggoapp_test: ${database}`);
}
if (!['localhost', '127.0.0.1', '::1', '[::1]'].includes(target.hostname.toLowerCase())) {
    throw new Error('Recusa em recriar banco de teste fora do host local.');
}

target.pathname = '/postgres';
const client = new Client({ connectionString: target.toString() });

try {
    await client.connect();
    await client.query('DROP DATABASE IF EXISTS paggoapp_test WITH (FORCE)');
    await client.query('CREATE DATABASE paggoapp_test');
    console.log(`Banco ${database} recriado.`);
} finally {
    await client.end();
}
