// =====================================
// SUPERMERCADOS SOARES
// =====================================

// 1. WHATSAPP DAS UNIDADES
const whatsappCoqueiros = "5531972563093";
const whatsappDavidRabelo = "553196792065";

// 2. CONFIGURAR BOTÕES DO WHATSAPP
const btnWhatsCoqueiros = document.querySelector(".btn-whats-coqueiros");
const btnWhatsDavid = document.querySelector(".btn-whats-david");

if (btnWhatsCoqueiros) {
    btnWhatsCoqueiros.href =
        `https://wa.me/${whatsappCoqueiros}?text=${encodeURIComponent("Olá! Gostaria de falar com o Supermercado Soares Coqueiros.")}`;
}

if (btnWhatsDavid) {
    btnWhatsDavid.href =
        `https://wa.me/${whatsappDavidRabelo}?text=${encodeURIComponent("Olá! Gostaria de falar com o Supermercado Soares David Rabelo.")}`;
}

// 3. MENU DE NAVEGAÇÃO
const linksMenu = document.querySelectorAll("nav a");

linksMenu.forEach(link => {
    link.addEventListener("click", function () {
        linksMenu.forEach(item => item.classList.remove("ativo"));
        this.classList.add("ativo");
    });
});

// 4. ANO AUTOMÁTICO NO RODAPÉ
const rodape = document.getElementById("texto-copyright");

if (rodape) {
    const anoAtual = new Date().getFullYear();
    rodape.textContent = `© ${anoAtual} Supermercado Soares. Todos os direitos reservados.`;
}

// 5. HORÁRIO DE FUNCIONAMENTO AO VIVO (BH)
function verificarHorarioFuncionamento() {
    const statusEl = document.getElementById("status-loja");
    if (!statusEl) return;

    const agora = new Date();
    const dia = agora.getDay(); // 0 = Domingo, 1-6 = Segunda a Sábado
    const hora = agora.getHours();

    const aberto = dia === 0
        ? (hora >= 8 && hora < 14)
        : (hora >= 8 && hora < 20);

    if (aberto) {
        statusEl.textContent = `🟢 Abertas Agora (até ${dia === 0 ? "14h" : "20h"})`;
        statusEl.className = "badge-status aberto";
    } else {
        statusEl.textContent = "🔴 Fechadas no Momento";
        statusEl.className = "badge-status fechado";
    }
}

verificarHorarioFuncionamento();

// 6. OFERTAS E FILTROS
const ofertas = [
    { nome: "Arroz Branco Tipo 1 (5kg)", categoria: "mercearia", preco: "R$ 24,90", selo: "OFERTA", emoji: "🍚" },
    { nome: "Feijão Carioca (1kg)", categoria: "mercearia", preco: "R$ 6,99", selo: "ECONOMIA", emoji: "🫘" },
    { nome: "Alcatra Bovina Resfriada (kg)", categoria: "acougue", preco: "R$ 36,90", selo: "AÇOUGUE", emoji: "🥩" },
    { nome: "Peito de Frango sem Osso (kg)", categoria: "acougue", preco: "R$ 17,90", selo: "DESTAQUE", emoji: "🍗" },
    { nome: "Banana Prata Selecionada (kg)", categoria: "hortifruti", preco: "R$ 4,49", selo: "FRESCO", emoji: "🍌" },
    { nome: "Tomate Italiano (kg)", categoria: "hortifruti", preco: "R$ 5,99", selo: "HORTIFRÚTI", emoji: "🍅" },
    { nome: "Refrigerante Cola 2L", categoria: "bebidas", preco: "R$ 7,99", selo: "GELADO", emoji: "🥤" },
    { nome: "Sabão em Pó (1,6kg)", categoria: "bebidas", preco: "R$ 14,90", selo: "LIMPEZA", emoji: "🧼" }
];

let listaCompras = [];

function carregarOfertas(filtro = "todos") {
    const grid = document.getElementById("grid-ofertas");
    if (!grid) return;

    const lista = filtro === "todos"
        ? ofertas
        : ofertas.filter(item => item.categoria === filtro);

    grid.innerHTML = lista.map(item => `
        <div class="produto-card">
            <span class="produto-selo">${item.selo}</span>
            <div>
                <div class="produto-emoji">${item.emoji}</div>
                <span class="produto-cat">${item.categoria}</span>
                <h3>${item.nome}</h3>
            </div>
            <div>
                <div class="produto-preco">
                    <span>Oferta especial</span>
                    <strong>${item.preco}</strong>
                </div>
                <button class="btn-add-lista" onclick="adicionarItemLista('${item.nome} - ${item.preco}')">
                    + Adicionar à Lista
                </button>
            </div>
        </div>
    `).join("");
}

document.querySelectorAll(".filtro-btn").forEach(btn => {
    btn.addEventListener("click", function () {
        document.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("ativo"));
        this.classList.add("ativo");
        carregarOfertas(this.dataset.filtro);
    });
});

carregarOfertas();

// 7. LISTA PARA WHATSAPP
function adicionarItemLista(item) {
    listaCompras.push(item);
    atualizarListaUI();
}

function limparLista() {
    listaCompras = [];
    atualizarListaUI();
}

function atualizarListaUI() {
    const box = document.getElementById("box-lista-compras");
    const contador = document.getElementById("contador-lista");
    const resumo = document.getElementById("resumo-lista");

    if (listaCompras.length === 0) {
        box.style.display = "none";
    } else {
        box.style.display = "flex";
        contador.textContent = listaCompras.length;
        resumo.textContent = listaCompras.join("  •  ");
    }
}

function enviarListaWhatsApp(unidade) {
    const numero = unidade === "coqueiros" ? whatsappCoqueiros : whatsappDavidRabelo;
    const nomeUnidade = unidade === "coqueiros" ? "Coqueiros" : "David Rabelo";
    const texto = `Olá, Supermercado Soares (${nomeUnidade})! Gostaria de consultar estes itens:\n\n- ${listaCompras.join("\n- ")}`;
    window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
}

// 8. FORMULÁRIO DE CONTATO
const formContato = document.getElementById("form-contato");
if (formContato) {
    formContato.addEventListener("submit", function (e) {
        e.preventDefault();
        const nome = document.getElementById("contato-nome").value.trim();
        const unidade = document.getElementById("contato-unidade").value;
        const msg = document.getElementById("contato-mensagem").value.trim();

        const numero = unidade === "coqueiros" ? whatsappCoqueiros : whatsappDavidRabelo;
        const nomeUnidade = unidade === "coqueiros" ? "Coqueiros" : "David Rabelo";
        const texto = `Olá, Supermercado Soares (${nomeUnidade})! Meu nome é ${nome}.\n\n${msg}`;

        window.open(`https://wa.me/${numero}?text=${encodeURIComponent(texto)}`, "_blank", "noopener,noreferrer");
        formContato.reset();
    });
}

// 9. BOTÃO FLUTUANTE
const whatsFab = document.getElementById("whats-fab");
const whatsMenu = document.getElementById("whats-menu");
if (whatsFab && whatsMenu) {
    whatsFab.addEventListener("click", () => {
        whatsMenu.classList.toggle("aberto");
    });
}

// 10. CONSOLE
console.log("Supermercados Soares carregado com sucesso!");
console.log("Unidade Coqueiros: " + whatsappCoqueiros);
console.log("Unidade David Rabelo: " + whatsappDavidRabelo);