
let nome = prompt("Qual é o seu nome?");

let rendaMensal;
while (true) {
    rendaMensal = Number(prompt("Qual a sua renda mensal?"));
    if (!isNaN(rendaMensal) && rendaMensal > 0) {
        break;
    }
    alert("Valor inválido! Por favor, digite um número para a renda.");
}

let qtdDespesas;
while (true) {
    qtdDespesas = Number(prompt("Quantas despesas você vai informar?"));
    if (!isNaN(qtdDespesas)) {
        if (qtdDespesas < 1) qtdDespesas = 1;
        if (qtdDespesas > 5) qtdDespesas = 5;
        break;
    }
    alert("Valor inválido! Por favor, digite um número.");
}

let totalDespesas = 0;

for (let i = 1; i <= qtdDespesas; i++) {
    let valorDespesa;
    while (true) {
        valorDespesa = Number(prompt(`Qual o valor da Despesa ${i}?`));
        if (!isNaN(valorDespesa) && valorDespesa >= 0) {
            break;
        }
        alert("Valor inválido! Por favor, digite um número para a despesa.");
    }
    totalDespesas += valorDespesa;
}

let sobra = rendaMensal - totalDespesas;
let mensagemClassificacao = "";

if (totalDespesas > rendaMensal) {
    mensagemClassificacao = "Atenção: você gastou mais do que ganhou.";
} else {
    if (sobra >= (0.30 * rendaMensal)) {
        mensagemClassificacao = "Ótimo: boa margem de sobra.";
    } else {
        mensagemClassificacao = "Ok: dá para melhorar a sobra.";
    }
}

let resultadoFinal = `
--- Resumo do Orçamento ---
Nome: ${nome}
Renda: R$ ${rendaMensal.toFixed(2)}
Total de Despesas: R$ ${totalDespesas.toFixed(2)}
Sobra: R$ ${sobra.toFixed(2)}

Status: ${mensagemClassificacao}
---------------------------
`;

alert(resultadoFinal);
console.log(resultadoFinal);