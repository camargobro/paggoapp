import { ErroValidacao } from '../regraNegocios.js';

export function tratarErros(error, req, res, _next) {
    if (error instanceof ErroValidacao) {
        return res.status(400).send({ error: error.message });
    }
    if (error.type === 'entity.parse.failed') {
        return res.status(400).send({ error: "JSON malformado" });
    }
    console.error(error);
    res.status(500).send({ error: "Erro interno do servidor" });
}