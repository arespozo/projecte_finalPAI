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

  const campNom = document.getElementById("nom-contacte");
  const campCorreu = document.getElementById("correu-contacte");
  const campMissatge = document.getElementById("missatge-contacte");

  const mostrarError = (camp, idError, missatge) => {
    const contenidor = camp.closest(".camp-form");
    const spanError = document.getElementById(idError);
    contenidor.classList.toggle("camp-error", Boolean(missatge));
    spanError.textContent = missatge;
    camp.setAttribute("aria-invalid", missatge ? "true" : "false");
    return !missatge;
  };

  const capitalitzarNom = (text) =>
    text.trim().split(/\s+/).filter(Boolean).map((paraula) =>
      paraula.charAt(0).toUpperCase() + paraula.slice(1).toLowerCase()
    ).join(" ");

  const validarNom = () => {
    const nom = campNom.value.trim();
    campNom.value = capitalitzarNom(nom);
    if (nom.length === 0) {
      return mostrarError(campNom, "error-nom-contacte", "Escriu el teu nom.");
    }
    if (capitalitzarNom(nom).indexOf(" ") === -1) {
      return mostrarError(campNom, "error-nom-contacte", "Escriu almenys el nom i un cognom.");
    }
    return mostrarError(campNom, "error-nom-contacte", "");
  };

  const validarCorreu = () => {
    const correu = campCorreu.value.trim();
    campCorreu.value = correu;
    const posicioArrova = correu.indexOf("@");
    const nombreArroves = correu.split("@").length - 1;
    const domini = posicioArrova !== -1 ? correu.slice(posicioArrova + 1) : "";

    if (!correu) {
      return mostrarError(campCorreu, "error-correu-contacte", "Escriu el teu correu electrònic.");
    }
    if (nombreArroves !== 1 || posicioArrova === 0 || posicioArrova === correu.length - 1) {
      return mostrarError(campCorreu, "error-correu-contacte", "El correu ha de contenir una sola @.");
    }
    if (domini.indexOf(".") === -1 || domini.startsWith(".") || domini.endsWith(".")) {
      return mostrarError(campCorreu, "error-correu-contacte", "El domini ha d'incloure un punt.");
    }
    return mostrarError(campCorreu, "error-correu-contacte", "");
  };

  const validarMissatge = () => {
    if (campMissatge.value.trim().length < 10) {
      return mostrarError(
        campMissatge,
        "error-missatge-contacte",
        "Descriu la consulta amb almenys 10 caràcters."
      );
    }
    return mostrarError(campMissatge, "error-missatge-contacte", "");
  };

  campNom.addEventListener("blur", validarNom);
  campCorreu.addEventListener("blur", validarCorreu);
  campMissatge.addEventListener("blur", validarMissatge);

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const nomValid = validarNom();
    const correuValid = validarCorreu();
    const missatgeValid = validarMissatge();

    if (!nomValid || !correuValid || !missatgeValid) {
      estat.textContent = "Revisa els camps marcats abans d'enviar la proposta.";
      estat.className = "estat-formulari error";
      const primerCamp = form.querySelector('[aria-invalid="true"]');
      if (primerCamp) primerCamp.focus();
      return;
    }

    const nom = campNom.value;
    form.reset();
    estat.className = "estat-formulari correcte";
    estat.textContent = `Gràcies, ${nom}. La proposta de seguretat viària s'ha registrat en local.`;

    form.querySelectorAll('[aria-invalid]').forEach((camp) => {
      camp.removeAttribute("aria-invalid");
    });
  });

  form.addEventListener("reset", () => {
    estat.textContent = "";
    estat.className = "estat-formulari";
    form.querySelectorAll(".camp-form").forEach((contenidor) => {
      contenidor.classList.remove("camp-error");
    });
    form.querySelectorAll(".missatge-camp").forEach((error) => {
      error.textContent = "";
    });
    form.querySelectorAll("input, textarea").forEach((camp) => {
      camp.removeAttribute("aria-invalid");
    });
  });
}