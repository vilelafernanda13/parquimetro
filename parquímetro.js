/**
 * Classe Parquimetro
 * Responsável por calcular o tempo de estacionamento e o troco baseado no valor inserido.
 */
class Parquimetro {
    /**
     * Tabela de tempos de estacionamento e seus custos.
     * Deve estar ordenada do menor valor para o maior.
     */
    static TARIFAS = [
        { valor: 1.00, tempo: "30 minutos" },
        { valor: 1.75, tempo: "60 minutos" },
        { valor: 3.00, tempo: "90 minutos" },
        { valor: 4.00, tempo: "120 minutos" } // Valor máximo
    ];

    /**
     * Construtor da classe.
     * @param {number} valorInserido - O valor em dinheiro inserido pelo usuário.
     */
    constructor(valorInserido) {
        // Garantir que o valor seja um número e positivo
        this.valorInserido = Math.max(0, parseFloat(valorInserido) || 0);
    }

    /**
     * Calcula o tempo de permanência e o troco.
     * @returns {{tempo: string, troco: number, mensagem: string}} Objeto com o resultado do cálculo.
     */
    calcular() {
        if (this.valorInserido < Parquimetro.TARIFAS[0].valor) {
            return {
                tempo: "N/A",
                troco: this.valorInserido,
                mensagem: "❌ Valor insuficiente. O mínimo é R$1,00 para 30 minutos."
            };
        }

        let tempoCorrespondente = "";
        let custoFinal = 0;

        // Itera sobre as tarifas para encontrar a maior que é menor ou igual ao valor inserido
        for (const tarifa of Parquimetro.TARIFAS) {
            if (this.valorInserido >= tarifa.valor) {
                tempoCorrespondente = tarifa.tempo;
                custoFinal = tarifa.valor;
            } else {
                // Como está ordenado, podemos parar assim que o valor for menor que a próxima tarifa
                break;
            }
        }

        // Se o valor inserido for maior que o valor máximo (R$4,00),
        // o tempo será o máximo e o custo será o máximo
        if (this.valorInserido > Parquimetro.TARIFAS[Parquimetro.TARIFAS.length - 1].valor) {
            tempoCorrespondente = Parquimetro.TARIFAS[Parquimetro.TARIFAS.length - 1].tempo;
            custoFinal = Parquimetro.TARIFAS[Parquimetro.TARIFAS.length - 1].valor;
        }

        // Calcular o troco
        const troco = this.valorInserido - custoFinal;

        return {
            tempo: tempoCorrespondente,
            troco: troco,
            mensagem: `✅ Tempo de permanência: ${tempoCorrespondente}.`
        };
    }

    /**
     * Formata um valor numérico para o formato de moeda Real Brasileiro (R$).
     * @param {number} valor - O valor a ser formatado.
     * @returns {string} O valor formatado como string.
     */
    static formatarMoeda(valor) {
        return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }
}

// Lógica de manipulação do DOM e interação do usuário
document.addEventListener('DOMContentLoaded', () => {
    const valorInput = document.getElementById('valor');
    const calcularBtn = document.getElementById('calcularBtn');
    const resultadoDiv = document.getElementById('resultado');

    calcularBtn.addEventListener('click', () => {
        const valor = valorInput.value;

        // 1. Cria uma instância da classe Parquimetro
        const parquimetro = new Parquimetro(valor);

        // 2. Chama o método de cálculo
        const resultado = parquimetro.calcular();

        // 3. Exibe o resultado na interface
        exibirResultado(resultado);
    });

    /**
     * Atualiza a div de resultados na interface.
     * @param {{tempo: string, troco: number, mensagem: string}} resultado - Objeto de resultado do cálculo.
     */
    function exibirResultado(resultado) {
        const trocoFormatado = Parquimetro.formatarMoeda(resultado.troco);

        let htmlContent = `
            <p class="mensagem">${resultado.mensagem}</p>
        `;

        if (resultado.tempo !== "N/A") {
            htmlContent += `
                <div class="detalhes">
                    <p>Tempo Comprado: <strong>${resultado.tempo}</strong></p>
                    <p>Troco: <strong>${trocoFormatado}</strong></p>
                </div>
            `;
        } else {
             htmlContent += `
                <div class="detalhes">
                    <p>Valor Inserido: <strong>${Parquimetro.formatarMoeda(resultado.troco)}</strong></p>
                </div>
            `;
        }

        resultadoDiv.innerHTML = htmlContent;
        // Adiciona classe para estilização de erro ou sucesso
        resultadoDiv.className = resultado.tempo === "N/A" ? 'resultado erro' : 'resultado sucesso';
    }
});