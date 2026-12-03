/*
  Solució dels exercicis 2.1 a 2.4.
  Es treballa amb l'array global obj creat per js/script.js.
  No cal modificar els fitxers inicials del professorat.
*/

function preparaResultats() {
  const resultats = document.getElementById("resultats");
  resultats.replaceChildren();
  return resultats;
}

function mostraTitol(resultats, titol, descripcio = "") {
  const capcalera = document.createElement("div");
  capcalera.className = "resultat-capcalera";

  const h3 = document.createElement("h3");
  h3.textContent = titol;
  capcalera.appendChild(h3);

  if (descripcio) {
    const p = document.createElement("p");
    p.className = "resultat-descripcio";
    p.textContent = descripcio;
    capcalera.appendChild(p);
  }

  resultats.appendChild(capcalera);
}

function mostraSenseDades(resultats) {
  const p = document.createElement("p");
  p.className = "estat-buit";
  p.textContent = "Carrega primer el fitxer CSV de 2025 per consultar els resultats.";
  resultats.appendChild(p);
}

function exercici01() {
  const resultats = preparaResultats();

  if (!Array.isArray(obj) || obj.length === 0) {
    mostraSenseDades(resultats);
    return;
  }

  mostraTitol(resultats, "Nombre total d'accidents");
  const valor = document.createElement("p");
  valor.className = "resultat-valor";
  valor.textContent = obj.length.toLocaleString("ca-ES");
  resultats.appendChild(valor);

  const detall = document.createElement("p");
  detall.textContent = "Registres d'accident vàlids carregats del fitxer CSV.";
  resultats.appendChild(detall);
}

function exercici02() {
  const resultats = preparaResultats();

  if (!Array.isArray(obj) || obj.length === 0) {
    mostraSenseDades(resultats);
    return;
  }

  const accidentsPerDia = new Map();

  obj.forEach((accident) => {
    const dia = String(accident.diaSet || "").trim();
    if (dia) {
      accidentsPerDia.set(dia, (accidentsPerDia.get(dia) || 0) + 1);
    }
  });

  if (accidentsPerDia.size === 0) {
    mostraTitol(resultats, "Dia de la setmana amb més accidents");
    mostraSenseDades(resultats);
    return;
  }

  const maxim = Math.max(...accidentsPerDia.values());
  const diesGuanyadors = [...accidentsPerDia.entries()]
    .filter(([, total]) => total === maxim)
    .map(([dia]) => dia);

  mostraTitol(resultats, "Dia de la setmana amb més accidents");
  const valor = document.createElement("p");
  valor.className = "resultat-valor";
  valor.textContent = diesGuanyadors.join(" i ");
  resultats.appendChild(valor);

  const detall = document.createElement("p");
  detall.textContent = `${maxim.toLocaleString("ca-ES")} accidents${diesGuanyadors.length > 1 ? " per a cadascun dels dies empatats" : ""}.`;
  resultats.appendChild(detall);
}

function exercici03() {
  const resultats = preparaResultats();

  if (!Array.isArray(obj) || obj.length === 0) {
    mostraSenseDades(resultats);
    return;
  }

  const accidentsPerDistricte = new Map();

  obj.forEach((accident) => {
    const codi = Number(accident.nDist);
    const nom = codi === -1
      ? "Districte desconegut o no identificat"
      : (String(accident.districte || "").trim() || `Districte ${codi}`);

    if (!accidentsPerDistricte.has(codi)) {
      accidentsPerDistricte.set(codi, { nom, total: 0 });
    }
    accidentsPerDistricte.get(codi).total += 1;
  });

  mostraTitol(resultats, "Accidents per districte", "Nombre de registres agrupats per codi de districte.");

  const llista = document.createElement("ul");
  llista.className = "llista-resultats";

  [...accidentsPerDistricte.entries()]
    .sort(([codiA], [codiB]) => codiA - codiB)
    .forEach(([codi, dades]) => {
      const item = document.createElement("li");
      const nom = document.createElement("span");
      nom.className = "nom-districte";
      nom.textContent = codi === -1 ? dades.nom : `${dades.nom} (${codi})`;

      const total = document.createElement("strong");
      total.className = "total-districte";
      total.textContent = dades.total.toLocaleString("ca-ES");

      item.append(nom, total);
      llista.appendChild(item);
    });

  resultats.appendChild(llista);
}

function exercici04() {
  creaFormulari();

  const resultats = document.getElementById("resultats");
  const selector = document.getElementById("districtes");

  // creaFormulari() ja mostra un avís si encara no s'han carregat dades.
  if (!selector || !Array.isArray(obj) || obj.length === 0) {
    return;
  }

  function mostraAccidentsDelDistricte() {
    const nomSeleccionat = selector.value;
    const accidents = obj.filter(
      (accident) => String(accident.districte || "") === nomSeleccionat
    );

    let resum = resultats.querySelector(".resum-districte");
    if (!resum) {
      resum = document.createElement("div");
      resum.className = "resum-districte";
      resultats.appendChild(resum);
    }

    resum.replaceChildren();

    const h3 = document.createElement("h3");
    const opcio = selector.options[selector.selectedIndex];
    h3.textContent = `Resultat: ${opcio ? opcio.textContent : nomSeleccionat}`;

    const p = document.createElement("p");
    p.className = "resultat-valor";
    p.textContent = accidents.length.toLocaleString("ca-ES");

    const detall = document.createElement("p");
    detall.textContent = "Accidents registrats al districte seleccionat.";

    resum.append(h3, p, detall);
  }

  selector.addEventListener("change", mostraAccidentsDelDistricte);
  mostraAccidentsDelDistricte();
}

// Connexió de cada opció del menú amb el seu exercici.
document.getElementById("exer01").addEventListener("click", exercici01);
document.getElementById("exer02").addEventListener("click", exercici02);
document.getElementById("exer03").addEventListener("click", exercici03);
document.getElementById("exer04").addEventListener("click", exercici04);
