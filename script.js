// =====================
// PUN ufficiali
// =====================
const PUN_LISTA = {
    "Gennaio": 0.13280,
    "Febbraio": 0.11441,
    "Marzo": 0.14340,
    "Aprile": 0.11947,
    "Maggio": 0.11935,
    "Giugno": 0.13250,
    "Luglio": 0.14575,
    "Agosto": 0.14310,
    "Settembre": 0.13820,
    "Ottobre": 0.14290,
    "Novembre": 0.14760,
    "Dicembre": 0.15010
};

// Riempie la combo PUN
const punSelect = document.getElementById("punUfficiale");
for (let mese in PUN_LISTA) {
    let opt = document.createElement("option");
    opt.value = mese;
    opt.textContent = mese;
    punSelect.appendChild(opt);
}

// Riempie segnalazioni
const segSelect = document.getElementById("segnalazioni");
for (let i = 0; i < 100; i++) {
    let opt = document.createElement("option");
    opt.value = i;
    opt.textContent = i;
    segSelect.appendChild(opt);
}

// Copia PUN ufficiale
punSelect.addEventListener("change", () => {
    document.getElementById("punMese").value = PUN_LISTA[punSelect.value];
});

// =====================
// CALCOLO BOLLETTA
// =====================
document.getElementById("calcola").addEventListener("click", () => {

    let consumo = parseFloat(document.getElementById("consumo").value);
    let punMese = parseFloat(document.getElementById("punMese").value);

    let spread = 0.034;
    let reteOneri = 0.045;
    let potenzaPrezzo = 1.97;

    // PUN + Spread
    let punSpread = punMese + spread;
    document.getElementById("punSpread").value = punSpread.toFixed(5);

    // Spesa energia
    let spesaEnergia = punSpread * consumo;
    document.getElementById("spesaEnergia").value = spesaEnergia.toFixed(2);

    // Spesa rete
    let spesaRete = reteOneri * consumo;
    document.getElementById("spesaRete").value = spesaRete.toFixed(2);

    // Quote fisse
    let vendita = parseFloat(document.getElementById("vendita").value);
    let oneriGenerali = parseFloat(document.getElementById("oneriGenerali").value);
    let potenzaContatore = parseFloat(document.getElementById("potenzaContatore").value);

    let potenzaOutput = potenzaContatore * potenzaPrezzo;
    document.getElementById("potenzaOutput").value = potenzaOutput.toFixed(2);

    // Segnalazioni
    let segnalazioni = parseInt(document.getElementById("segnalazioni").value);
    let sconto = segnalazioni * 10;
    document.getElementById("sconto").value = "-" + sconto.toFixed(2);

    // Accise
    let accise = parseFloat(document.getElementById("accise").value);

    // Totale parziale
    let totaleParziale =
        spesaEnergia +
        spesaRete +
        vendita +
        oneriGenerali +
        potenzaOutput +
        accise -
        sconto;

    // IVA
    let iva = totaleParziale * 0.10;
    document.getElementById("iva").value = iva.toFixed(2);

    let totale = totaleParziale + iva;

    document.getElementById("output").textContent =
        `Totale parziale: ${totaleParziale.toFixed(2)} €  
IVA (10%): ${iva.toFixed(2)} €  
Totale bolletta: ${totale.toFixed(2)} €`;
});

// =====================
// CANCELLA BOLLETTA
// =====================
document.getElementById("cancella").addEventListener("click", () => {

    document.getElementById("consumo").value = "";
    document.getElementById("punMese").value = "";
    document.getElementById("punSpread").value = "";
    document.getElementById("spesaEnergia").value = "";
    document.getElementById("spesaRete").value = "";

    document.getElementById("potenzaContatore").value = "";
    document.getElementById("potenzaOutput").value = "";

    document.getElementById("segnalazioni").value = 0;
    document.getElementById("sconto").value = "";

    document.getElementById("iva").value = "";

    document.getElementById("output").textContent = "";
});
