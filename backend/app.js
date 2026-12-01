import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import colaboradorRouter from './routes/colaboradorRouter.js';
import folhaPagamentoRouter from './routes/folhaPagamentoRouter.js';
import { tratarErros } from './middlewares/tratadorErros.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp() {
    const app = express();

    app.use(express.json());
    app.use((req, res, next) => {
        res.header('Access-Control-Allow-Origin', '*');
        res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
        res.header('Access-Control-Allow-Headers', 'Content-Type');
        if (req.method === 'OPTIONS') return res.sendStatus(204);
        next();
    });

    app.use('/colaboradores', colaboradorRouter);
    app.use('/folha', folhaPagamentoRouter);
    app.use(express.static(path.join(__dirname, '../frontend')));
    app.use(tratarErros);

    return app;
}
