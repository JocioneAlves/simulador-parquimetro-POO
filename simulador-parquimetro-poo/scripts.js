class Parquimetro {
    constructor(valor) {
        this.valor = valor;
        this.tempo = 0;
        this.troco = 0;
    }

    calcular() {
        if (this.valor < 1.00) {
            return {
                mensagem: "Valor insuficiente. Mínimo R$ 1,00."
            };
        }

        if (this.valor >= 3.00) {
            this.tempo = 120;
            this.troco = this.valor - 3.00;
        } else if (this.valor >= 1.75) {
            this.tempo = 60;
            this.troco = this.valor - 1.75;
        } else {
            this.tempo = 30;
            this.troco = this.valor - 1.00;
        }

        return {
            tempo: this.tempo,
            troco: this.troco.toFixed(2)
        };
    }
}

document.getElementById("btnCalcular").addEventListener("click", function () {
    const valorInput = parseFloat(document.getElementById("valor").value);
    const resultadoDiv = document.getElementById("resultado");

    if (isNaN(valorInput)) {
        resultadoDiv.innerHTML = "Digite um valor válido.";
        return;
    }

    const parquimetro = new Parquimetro(valorInput);
    const resultado = parquimetro.calcular();

    if (resultado.mensagem) {
        resultadoDiv.innerHTML = resultado.mensagem;
    } else {
        resultadoDiv.innerHTML = `
            Tempo: ${resultado.tempo} minutos<br>
            Troco: R$ ${resultado.troco}
        `;
    }
});