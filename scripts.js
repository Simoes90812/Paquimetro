class Parquimetro {
    constructor(valorInserido) {
        this.valor = valorInserido;
    }

    validarValor() {
        return this.valor >= 1.0;
    }

    calcularTempo() {
        if (this.valor >= 3.0) {
            return 120; // tempo máximo
        } else if (this.valor >= 1.75) {
            return 60;
        } else {
            return 30;
        }
    }

    calcularTroco() {
        let valorUtilizado;

        if (this.valor >= 3.0) {
            valorUtilizado = 3.0;
        } else if (this.valor >= 1.75) {
            valorUtilizado = 1.75;
        } else {
            valorUtilizado = 1.0;
        }

        return this.valor - valorUtilizado;
    }

    tempoMaximoAtingido() {
        return this.valor >= 3.0;
    }
}

function calcular() {
    let valor = Number(document.getElementById("valor").value);
    let resultado = document.getElementById("resultado");

    let parquimetro = new Parquimetro(valor);

    if (!parquimetro.validarValor()) {
        resultado.innerHTML = " Valor insuficiente. Insira no mínimo R$ 1,00.";
        return;
    }

    let tempo = parquimetro.calcularTempo();
    let troco = parquimetro.calcularTroco();

    if (parquimetro.tempoMaximoAtingido()) {
        resultado.innerHTML = `
             Tempo de permanência: <strong>${tempo} minutos</strong><br>
         <strong>Tempo máximo permitido</strong><br>
         Troco: <strong>R$ ${troco.toFixed(2)}</strong>
        `;
    } else {
        resultado.innerHTML = `
             Tempo de permanência: <strong>${tempo} minutos</strong><br>
             Troco: <strong>R$ ${troco.toFixed(2)}</strong>
        `;
    }
}
