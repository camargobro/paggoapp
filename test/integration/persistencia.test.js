import assert from 'node:assert/strict';
import { after, test } from 'node:test';
import { loadFixture, startTestServer } from '../helpers/server.js';

let server = await startTestServer({
    initialData: await loadFixture('m3.json')
});
after(async () => server.close());

test('CT017: dados persistem após reiniciar o servidor HTTP', async () => {
    const before = await server.request('/colaboradores');
    assert.equal(before.response.status, 200);
    assert.equal(before.data.length, 3);

    await server.stop();
    server = await startTestServer({ reset: false });

    const afterRestart = await server.request('/colaboradores');
    assert.equal(afterRestart.response.status, 200);
    assert.deepEqual(afterRestart.data, before.data);
});
