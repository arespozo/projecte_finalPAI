const SIGNES_ESPECIALS = ["!", "@", "#", "$", "%", "&", "?"];
const DÍGITS = "0123456789";

const formulari = document.getElementById("formulari-registre");
const campNom = document.getElementById("nom-cognoms");
const campEdat = document.getElementById("rang-edat");
const campCp = document.getElementById("codi-postal");
const campCorreu = document.getElementById("correu");
const campContrasenya = document.getElementById("contrasenya");
const campConfirmacio = document.getElementById("confirmacio");
const campPrivacitat = document.getElementById("privacitat");
const btnEnviar = document.getElementById("btn-enviar");
const seccioResum = document.getElementById("resum-enviament");

// Ordre seqüencial dels camps per validar progressivament i impedir avançar
const sequenciaCamps = [
  campNom,
  campEdat,
  campCp,
  campCorreu,
  campContrasenya,
  campConfirmacio,
  campPrivacitat
];

/**
 * Comprova si un caràcter és un dígit numèric sense fer servir regex.
 */
function esDigit(caracter) {
  return DÍGITS.indexOf(caracter) !== -1;
}

/**
 * Comprova si un caràcter és majúscula (incloent-hi accents bàsics).
 */
function esMajuscula(caracter) {
  return caracter !== caracter.toLowerCase() && caracter === caracter.toUpperCase();
}

/**
 * Comprova si un caràcter és minúscula (incloent-hi accents bàsics).
 */
function esMinuscula(caracter) {
  return caracter !== caracter.toUpperCase() && caracter === caracter.toLowerCase();
}

/**
 * Posa en majúscula la primera lletra de cada paraula i minúscula la resta de cada paraula.
 */
function capitalitzarParaules(text) {
  const net = text.trim();
  if (net === "") {
    return "";
  }
  const paraules = net.split(" ");
  const resultat = [];

  for (let i = 0; i < paraules.length; i++) {
    const paraula = paraules[i];
    if (paraula.length > 0) {
      const primera = paraula.charAt(0).toUpperCase();
      const resta = paraula.slice(1).toLowerCase();
      resultat.push(primera + resta);
    }
  }
  return resultat.join(" ");
}

/**
 * Mostra o neteja l'estat d'error d'un camp concret.
 */
function actualitzarEstatCamp(element, idError, missatgeError) {
  const contenidor = element.closest(".camp");
  const spanError = document.getElementById(idError);

  if (missatgeError) {
    contenidor.classList.add("camp-error");
    spanError.textContent = missatgeError;
    return false;
  }

  contenidor.classList.remove("camp-error");
  spanError.textContent = "";
  return true;
}

/**
 * Habilita o deshabilita el següent element de la seqüència.
 */
function actualitzarDisponibilitatSeguent(indexActual, esValid) {
  if (indexActual + 1 < sequenciaCamps.length) {
    const seguent = sequenciaCamps[indexActual + 1];
    seguent.disabled = !esValid;

    // Si es fa servir contrasenya o confirmació, també actualitza el botó de visibilitat
    const botoVisibilitat = document.querySelector(`.btn-visibilitat[data-objectiu="${seguent.id}"]`);
    if (botoVisibilitat) {
      botoVisibilitat.disabled = !esValid;
    }

    if (!esValid) {
      netejarAPartirDe(indexActual + 1);
    }
  }
  btnEnviar.disabled = !validarTot(true);
}

/**
 * Reinicia els camps posteriors si l'usuari canvia un camp anterior a un estat no vàlid.
 */
function netejarAPartirDe(indexInici) {
  for (let i = indexInici; i < sequenciaCamps.length; i++) {
    const el = sequenciaCamps[i];
    el.disabled = true;
    if (el.type === "checkbox") {
      el.checked = false;
    } else {
      el.value = "";
    }
    const contenidor = el.closest(".camp");
    if (contenidor) {
      contenidor.classList.remove("camp-error");
      const spanError = contenidor.querySelector(".missatge-error");
      if (spanError) {
        spanError.textContent = "";
      }
    }
    const botoVisibilitat = document.querySelector(`.btn-visibilitat[data-objectiu="${el.id}"]`);
    if (botoVisibilitat) {
      botoVisibilitat.disabled = true;
      botoVisibilitat.textContent = "Mostrar";
      el.type = "password";
    }
  }
}

