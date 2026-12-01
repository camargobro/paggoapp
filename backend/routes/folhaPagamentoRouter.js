import express from 'express';
const router = express.Router();
import { getFolhaDePagamento, getResumoFolhaDePagamento, getFolhaDoColaborador } from '../controller/folhaPagamentoController.js';

router.get('/', getFolhaDePagamento);
router.get('/resumo', getResumoFolhaDePagamento);
router.get('/:matricula', getFolhaDoColaborador);

export default router;