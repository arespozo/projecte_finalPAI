// ============================================================================
// INTERACTIVITAT DEL PORTAL - PART 4 (SEGURETAT VIÀRIA) - js/app.js
// ============================================================================

document.addEventListener("DOMContentLoaded", () => {
  configurarMenuMobil();
  configurarNavegacioActiva();
  configurarFiltreRecursos();
  configurarAcordioFAQ();
  configurarFormulariContacte();
});

/**
 * Alterna el menú de navegació en pantalles petites.
 */
function configurarMenuMobil() {
  const botoMenu = document.getElementById("btn-menu-mobil");
  const nav = document.getElementById("navegacio-principal");

  if (!botoMenu || !nav) return;

  botoMenu.addEventListener("click", () => {
    const estaObert = nav.classList.toggle("oberta");
    botoMenu.setAttribute("aria-expanded", String(estaObert));
  });

  nav.querySelectorAll("a").forEach((enllac) => {
    enllac.addEventListener("click", () => {
      nav.classList.remove("oberta");
      botoMenu.setAttribute("aria-expanded", "false");
    });
  });
}

/**
 * Marca com a actiu l'enllaç de navegació seleccionat.
 */
function configurarNavegacioActiva() {
  const enllacos = document.querySelectorAll(".enllac-nav");

  enllacos.forEach((enllac) => {
    enllac.addEventListener("click", () => {
      enllacos.forEach((item) => item.classList.remove("actiu"));
      enllac.classList.add("actiu");
    });
  });
}

/**
 * Filtra les fitxes de recursos segons la categoria de seguretat viària.
 */
function configurarFiltreRecursos() {
  const botonsFiltre = document.querySelectorAll(".btn-filtre");
  const fitxes = document.querySelectorAll(".fitxa-recurs");

  if (botonsFiltre.length === 0 || fitxes.length === 0) return;

  botonsFiltre.forEach((boto) => {
    boto.addEventListener("click", () => {
      const categoria = boto.dataset.categoria;

      botonsFiltre.forEach((b) => b.classList.remove("actiu"));
      boto.classList.add("actiu");

      fitxes.forEach((fitxa) => {
        const coincideix = categoria === "tots" || fitxa.dataset.categoria === categoria;
        fitxa.style.display = coincideix ? "" : "none";
      });
    });
  });
}

/**
 * Desplega o plega les respostes de la secció de preguntes freqüents.
 */
function configurarAcordioFAQ() {
  const preguntes = document.querySelectorAll(".pregunta-faq");

  preguntes.forEach((botoPregunta) => {
    botoPregunta.addEventListener("click", () => {
      const resposta = botoPregunta.nextElementSibling;
      if (!resposta) return;

      const estaDesplegada = !resposta.hasAttribute("hidden");
      if (estaDesplegada) {
        resposta.setAttribute("hidden", "");
        botoPregunta.setAttribute("aria-expanded", "false");
      } else {
        resposta.removeAttribute("hidden");
        botoPregunta.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/**
 * Valida i mostra confirmació en enviar el formulari de participació.
 */
function configurarFormulariContacte() {
  const form = document.getElementById("form-contacte");
  const estat = document.getElementById("estat-formulari");

  if (!form || !estat) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nom = document.getElementById("nom-contacte")?.value.trim() || "";
    const correu = document.getElementById("correu-contacte")?.value.trim() || "";
    const missatge = document.getElementById("missatge-contacte")?.value.trim() || "";

    if (!nom || !correu.includes("@") || !missatge) {
      estat.textContent = "Cal omplir el nom, un correu vàlid i el missatge.";
      return;
    }

    estat.textContent = `Gràcies, ${nom}. La proposta de seguretat viària s'ha registrat en local.`;
    form.reset();
  });
}