function validarNom() {
  const formatat = capitalitzarParaules(campNom.value);
  campNom.value = formatat;

  const parts = formatat.split(" ").filter(function (p) {
    return p.length > 0;
  });

  if (parts.length < 2) {
    return actualitzarEstatCamp(campNom, "error-nom", "Introdueix almenys nom i un cognom.");
  }

  for (let i = 0; i < formatat.length; i++) {
    const c = formatat.charAt(i);
    if (esDigit(c)) {
      return actualitzarEstatCamp(campNom, "error-nom", "El nom i cognoms no poden contenir números.");
    }
  }

  return actualitzarEstatCamp(campNom, "error-nom", "");
}

function validarEdat() {
  if (campEdat.value === "") {
    return actualitzarEstatCamp(campEdat, "error-edat", "Has de seleccionar un rang d'edat.");
  }
  return actualitzarEstatCamp(campEdat, "error-edat", "");
}

function validarCodiPostal() {
  const valor = campCp.value.trim();
  campCp.value = valor;

  if (valor.length !== 5) {
    return actualitzarEstatCamp(campCp, "error-cp", "El codi postal ha de tenir exactament 5 dígits.");
  }

  for (let i = 0; i < valor.length; i++) {
    if (!esDigit(valor.charAt(i))) {
      return actualitzarEstatCamp(campCp, "error-cp", "Només es permeten dígits numèrics (0-9).");
    }
  }

  return actualitzarEstatCamp(campCp, "error-cp", "");
}

function validarCorreu() {
  const valor = campCorreu.value.trim();
  campCorreu.value = valor;

  if (valor === "" || valor.indexOf(" ") !== -1) {
    return actualitzarEstatCamp(campCorreu, "error-correu", "Introdueix un correu electrònic vàlid sense espais.");
  }

  const primeraArrova = valor.indexOf("@");
  const ultimaArrova = valor.lastIndexOf("@");

  if (primeraArrova === -1 || primeraArrova !== ultimaArrova) {
    return actualitzarEstatCamp(campCorreu, "error-correu", "Cal que hi hagi exactament una sola @.");
  }

  if (primeraArrova === 0 || ultimaArrova === valor.length - 1) {
    return actualitzarEstatCamp(campCorreu, "error-correu", "La posició de la @ no és vàlida.");
  }

  const domini = valor.slice(primeraArrova + 1);
  if (domini.indexOf(".") === -1 || domini.startsWith(".") || domini.endsWith(".")) {
    return actualitzarEstatCamp(campCorreu, "error-correu", "Cal incloure almenys un punt (.) després de la @.");
  }

  return actualitzarEstatCamp(campCorreu, "error-correu", "");
}

function validarContrasenya() {
  const valor = campContrasenya.value;

  if (valor.length < 8) {
    return actualitzarEstatCamp(campContrasenya, "error-contrasenya", "La contrasenya ha de tenir almenys 8 caràcters.");
  }

  let teMajuscula = false;
  let teMinuscula = false;
  let comptadorDigits = 0;
  let teEspecial = false;

  for (let i = 0; i < valor.length; i++) {
    const c = valor.charAt(i);
    if (esMajuscula(c)) {
      teMajuscula = true;
    }
    if (esMinuscula(c)) {
      teMinuscula = true;
    }
    if (esDigit(c)) {
      comptadorDigits++;
    }
    if (SIGNES_ESPECIALS.indexOf(c) !== -1) {
      teEspecial = true;
    }
  }

  if (!teMajuscula || !teMinuscula || comptadorDigits < 2 || !teEspecial) {
    return actualitzarEstatCamp(
      campContrasenya,
      "error-contrasenya",
      "Cal incloure 1 majúscula, 1 minúscula, almenys 2 dígits i 1 signe especial (!, @, #, $, %, &, ?)."
    );
  }

  return actualitzarEstatCamp(campContrasenya, "error-contrasenya", "");
}

function validarConfirmacio() {
  if (campConfirmacio.value === "") {
    return actualitzarEstatCamp(campConfirmacio, "error-confirmacio", "Confirma la contrasenya.");
  }
  if (campConfirmacio.value !== campContrasenya.value) {
    return actualitzarEstatCamp(campConfirmacio, "error-confirmacio", "Les contrasenyes no coincideixen.");
  }
  return actualitzarEstatCamp(campConfirmacio, "error-confirmacio", "");
}

function validarPrivacitat() {
  if (!campPrivacitat.checked) {
    return actualitzarEstatCamp(campPrivacitat, "error-privacitat", "Has d'acceptar la privacitat per continuar.");
  }
  return actualitzarEstatCamp(campPrivacitat, "error-privacitat", "");
}

/**
 * Executa la validació d'un camp segons el seu índex.
 */
