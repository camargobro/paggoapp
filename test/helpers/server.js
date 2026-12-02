import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from '../../backend/app.js';
import { assertTestDatabase, pool, resetTestData } from './db.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export async function loadFixture(name) {
    const source = await readFile(path.join(__dirname, '../fixtures', name), 'utf8');
    return JSON.parse(source);
}

export async function startTestServer({ reset = true, initialData = [] } = {}) {
    await assertTestDatabase();
    const schema = await readFile(
        path.join(__dirname, '../../Projeto_FolhaPagamento/06_Banco_Dados/schema.sql'),
        'utf8'
    );
    await pool.query(schema);
    if (reset) {
        await resetTestData(initialData);
    }

    const server = createApp().listen(0, '127.0.0.1');
    await new Promise((resolve, reject) => {
        server.once('listening', resolve);
        server.once('error', reject);
    });

    const { port } = server.address();
    const stop = async () => {
        if (!server.listening) return;
        await new Promise((resolve, reject) => {
            server.close((error) => error ? reject(error) : resolve());
        });
    };

    return {
        baseUrl: `http://127.0.0.1:${port}`,
        request: async (pathname, { method = 'GET', body, headers = {} } = {}) => {
            const requestHeaders = new Headers(headers);
            let requestBody;
            if (body !== undefined) {
                if (!requestHeaders.has('content-type')) {
                    requestHeaders.set('content-type', 'application/json');
                }
                requestBody = typeof body === 'string' ? body : JSON.stringify(body);
            }
            const response = await fetch(`http://127.0.0.1:${port}${pathname}`, {
                method,
                headers: requestHeaders,
                body: requestBody
            });
            const contentType = response.headers.get('content-type') ?? '';
            const data = contentType.includes('application/json')
                ? await response.json()
                : await response.text();
            return { response, data };
        },
        stop,
        close: async () => {
            await stop();
            await pool.end();
        }
    };
}
