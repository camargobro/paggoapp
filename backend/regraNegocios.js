import { existeMatricula } from './repository/colaboradorRepository.js';

const TIPOS = ['PADRAO', 'COMISSIONADO', 'PRODUCAO'];

export class ErroValidacao extends Error {
    constructor(mensagem) {
        super(mensagem);
        this.name = 'ErroValidacao';
    }
}

function exigirNumeroFinito(valor, mensagem) {
    if (typeof valor !== 'number' || !Number.isFinite(valor)) {
        throw new ErroValidacao(mensagem);
    }
}

function arredondar(valor) {
    return Math.round((valor + Number.EPSILON) * 100) / 100;
}

export async function validarColaborador(
    colaborador,
    { ehAtualizacao = false, verificarMatriculaDuplicada = true } = {}
) {
    if (!colaborador || typeof colaborador !== 'object' || Array.isArray(colaborador)) {
        throw new ErroValidacao('Colaborador inválido');
    }

    const {
        matricula,
        nome,
        salarioBase,
        tipo,
        valorVendas,
        percentualComissao,
        quantidadeProduzida,
        valorPorUnidade
    } = colaborador;

    if (!matricula) {
        throw new ErroValidacao('Matrícula é obrigatória');
    }

    if (!Number.isInteger(matricula) || matricula <= 0 || matricula > 2147483647) {
        throw new ErroValidacao('Matrícula deve ser um número inteiro positivo');
    }

    if (typeof nome !== 'string' || nome.trim() === '') {
        throw new ErroValidacao('Nome é obrigatório');
    }

    if (salarioBase === undefined || salarioBase === null) {
        throw new ErroValidacao('Salário base é obrigatório');
    }
    exigirNumeroFinito(salarioBase, 'Salário base deve ser um número finito');
    if (salarioBase < 0) {
        throw new ErroValidacao('Salário base não pode ser negativo');
    }

    if (!TIPOS.includes(tipo)) {
        throw new ErroValidacao('Tipo de colaborador inválido');
    }

    if (tipo === 'COMISSIONADO') {
        if (valorVendas === undefined || valorVendas === null) {
            throw new ErroValidacao('Valor das vendas é obrigatório');
        }
        exigirNumeroFinito(valorVendas, 'Valor das vendas deve ser um número finito');
        if (valorVendas < 0) {
            throw new ErroValidacao('Valor das vendas não pode ser negativo');
        }

        if (percentualComissao === undefined || percentualComissao === null) {
            throw new ErroValidacao('Percentual de comissão é obrigatório');
        }
        exigirNumeroFinito(
            percentualComissao,
            'Percentual de comissão deve ser um número finito'
        );
        if (percentualComissao < 0) {
            throw new ErroValidacao('Percentual de comissão não pode ser negativo');
        }
    }

    if (tipo === 'PRODUCAO') {
        if (quantidadeProduzida === undefined || quantidadeProduzida === null) {
            throw new ErroValidacao('Quantidade produzida é obrigatória');
        }
        if (!Number.isInteger(quantidadeProduzida) || quantidadeProduzida < 0) {
            throw new ErroValidacao(
                'Quantidade produzida deve ser um número inteiro não negativo'
            );
        }

        if (valorPorUnidade === undefined || valorPorUnidade === null) {
            throw new ErroValidacao('Valor por unidade é obrigatório');
        }
        exigirNumeroFinito(
            valorPorUnidade,
            'Valor por unidade deve ser um número finito'
        );
        if (valorPorUnidade < 0) {
            throw new ErroValidacao('Valor por unidade não pode ser negativa');
        }
    }

    if (
        verificarMatriculaDuplicada
        && !ehAtualizacao
        && await existeMatricula(matricula)
    ) {
        throw new ErroValidacao('Matrícula já cadastrada');
    }
}

export function calcularSalario(colaborador) {
    const { salarioBase, tipo } = colaborador;
    let salarioFinal;

    if (tipo === 'PADRAO') {
        salarioFinal = salarioBase;
    } else if (tipo === 'COMISSIONADO') {
        salarioFinal = salarioBase
            + colaborador.valorVendas * (colaborador.percentualComissao / 100);
    } else if (tipo === 'PRODUCAO') {
        salarioFinal = salarioBase
            + colaborador.quantidadeProduzida * colaborador.valorPorUnidade;
    } else {
        throw new ErroValidacao('Tipo de colaborador inválido');
    }

    return arredondar(salarioFinal);
}

export function montarFolha(colaboradores) {
    return colaboradores.map((colaborador) => {
        const salarioFinal = calcularSalario(colaborador);

        return {
            matricula: colaborador.matricula,
            nome: colaborador.nome,
            tipo: colaborador.tipo,
            salarioBase: colaborador.salarioBase,
            adicional: arredondar(salarioFinal - colaborador.salarioBase),
            salarioFinal
        };
    });
}

export function resumir(folha) {
    const porTipo = Object.fromEntries(
        TIPOS.map((tipo) => [tipo, { quantidade: 0, custo: 0 }])
    );
    let custoTotal = 0;

    for (const { tipo, salarioFinal } of folha) {
        if (!porTipo[tipo]) {
            throw new ErroValidacao('Tipo de colaborador inválido');
        }
        porTipo[tipo].quantidade += 1;
        porTipo[tipo].custo = arredondar(porTipo[tipo].custo + salarioFinal);
        custoTotal = arredondar(custoTotal + salarioFinal);
    }

    return { quantidade: folha.length, custoTotal, porTipo };
}
