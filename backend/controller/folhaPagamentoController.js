import { listar, buscarPorMatricula } from '../repository/colaboradorRepository.js';
import { montarFolha, resumir } from '../regraNegocios.js';

export async function getFolhaDePagamento(req, res, next) {
    try {
        res.send(montarFolha(await listar()));
    } catch (error) {
        next(error);
    }
}

export async function getResumoFolhaDePagamento(req, res, next) {
    try {
        res.send(resumir(montarFolha(await listar())));
    } catch (error) {
        next(error);
    }
}

export async function getFolhaDoColaborador(req, res, next) {
    try {
        const matricula = parseInt(req.params.matricula);
        const colaborador = Number.isNaN(matricula) ? null : await buscarPorMatricula(matricula);
        if (!colaborador) {
            return res.status(404).send({ error: "Colaborador não encontrado" });
        }
        res.send(montarFolha([colaborador])[0]);
    } catch (error) {
        next(error);
    }
}