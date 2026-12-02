// =====================================
// SUPERMERCADOS SOARES
// STATUS AUTOMÁTICO DE FUNCIONAMENTO
// =====================================

const EMAIL_CURRICULOS = "jbsupermercado.bh@gmail.com";

function atualizarStatusLoja() {
    const status = document.getElementById("status-loja");
    if (!status) return;

    // Usa o horário local do navegador.
    const agora = new Date();
    const dia = agora.getDay(); // 0 = domingo
    const minutos = agora.getHours() * 60 + agora.getMinutes();

    const horarioAbertura = 8 * 60; // 08:00
    const horarioFechamento = (dia === 0 ? 14 : 20) * 60; // Domingo 14:00; demais dias 20:00

    const aberto = minutos >= horarioAbertura && minutos < horarioFechamento;

    status.classList.remove("aberto", "fechado");

    if (aberto) {
        status.textContent = "● Aberto agora";
        status.classList.add("aberto");
    } else {
        status.textContent = "● Fechado no momento";
        status.classList.add("fechado");
    }
}

// Inicializa depois que o HTML estiver pronto.
function iniciarSiteSoares() {
    atualizarStatusLoja();

    // Atualiza novamente a cada minuto.
    setInterval(atualizarStatusLoja, 60 * 1000);

    const copyright = document.getElementById("texto-copyright");
    if (copyright) {
        copyright.textContent =
            `© ${new Date().getFullYear()} Supermercados Soares. Todos os direitos reservados.`;
    }

    const botaoWhats = document.getElementById("whats-fab");
    const menuWhats = document.getElementById("whats-menu");

    if (botaoWhats && menuWhats) {
        botaoWhats.addEventListener("click", () => {
            menuWhats.classList.toggle("aberto");
        });
    }

    const linksNavegacao = document.querySelectorAll('nav a[href^="#"]');
    const secoes = document.querySelectorAll("main section[id]");

    if ("IntersectionObserver" in window) {
        const observador = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    linksNavegacao.forEach((link) => {
                        link.classList.toggle(
                            "ativo",
                            link.getAttribute("href") === `#${entrada.target.id}`
                        );
                    });
                }
            });
        }, { threshold: 0.35 });

        secoes.forEach((secao) => observador.observe(secao));
    }

    // Copia o endereço das unidades.
    window.copiarEndereco = function(endereco, botao) {
        if (!navigator.clipboard) {
            window.prompt("Copie o endereço:", endereco);
            return;
        }

        navigator.clipboard.writeText(endereco)
            .then(() => {
                const textoOriginal = botao ? botao.textContent : "";
                if (botao) {
                    botao.textContent = "✓ Endereço copiado!";
                    setTimeout(() => {
                        botao.textContent = textoOriginal;
                    }, 1800);
                }
            })
            .catch(() => window.prompt("Copie o endereço:", endereco));
    };

    // Formulário de currículo, caso esteja presente na página.
    const formularioCurriculo = document.getElementById("form-curriculo");
    if (formularioCurriculo) {
        formularioCurriculo.addEventListener("submit", (evento) => {
            evento.preventDefault();

            if (!formularioCurriculo.checkValidity()) {
                formularioCurriculo.reportValidity();
                return;
            }

            const nomeCampo = document.getElementById("curriculo-nome");
            const telefoneCampo = document.getElementById("curriculo-telefone");
            const arquivoCampo = document.getElementById("curriculo-arquivo");

            const nome = nomeCampo ? nomeCampo.value.trim() : "";
            const telefone = telefoneCampo ? telefoneCampo.value.trim() : "";
            const arquivo = arquivoCampo && arquivoCampo.files
                ? arquivoCampo.files[0]
                : null;

            if (!arquivo) {
                alert("Selecione seu currículo antes de continuar.");
                return;
            }

            if (!/\.(pdf|doc|docx)$/i.test(arquivo.name)) {
                alert("Anexe o currículo em formato PDF, DOC ou DOCX.");
                return;
            }

            const assunto = encodeURIComponent("Envio de currículo - Supermercados Soares");
            const corpo = encodeURIComponent(
                `Olá! Gostaria de enviar meu currículo para o Supermercados Soares.\n\n` +
                `Nome: ${nome}\n` +
                `Telefone/WhatsApp: ${telefone}\n` +
                `Arquivo selecionado: ${arquivo.name}\n\n` +
                `Estou anexando meu currículo a este e-mail.\n\nAtenciosamente,\n${nome}`
            );

            window.location.href =
                `mailto:${EMAIL_CURRICULOS}?subject=${assunto}&body=${corpo}`;

            alert(
                "Seu aplicativo de e-mail será aberto. Não se esqueça de anexar o arquivo do currículo antes de enviar."
            );
        });
    }
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarSiteSoares);
} else {
    iniciarSiteSoares();
}
