// ==========================
// CARRINHO DE COMPRAS
// ==========================
let carrinho = [];
let totalFinalCompra = 0; // guarda o total com desconto/taxa

function adicionarProduto(nome, preco) {
    let produtoExistente = carrinho.find(p => p.nome === nome);
    if (produtoExistente) {
        produtoExistente.quantidade++;
    } else {
        carrinho.push({ nome: nome, preco: preco, quantidade: 1 });
    }
    atualizarCarrinho();
}

function removerProduto(index) {
    if (carrinho[index].quantidade > 1) {
        carrinho[index].quantidade--;
    } else {
        carrinho.splice(index, 1);
    }
    atualizarCarrinho();
}

function atualizarCarrinho() {
    let lista = "";
    let total = 0;

    for (let i = 0; i < carrinho.length; i++) {
        let produto = carrinho[i];
        let subtotal = produto.preco * produto.quantidade;
        total += subtotal;

        lista += `${produto.nome} (${produto.quantidade}x) - R$ ${subtotal.toFixed(2)} 
                  <button onclick='removerProduto(${i})'>Remover</button><br>`;
    }

    document.getElementById("itens").innerHTML = lista;
    document.getElementById("total").innerHTML = "Total: R$ " + total.toFixed(2);

    calcularPagamento();
}

// ==========================
// PAGAMENTO
// ==========================
function calcularPagamento() {
    let forma = document.getElementById("pagamento").value;
    let total = carrinho.reduce((acc, item) => acc + item.preco * item.quantidade, 0);

    totalFinalCompra = total;
    let mensagem = "";

    if (forma === "pix") {
        totalFinalCompra = total * 0.9;
        mensagem = "💡 Pague com Pix e ganhe 10% de desconto!";
    } else if (forma === "debito") {
        totalFinalCompra = total * 0.95;
        mensagem = "Ótima escolha! Débito garante 5% de desconto.";
    } else if (forma === "credito") {
        totalFinalCompra = total * 1.05;
        mensagem = "Pagamento no crédito possui taxa de 5% pela operadora.";
    }

    document.getElementById("mensagemPagamento").innerText = mensagem;
    document.getElementById("totalFinal").innerText = "Total com pagamento: R$ " + totalFinalCompra.toFixed(2);
}

// ==========================
// FINALIZAR COMPRA
// ==========================
document.addEventListener("DOMContentLoaded", function () {
    const botaoFinalizar = document.getElementById("finalizar");

    botaoFinalizar.addEventListener("click", function () {
        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        const forma = document.getElementById("pagamento").value;
        if (forma === "normal") {
            alert("Selecione uma forma de pagamento!");
            return;
        }

        // Recalcula pagamento
        calcularPagamento();

        const comprovante = document.getElementById("comprovante");
        const itensComprovante = document.getElementById("itens-comprovante");
        const totalComprovante = document.getElementById("total-comprovante");
        const dataCompra = document.getElementById("data-compra");
        const numeroPedido = document.getElementById("numero-pedido");
        const estimativaEntrega = document.getElementById("estimativa-entrega");

        // Número do pedido aleatório
        const pedido = Math.floor(Math.random() * 1000000);
        numeroPedido.innerText = `Pedido nº: ${pedido}`;

        // Data da compra
        const data = new Date();
        dataCompra.innerText = "Data da compra: " + data.toLocaleString();

        // Limpar itens do comprovante
        itensComprovante.innerHTML = "";

        // Adicionar itens e calcular prazo médio de entrega
        let totalDiasEntrega = 0;
        carrinho.forEach(item => {
            const li = document.createElement("li");
            li.textContent = `${item.nome} x${item.quantidade}`;
            itensComprovante.appendChild(li);

            // Pegando prazo do HTML do produto
            const card = [...document.querySelectorAll(".card")].find(c =>
                c.querySelector("h3").innerText === item.nome
            );
            if (card) {
                const diasTexto = card.querySelector("p:nth-of-type(2)").innerText; // "Entrega: X dias úteis"
                const dias = parseInt(diasTexto.match(/\d+/));
                totalDiasEntrega += dias;
            }
        });

        const prazoMedio = Math.ceil(totalDiasEntrega / carrinho.length);
        const entregaEstimativa = new Date();
        entregaEstimativa.setDate(entregaEstimativa.getDate() + prazoMedio);
        estimativaEntrega.innerText = `Entrega estimada: até ${entregaEstimativa.toLocaleDateString()}`;

        // Total final
        totalComprovante.innerText = "Total pago: R$ " + totalFinalCompra.toFixed(2);

        // Mostrar comprovante
        comprovante.style.display = "block";

        // ==========================
        // Zerar carrinho e resetar valores
        // ==========================
        carrinho = [];
        atualizarCarrinho();
        document.getElementById("pagamento").value = "normal";
        document.getElementById("mensagemPagamento").innerText = "";
        document.getElementById("totalFinal").innerText = "Total com pagamento: R$ 0";
    });
});

// ==========================
// FECHAR COMPROVANTE
// ==========================
function fecharComprovante() {
    document.getElementById("comprovante").style.display = "none";
}