function validarCampPerIndex(index) {
  switch (index) {
    case 0:
      return validarNom();
    case 1:
      return validarEdat();
    case 2:
      return validarCodiPostal();
    case 3:
      return validarCorreu();
    case 4:
      return validarContrasenya();
    case 5:
      return validarConfirmacio();
    case 6:
      return validarPrivacitat();
    default:
      return false;
  }
}

/**
 * Comprova tots els camps; si modeSilencios és true, no reescriu missatges si estan deshabilitats.
 */
function validarTot(modeSilencios) {
  let totCorrecte = true;
  for (let i = 0; i < sequenciaCamps.length; i++) {
    const el = sequenciaCamps[i];
    if (modeSilencios && el.disabled) {
      totCorrecte = false;
      continue;
    }
    const esValid = validarCampPerIndex(i);
    if (!esValid) {
      totCorrecte = false;
    }
  }
  return totCorrecte;
}

// Esdeveniments progressius per camp
campNom.addEventListener("blur", function () {
  const ok = validarNom();
  actualitzarDisponibilitatSeguent(0, ok);
});

campEdat.addEventListener("change", function () {
  const ok = validarEdat();
  actualitzarDisponibilitatSeguent(1, ok);
});

campCp.addEventListener("blur", function () {
  const ok = validarCodiPostal();
  actualitzarDisponibilitatSeguent(2, ok);
});

campCorreu.addEventListener("blur", function () {
  const ok = validarCorreu();
  actualitzarDisponibilitatSeguent(3, ok);
});

campContrasenya.addEventListener("blur", function () {
  const ok = validarContrasenya();
  actualitzarDisponibilitatSeguent(4, ok);
});

campConfirmacio.addEventListener("blur", function () {
  const ok = validarConfirmacio();
  actualitzarDisponibilitatSeguent(5, ok);
});

campPrivacitat.addEventListener("change", function () {
  const ok = validarPrivacitat();
  actualitzarDisponibilitatSeguent(6, ok);
});

// Botons mostrar / amagar contrasenya i confirmació
const botonsVisibilitat = document.querySelectorAll(".btn-visibilitat");
for (let i = 0; i < botonsVisibilitat.length; i++) {
  botonsVisibilitat[i].addEventListener("click", function () {
    const idCamp = this.getAttribute("data-objectiu");
    const inputPass = document.getElementById(idCamp);
    if (inputPass.type === "password") {
      inputPass.type = "text";
      this.textContent = "Amagar";
    } else {
      inputPass.type = "password";
      this.textContent = "Mostrar";
    }
  });
}

// Enviament del formulari
formulari.addEventListener("submit", function (event) {
  event.preventDefault();

  // Habilitem per comprovar tot en cas d'enviament directe
  let primerErrorIndex = -1;
  for (let i = 0; i < sequenciaCamps.length; i++) {
    if (sequenciaCamps[i].disabled && primerErrorIndex === -1) {
      sequenciaCamps[i].disabled = false;
    }
    if (!sequenciaCamps[i].disabled) {
      const ok = validarCampPerIndex(i);
      if (!ok && primerErrorIndex === -1) {
        primerErrorIndex = i;
      }
    }
  }

  if (primerErrorIndex !== -1) {
    // Tornem a bloquejar els camps posteriors al primer error
    for (let i = primerErrorIndex + 1; i < sequenciaCamps.length; i++) {
      sequenciaCamps[i].disabled = true;
    }
    sequenciaCamps[primerErrorIndex].focus();
    seccioResum.classList.add("ocult");
    return;
  }

  // Resum sense exposar cap contrasenya
  seccioResum.classList.remove("ocult");
  seccioResum.innerHTML =
    "<h2>Formulari enviat correctament</h2>" +
    "<ul>" +
    "<li><strong>Nom i cognoms:</strong> " + campNom.value + "</li>" +
    "<li><strong>Rang d'edats:</strong> " + campEdat.value + "</li>" +
    "<li><strong>Codi postal:</strong> " + campCp.value + "</li>" +
    "<li><strong>Correu electrònic:</strong> " + campCorreu.value + "</li>" +
    "<li><strong>Privacitat:</strong> Acceptada</li>" +
    "</ul>";
});

// Restabliment complet amb Esborrar
formulari.addEventListener("reset", function () {
  setTimeout(function () {
    netejarAPartirDe(1);
    campNom.value = "";
    campNom.closest(".camp").classList.remove("camp-error");
    document.getElementById("error-nom").textContent = "";
    campNom.disabled = false;
    btnEnviar.disabled = true;
    seccioResum.classList.add("ocult");
    seccioResum.innerHTML = "";
    campNom.focus();
  }, 0);
});