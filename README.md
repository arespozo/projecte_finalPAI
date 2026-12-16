# Projecte final PAI 2026–2027 · Seguretat viària a Barcelona

Projecte final de **Programació d'Aplicacions a Internet (PAI)** · Grau de Gestió de Ciutats Intel·ligents i Sostenibles · UAB.

**Integrants:**
- Arès Pozo Bogónez · NIU: 1789694
- Bernat Humbert i Solà · NIU: 1800325

**Temàtica:** seguretat viària a la ciutat de Barcelona (prevenció d'accidents, factors de risc i dades obertes de sinistralitat).

## Enllaços

| Recurs | URL |
|---|---|
| Repositori GitHub (parts 1, 2 i 4) | https://github.com/arespozo/projecte_finalPAI |
| Web WordPress.com (part 3) | https://projectefinalpaiaresbernat.wordpress.com/ |
| Dades obertes (CSV 2025) | Open Data BCN · *[Accidents segons causa conductor]([url](https://github.com/arespozo/projecte_finalPAI/blob/main/PART%202/2025_accidents_causa_conductor_gu_bcn%20(1).csv))* |

## Estructura del repositori

```
projecte_finalPAI/
├── PART1/                  Part 1 · Formulari i validacions
│   ├── part_html.html
│   ├── part_css.css
│   └── part_javascript.js
├── PART 2/                 Part 2 · Anàlisi de dades obertes
│   ├── index.html          (material del professorat, no modificat)
│   ├── js/script.js        (material del professorat, no modificat)
│   ├── css/style.css       (material del professorat)
│   ├── js/estudiants.js    ← resolució dels exercicis 2.1 a 2.4
│   ├── css/estudiants.css  ← estils propis dels resultats
│   └── 2025_accidents_causa_conductor_gu_bcn (1).csv
├── PART 4/                 Part 4 · Web des de zero
│   ├── htmlpart4.html
│   ├── css/csspart4.css
│   └── js/javascript.js
└── README.md
```

La **part 3** (WordPress.com) no té fitxers al repositori: és al lloc publicat a WordPress.com (vegeu els enllaços).

## Com executar cada part

No cal servidor, base de dades ni instal·lar res. N'hi ha prou amb un navegador modern.

### Part 1 · Formulari
1. Obriu `PART1/part_html.html` al navegador (doble clic).
2. Ompliu els camps en ordre: el camp següent no s'habilita fins que l'actual és vàlid.
3. Proveu **Enviar** (mostra un resum sense contrasenyes) i **Esborrar** (restableix el formulari).

### Part 2 · Anàlisi de dades
1. Obriu `PART 2/index.html` al navegador.
2. Carregueu el CSV amb el selector de fitxer: `2025_accidents_causa_conductor_gu_bcn (1).csv` (és dins la mateixa carpeta; també es pot descarregar d'Open Data BCN).
3. Premeu cada exercici del menú:
   - **2.1** Total de registres d'accident.
   - **2.2** Dia de la setmana amb més accidents.
   - **2.3** Llista d'accidents per districte (inclou el districte desconegut, codi −1).
   - **2.4** Selector de districte amb el total del districte triat.

Resultats esperats amb el CSV de 2025: **8.072** registres; dia amb més accidents: **dimecres** (1.377).

### Part 4 · Web des de zero
1. Obriu `PART 4/htmlpart4.html` al navegador.
2. Navegueu per les seccions *Inici*, *Prevenció i Riscos*, *Recursos i FAQ* i *Participació*.
3. Funcionalitats interactives: filtre de recursos per categoria, preguntes freqüents desplegables i formulari de participació validat. Redimensioneu la finestra per comprovar el menú adaptat a mòbil.

## Origen del codi de partida (Part 2)

Els fitxers `index.html`, `js/script.js` i `css/style.css` de la **part 2** provenen del repositori del professorat: https://github.com/MarcEsteve/projecte-final-pai. No s'han modificat els fitxers indicats com a no editables. La nostra aportació és a `js/estudiants.js` i `css/estudiants.css`.

## Estat del projecte

**Funciona:**
- Part 1: formulari amb validació progressiva i seqüencial, sense expressions regulars.
- Part 2: exercicis 2.1 a 2.5.
- Part 3: lloc publicat a WordPress.com amb 3 pàgines, 3 categories i 4 entrades.
- Part 4: web de 4 seccions amb menú, CSS propi, adaptació a mòbil i interactivitat amb JavaScript.

**Pendent / millores possibles:**
- Afegir gràfics amb les dades del CSV a la web.
- Mostrar el resum de la part 1 amb `textContent` en lloc d'`innerHTML`.
- Revisar els textos de plantilla que quedin al WordPress.
- Reforçar l'accessibilitat (contrastos, textos alternatius).

## Memòria

La memòria final (PDF) s'entrega a part, amb la descripció de les funcions, els problemes resolts i la comparativa entre WordPress.com i HTML/CSS/JavaScript.

## Integritat acadèmica

Les dades del formulari són fictícies; el repositori no conté contrasenyes, claus ni dades personals. L'ús d'eines d'IA generativa està declarat a la memòria.
