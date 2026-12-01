import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { ErroValidacao, validarColaborador } from '../../backend/regraNegocios.js';

const padrao = {
    matricula: 101,
    nome: 'Colaborador',
    salarioBase: 1000,
    tipo: 'PADRAO'
};

async function erro(colaborador, mensagem) {
    await assert.rejects(
        validarColaborador(colaborador, { verificarMatriculaDuplicada: false }),
        (error) => error instanceof ErroValidacao && error.message === mensagem
    );
}

describe('validarColaborador', () => {
    it('exige colaborador e nome não vazio', async () => {
        await erro(null, 'Colaborador inválido');
        await erro({ ...padrao, nome: '' }, 'Nome é obrigatório');
        await erro({ ...padrao, nome: '   ' }, 'Nome é obrigatório');
    });

    it('valida matrícula como inteiro positivo', async () => {
        await erro({ ...padrao, matricula: 0 }, 'Matrícula é obrigatória');
        await erro({ ...padrao, matricula: -1 }, 'Matrícula deve ser um número inteiro positivo');
        await erro({ ...padrao, matricula: 1.5 }, 'Matrícula deve ser um número inteiro positivo');
        await erro({ ...padrao, matricula: '101' }, 'Matrícula deve ser um número inteiro positivo');
    });

    it('valida salário base numérico, finito e não negativo', async () => {
        await erro({ ...padrao, salarioBase: -1 }, 'Salário base não pode ser negativo');
        await erro({ ...padrao, salarioBase: '1000' }, 'Salário base deve ser um número finito');
        await erro({ ...padrao, salarioBase: null }, 'Salário base é obrigatório');
        await erro({ ...padrao, salarioBase: undefined }, 'Salário base é obrigatório');
        await erro({ ...padrao, salarioBase: Number.NaN }, 'Salário base deve ser um número finito');
        await erro({ ...padrao, salarioBase: Infinity }, 'Salário base deve ser um número finito');
    });

    it('valida tipo e dados de comissão', async () => {
        await erro({ ...padrao, tipo: 'OUTRO' }, 'Tipo de colaborador inválido');
        const comissionado = { ...padrao, tipo: 'COMISSIONADO' };
        await erro(comissionado, 'Valor das vendas é obrigatório');
        await erro(
            { ...comissionado, valorVendas: '10', percentualComissao: 5 },
            'Valor das vendas deve ser um número finito'
        );
        await erro(
            { ...comissionado, valorVendas: -1, percentualComissao: 5 },
            'Valor das vendas não pode ser negativo'
        );
        await erro(
            { ...comissionado, valorVendas: 10, percentualComissao: null },
            'Percentual de comissão é obrigatório'
        );
        await erro(
            { ...comissionado, valorVendas: 10, percentualComissao: Infinity },
            'Percentual de comissão deve ser um número finito'
        );
        await erro(
            { ...comissionado, valorVendas: 10, percentualComissao: -1 },
            'Percentual de comissão não pode ser negativo'
        );
    });

    it('valida quantidade e valor por unidade na produção', async () => {
        const producao = { ...padrao, tipo: 'PRODUCAO' };
        await erro(producao, 'Quantidade produzida é obrigatória');
        await erro(
            { ...producao, quantidadeProduzida: 1.5, valorPorUnidade: 2 },
            'Quantidade produzida deve ser um número inteiro não negativo'
        );
        await erro(
            { ...producao, quantidadeProduzida: '2', valorPorUnidade: 2 },
            'Quantidade produzida deve ser um número inteiro não negativo'
        );
        await erro(
            { ...producao, quantidadeProduzida: -1, valorPorUnidade: 2 },
            'Quantidade produzida deve ser um número inteiro não negativo'
        );
        await erro(
            { ...producao, quantidadeProduzida: 2 },
            'Valor por unidade é obrigatório'
        );
        await erro(
            { ...producao, quantidadeProduzida: 2, valorPorUnidade: Number.NaN },
            'Valor por unidade deve ser um número finito'
        );
        await erro(
            { ...producao, quantidadeProduzida: 2, valorPorUnidade: -1 },
            'Valor por unidade não pode ser negativa'
        );
    });

    it('aceita os limites válidos sem consultar o banco em testes unitários', async () => {
        await assert.doesNotReject(() => validarColaborador({
            ...padrao,
            salarioBase: 0
        }, { verificarMatriculaDuplicada: false }));
    });
});
