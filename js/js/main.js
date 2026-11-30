/**
 * Lógica da interface da Caju do Mar.
 * Separação de responsabilidades: dados em data.js, comportamento aqui.
 */

const $ = (seletor) => document.querySelector(seletor);
const $$ = (seletor) => Array.from(document.querySelectorAll(seletor));

/* Utilitários ------------------------------------------------------------- */

function criarLinkWhatsApp(mensagem) {
  return `https://wa.me/${configuracao.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}

function mostrarToast(mensagem) {
  const toast = $("#toast");
  toast.textContent = mensagem;
  toast.classList.add("toast--visivel");

  clearTimeout(toast.temporizador);
  toast.temporizador = setTimeout(() => {
    toast.classList.remove("toast--visivel");
  }, 3000);
}

function copiarTexto(texto) {
  if (navigator.clipboard && window.isSecureContext) {
    return navigator.clipboard.writeText(texto);
  }

  const area = document.createElement("textarea");
  area.value = texto;
  area.setAttribute("readonly", "");
  area.style.position = "absolute";
  area.style.left = "-9999px";
  document.body.appendChild(area);
  area.select();
  document.execCommand("copy");
  document.body.removeChild(area);
  return Promise.resolve();
}

/* Menu -------------------------------------------------------------------- */

function configurarMenu() {
  const botao = $(".botao-menu");
  const menu = $("#menu-principal");

  botao.addEventListener("click", () => {
    const aberto = botao.getAttribute("aria-expanded") === "true";
    botao.setAttribute("aria-expanded", String(!aberto));
    menu.classList.toggle("menu--aberto", !aberto);
    botao.setAttribute("aria-label", !aberto ? "Fechar menu de navegação" : "Abrir menu de navegação");
  });

  $$("#menu-principal a").forEach((link) => {
    link.addEventListener("click", () => {
      botao.setAttribute("aria-expanded", "false");
      menu.classList.remove("menu--aberto");
    });
  });
}

/* Sabores ----------------------------------------------------------------- */

function criarArteSabor(sabor) {
  return `
    <svg class="sabor-card__arte" role="img" aria-labelledby="arte-${sabor.nome}">
      <title id="arte-${sabor.nome}">Ilustração de sorvete de ${sabor.nome}</title>
      <circle cx="48" cy="52" r="34" fill="${sabor.cor}" />
      <path d="M28 78l20 30 20-30Z" fill="var(--cor-destaque)" />
      <path d="M48 12c10 0 18 8 18 18" stroke="var(--cor-apoio-verde)" stroke-width="6" fill="none" stroke-linecap="round" />
    </svg>
  `;
}

function renderizarSabores() {
  const grade = $("#grade-sabores");
  const busca = $("#busca-sabor").value.trim().toLowerCase();
  const categoriaAtiva = $(".chip[aria-pressed='true']").dataset.categoria;

  const filtrados = sabores.filter((sabor) => {
    const combinaCategoria = categoriaAtiva === "todos" || sabor.categoria === categoriaAtiva;
    const combinaBusca = sabor.nome.toLowerCase().includes(busca);
    return combinaCategoria && combinaBusca;
  });

  grade.innerHTML = filtrados
    .map(
      (sabor) => `
      <article class="sabor-card" style="--cor-fruta:${sabor.cor}">
        ${criarArteSabor(sabor)}
        <h3>${sabor.nome}</h3>
        <p>${sabor.descricao}</p>
        <div class="sabor-card__tags">
          <span class="selo selo--amarelo">${sabor.tag}</span>
          <span class="selo selo--verde">Artesanal</span>
          <span class="selo selo--rosa">Sem corantes</span>
        </div>
        <p class="sabor-card__formatos">Disponível em: ${sabor.formatos.join(", ")}.</p>
      </article>
    `
    )
    .join("");

  $("#resultado-busca").textContent = filtrados.length
    ? `${filtrados.length} sabor(es) encontrado(s).`
    : "Nenhum sabor encontrado. Tente outro nome ou categoria.";
}

function configurarFiltros() {
  $$(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      $$(".chip").forEach((item) => item.setAttribute("aria-pressed", "false"));
      chip.setAttribute("aria-pressed", "true");
      renderizarSabores();
    });
  });

  $("#busca-sabor").addEventListener("input", renderizarSabores);
}

/* Cupons ------------------------------------------------------------------ */

function obterDiaAtualFortaleza() {
  const formatador = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Fortaleza",
    weekday: "short"
  });

  const dias = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  return dias.indexOf(formatador.format(new Date()));
}

function criarAcoesCupom(cupom, ativo) {
  if (!ativo) {
    return `<p class="cupom-card__regras">Disponível na ${nomeDia(cupom.dia).toLowerCase()}.</p>`;
  }

  return `
    <div class="cupom-ativo__acoes">
      <button class="botao botao--primario" type="button" data-copiar="${cupom.codigo}">Copiar código</button>
      <a class="botao botao--secundario" href="${criarLinkWhatsApp(configuracao.mensagemCupom.replace("{codigo}", cupom.codigo))}" target="_blank" rel="noopener">Usar no delivery</a>
      <button class="botao botao--fantasma" type="button" data-compartilhar="${cupom.codigo}">Compartilhar</button>
    </div>
  `;
}

function nomeDia(indice) {
  return ["Domingo", "Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado"][indice];
}

function renderizarCupomHero(cupom) {
  $("#cupom-hero").innerHTML = `
    <strong>Cupom de hoje: ${cupom.nome}</strong>
    <p>Ganhe ${cupom.desconto} com o código <strong>${cupom.codigo}</strong>.</p>
  `;
}

function renderizarCupomAtivo(cupom) {
  $("#cupom-ativo").innerHTML = `
    <div class="cupom-ativo__topo">
      <div>
        <span class="selo selo--amarelo">${nomeDia(cupom.dia)}</span>
        <h3>${cupom.nome}</h3>
        <p>${cupom.regras}</p>
      </div>
      <p class="cupom-ativo__desconto">${cupom.desconto}</p>
    </div>
    <p class="cupom-card__codigo">${cupom.codigo}</p>
    ${criarAcoesCupom(cupom, true)}
    <p class="cupom-ativo__regras">Expira em <strong id="contagem-cupom"></strong>.</p>
  `;

  iniciarContagem();
}

function renderizarCarrosselCupons(diaAtual) {
  $("#carrossel-cupons").innerHTML = cupons
    .map((cupom) => {
      const ativo = cupom.dia === diaAtual;
      const bloqueado = cupom.dia > diaAtual;

      return `
        <article class="cupom-card ${ativo ? "cupom-card--ativo" : ""} ${bloqueado ? "cupom-card--bloqueado" : ""}">
          <span class="selo selo--amarelo">${nomeDia(cupom.dia)}</span>
          <h3>${cupom.nome}</h3>
          <p>${cupom.desconto} de desconto</p>
          <span class="cupom-card__codigo">${cupom.codigo}</span>
          ${criarAcoesCupom(cupom, ativo)}
        </article>
      `;
    })
    .join("");
}

function iniciarContagem() {
  const elemento = $("#contagem-cupom");
  if (!elemento) return;

  function atualizar() {
    const agora = new Date(
      new Date().toLocaleString("en-US", { timeZone: "America/Fortaleza" })
    );
    const meiaNoite = new Date(agora);
    meiaNoite.setHours(24, 0, 0, 0);

    const restante = meiaNoite - agora;
    const horas = String(Math.floor(restante / 3600000)).padStart(2, "0");
    const minutos = String(Math.floor((restante % 3600000) / 60000)).padStart(2, "0");
    const segundos = String(Math.floor((restante % 60000) / 1000)).padStart(2, "0");

    elemento.textContent = `${horas}:${minutos}:${segundos}`;
  }

  atualizar();
  setInterval(atualizar, 1000);
}

function configurarAcoesCupom() {
  document.addEventListener("click", async (evento) => {
    const copiar = evento.target.closest("[data-copiar]");
    const compartilhar = evento.target.closest("[data-compartilhar]");

    if (copiar) {
      await copiarTexto(copiar.dataset.copiar);
      mostrarToast(`Código ${copiar.dataset.copiar} copiado!`);
      abrirModalCupom(copiar.dataset.copiar);
    }

    if (compartilhar) {
      const codigo = compartilhar.dataset.compartilhar;
      const texto = `Use o cupom ${codigo} na Caju do Mar!`;

      if (navigator.share) {
        try {
          await navigator.share({ title: "Cupom Caju do Mar", text: texto });
        } catch {
          await copiarTexto(texto);
          mostrarToast("Texto do cupom copiado!");
        }
      } else {
        await copiarTexto(texto);
        mostrarToast("Texto do cupom copiado!");
      }
    }
  });
}

function configurarCarrossel() {
  const carrossel = $("#carrossel-cupons");

  $$("[data-carrossel]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const direcao = botao.dataset.carrossel === "proximo" ? 1 : -1;
      carrossel.scrollBy({ left: direcao * 320, behavior: "smooth" });
    });
  });
}

/* Modal ------------------------------------------------------------------- */

let ultimoFocado = null;

function abrirModalCupom(codigo) {
  const modal = $("#modal-cupom");
  ultimoFocado = document.activeElement;
  $("#modal-conteudo").textContent = `Cupom ${codigo} revelado! Use-o no delivery ou apresente na loja, conforme as regras do dia.`;
  modal.hidden = false;
  $("#fechar-modal").focus();
}

function fecharModal() {
  const modal = $("#modal-cupom");
  modal.hidden = true;

  if (ultimoFocado) {
    ultimoFocado.focus();
  }
}

function configurarModal() {
  $("#fechar-modal").addEventListener("click", fecharModal);

  $("#modal-cupom").addEventListener("click", (evento) => {
    if (evento.target === $("#modal-cupom")) {
      fecharModal();
    }
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && !$("#modal-cupom").hidden) {
      fecharModal();
    }

    if (evento.key === "Tab" && !$("#modal-cupom").hidden) {
      const focaveis = $$("#modal-cupom button, #modal-cupom a");
      const primeiro = focaveis[0];
      const ultimo = focaveis[focaveis.length - 1];

      if (evento.shiftKey && document.activeElement === primeiro) {
        evento.preventDefault();
        ultimo.focus();
      } else if (!evento.shiftKey && document.activeElement === ultimo) {
        evento.preventDefault();
        primeiro.focus();
      }
    }
  });
}

/* Conteúdos editáveis ----------------------------------------------------- */

function renderizarCanais() {
  $("#grade-canais").innerHTML = canais
    .map(
      (canal) => `
      <article class="card">
        <span aria-hidden="true" style="font-size:2rem">${canal.icone}</span>
        <h3>${canal.titulo}</h3>
        <p>${canal.descricao}</p>
        <a class="botao botao--fantasma" href="${canal.botao.destino}">${canal.botao.texto}</a>
      </article>
    `
    )
    .join("");

  $("#lista-carrinhos").innerHTML = carrinhos.map((item) => `<li>${item}</li>`).join("");
  $("#lista-revendas").innerHTML = revendas.map((item) => `<li>${item}</li>`).join("");
}

function renderizarDepoimentos() {
  $("#depoimentos").innerHTML = depoimentos
    .map(
      (item) => `
      <blockquote class="depoimento">
        <p>“${item.texto}”</p>
        <footer><strong>${item.nome}</strong></footer>
      </blockquote>
    `
    )
    .join("");
}

function renderizarAcordeao() {
  $("#acordeao").innerHTML = perguntasFrequentes
    .map(
      (item, indice) => `
      <div class="acordeao__item">
        <h3>
          <button class="acordeao__botao" type="button" aria-expanded="false" aria-controls="faq-${indice}">
            ${item.pergunta}
            <span aria-hidden="true">+</span>
          </button>
        </h3>
        <div class="acordeao__conteudo" id="faq-${indice}" hidden>
          <p>${item.resposta}</p>
        </div>
      </div>
    `
    )
    .join("");

  $$(".acordeao__botao").forEach((botao) => {
    botao.addEventListener("click", () => {
      const painel = document.getElementById(botao.getAttribute("aria-controls"));
      const aberto = botao.getAttribute("aria-expanded") === "true";

      botao.setAttribute("aria-expanded", String(!aberto));
      painel.hidden = aberto;
      botao.querySelector("span").textContent = aberto ? "+" : "−";
    });
  });
}

/* Formulário -------------------------------------------------------------- */

function configurarFormulario() {
  const formulario = $("#formulario-revendedor");

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = $("#nome").value.trim();
    const telefone = $("#telefone").value.trim();
    const cidade = $("#cidade").value.trim();
    let valido = true;

    function validar(campo, erro, mensagem) {
      $(`#erro-${campo}`).textContent = mensagem;
      if (mensagem) valido = false;
    }

    validar("nome", "erro-nome", nome.length < 2 ? "Informe seu nome completo." : "");
    validar("telefone", "erro-telefone", telefone.replace(/\D/g, "").length < 10 ? "Informe um WhatsApp válido." : "");
    validar("cidade", "erro-cidade", cidade.length < 2 ? "Informe sua cidade." : "");

    if (!valido) {
      mostrarToast("Revise os campos destacados.");
      return;
    }

    const mensagem = `${configuracao.mensagemRevendedor}\nNome: ${nome}\nWhatsApp: ${telefone}\nCidade: ${cidade}`;
    window.open(criarLinkWhatsApp(mensagem), "_blank", "noopener");
    mostrarToast("Interesse registrado! Abrimos o WhatsApp para você.");
    formulario.reset();
  });
}

/* Inicialização ------------------------------------------------------------ */

function iniciar() {
  configurarMenu();
  configurarFiltros();
  renderizarSabores();

  const diaAtual = obterDiaAtualFortaleza();
  const cupomHoje = cupons.find((cupom) => cupom.dia === diaAtual);

  renderizarCupomHero(cupomHoje);
  renderizarCupomAtivo(cupomHoje);
  renderizarCarrosselCupons(diaAtual);
  configurarAcoesCupom();
  configurarCarrossel();
  configurarModal();
  renderizarCanais();
  renderizarDepoimentos();
  renderizarAcordeao();
  configurarFormulario();

  $("#botao-whatsapp-delivery").href = criarLinkWhatsApp(configuracao.mensagemDelivery);
  $("#botao-whatsapp-flutuante").href = criarLinkWhatsApp(configuracao.mensagemDelivery);
  $("#ano-atual").textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", iniciar);